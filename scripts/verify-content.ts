/**
 * Verificador de contenido ejecutable.
 *
 * Compila y CORRE, con un toolchain local, cada pieza de código que la
 * plataforma promete que se ejecuta:
 *   · ejemplos marcados `runnable: true`  → se compara con `expectedOutput`
 *   · retos dentro de lecciones           → se corren TODOS sus test cases
 *   · ejercicios de práctica              → se corren TODOS sus test cases
 *
 * Los snippets marcados `runnable: false` (Windows Forms) se saltan a
 * propósito: no son programas de consola y no deben compilarse aquí.
 *
 * Por qué existe: transcribir 30 lecciones y 32 prácticas y "asumir que
 * funcionan" garantiza que algún `expectedOutput` esté mal. Un enunciado
 * puede discutirse; una salida que no coincide es un hecho.
 *
 * Toolchains (locales, NO el proveedor de producción):
 *   cpp    → g++ -std=c++17 -O0 -Wall
 *   csharp → mcs + mono   (mismo compilador que el perfil csharp-mono-6.12)
 *   sql    → node:sqlite (DatabaseSync), una base efímera en memoria POR CASO
 *   web    → `WebDomExecutor` EN PROCESO (happy-dom sin JS + QuickJS), el
 *            MISMO motor que califica en producción: cada caso carga la
 *            página de la solución y corre su comprobación
 *
 * SQL no usa el `sqlite3` CLI: no está instalado en este entorno de
 * verificación (ni necesariamente en CI). `node:sqlite` (disponible desde
 * Node 22, sin dependencias externas) es el mecanismo "ya disponible más
 * barato/estable" que pide TECHNICAL_CONTRACT §5 — sin introducir una base
 * compartida: cada caso abre y descarta su propia `:memory:`.
 *
 * Uso:
 *   npx tsx scripts/verify-content.ts             # todos los cursos
 *   npx tsx scripts/verify-content.ts csharp-poo-1
 */
import { execFile } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

import { allCourses } from "../prisma/content";
import { allPracticeSets } from "../prisma/content/exercises";
import type { LanguageId } from "../src/lib/code-languages";
import { normalizeOutput } from "../src/lib/executor/normalize";
import {
  buildSqlScriptWithPostCheck,
  splitAtPostCheckMarker,
} from "../src/lib/executor/sql-postcheck";
import { DatabaseSync, runSqlScript } from "../src/lib/executor/sql-node-runtime";
import { WebDomExecutor } from "../src/lib/executor/web/web-dom-executor";

// Los tipos de `node:sqlite` viven en `scripts/node-sqlite.d.ts` — ver ese
// archivo para el porqué (incompatibilidad de versión de `@types/node`,
// no de runtime).

const run = promisify(execFile);

const RUN_TIMEOUT_MS = 15_000;

/**
 * Desviaciones CONOCIDAS del contenido, toleradas a propósito.
 *
 * Hoy está vacío: todo lo ejecutable compila y da la salida que promete.
 * La lista existe para que una desviación aceptada quede a la vista en el
 * código en vez de desaparecer detrás de un verificador verde — no para
 * silenciar fallos nuevos.
 *
 * La única entrada que tuvo (`archivos/validar-archivo`, reto 1) ya está
 * corregida: la solución de referencia terminaba con `return 1`, y los
 * tres adapters (Wandbox, Piston, Judge0) traducen un exit distinto de
 * cero a `runtime_error`, así que el reto no se podía aprobar ni con su
 * propia solución. Ahora reporta la falla y sale con `return 0`; el
 * enunciado explica por qué.
 */
const KNOWN_DEVIATIONS = new Set<string>();

interface Case {
  stdin: string;
  expectedStdout: string;
  visible: boolean;
  description?: string | null;
  /**
   * `false` cuando el contenido no declara una salida verificable: un
   * ejemplo sin `expectedOutput`, o uno INTERACTIVO cuyo `expectedOutput`
   * sólo muestra la pregunta que aparece antes de leer. Comparar esos
   * casos contra una corrida sin entrada reprobaría al ejemplo por hacer
   * justo lo que enseña.
   */
  compareOutput: boolean;
  /**
   * `true` sólo para ejemplos: algunos enseñan códigos de salida
   * (`return 1`). En un caso CALIFICADO un exit distinto de cero es un
   * fallo, igual que en producción: el ejecutor lo reporta como
   * runtime_error y el alumno no aprueba.
   */
  allowNonZeroExit: boolean;
  /** SQL, opcional: ver `TestCaseDefinition.postCheckSql`. */
  postCheckSql?: string | null;
  postCheckExpectedStdout?: string | null;
}

interface Unit {
  id: string;
  language: LanguageId;
  code: string;
  cases: Case[];
}

interface Failure {
  id: string;
  kind: "compile" | "output" | "runtime";
  detail: string;
}

async function compileAndRun(unit: Unit, dir: string): Promise<Failure[]> {
  const failures: Failure[] = [];

  if (unit.language === "sql") {
    return runSqlCases(unit);
  }

  if (unit.language === "web") {
    return runWebCases(unit);
  }

  if (unit.language === "cpp") {
    const src = join(dir, "main.cpp");
    const bin = join(dir, "program");
    await writeFile(src, unit.code, "utf8");
    try {
      await run("g++", ["-std=c++17", "-O0", "-Wall", "-o", bin, src], {
        timeout: 60_000,
      });
    } catch (err) {
      return [{ id: unit.id, kind: "compile", detail: stderrOf(err) }];
    }
    for (const testCase of unit.cases) {
      failures.push(...(await runCase(unit, bin, [], testCase, dir)));
    }
    return failures;
  }

  const src = join(dir, "Program.cs");
  const exe = join(dir, "Program.exe");
  await writeFile(src, unit.code, "utf8");
  try {
    await run("mcs", ["-out:" + exe, src], { timeout: 60_000 });
  } catch (err) {
    return [{ id: unit.id, kind: "compile", detail: stderrOf(err) }];
  }
  for (const testCase of unit.cases) {
    failures.push(...(await runCase(unit, "mono", [exe], testCase, dir)));
  }
  return failures;
}

/**
 * ¿El programa lee de la entrada estándar? Un ejemplo interactivo no se
 * puede verificar por salida sin darle una entrada que el contenido no
 * declara.
 *
 * SQL no tiene equivalente: un script no lee entrada interactiva mientras
 * corre (su "stdin" es el fixture, ver TECHNICAL_CONTRACT §4) — siempre
 * `false`.
 */
function readsStdin(code: string, language: LanguageId): boolean {
  if (language === "sql" || language === "web") return false;
  return language === "cpp"
    ? /\bcin\s*>>|\bscanf\s*\(|\bgetline\s*\(|\bfgets\s*\(/.test(code)
    : /\bConsole\s*\.\s*Read(Line|Key)?\s*\(/.test(code);
}

/**
 * Ejecuta los casos de una pieza web con el MISMO ejecutor de producción.
 * Ejemplos (`code_example`): se carga la página y se compara la CONSOLA
 * con `expectedOutput`. Retos y práctica: cada caso corre su comprobación.
 */
async function runWebCases(unit: Unit): Promise<Failure[]> {
  const executor = new WebDomExecutor();
  const failures: Failure[] = [];
  const graded = unit.cases.filter((c) => !c.allowNonZeroExit);
  const examples = unit.cases.filter((c) => c.allowNonZeroExit);

  for (const testCase of examples) {
    const result = await executor.execute({
      profileId: "web-dom-quickjs",
      sourceCode: unit.code,
    });
    if (!testCase.compareOutput) continue;
    if (normalizeOutput(result.stdout) !== normalizeOutput(testCase.expectedStdout)) {
      failures.push({
        id: unit.id,
        kind: "output",
        detail: `esperado:\n${testCase.expectedStdout}\nobtenido:\n${result.stdout}\n${result.stderr}`,
      });
    }
  }

  if (graded.length > 0) {
    const results = await executor.runTests(
      { profileId: "web-dom-quickjs", sourceCode: unit.code },
      graded.map((c, i) => ({
        id: String(i),
        stdin: c.stdin,
        expectedStdout: c.expectedStdout,
        visible: c.visible,
        description: c.description ?? null,
      })),
    );
    for (const r of results) {
      if (r.passed) continue;
      failures.push({
        id: `${unit.id} · caso ${Number(r.testId) + 1}${r.description ? ` (${r.description})` : ""}`,
        kind: r.status === "accepted" ? "output" : "runtime",
        detail: `esperado:\n${r.expectedStdout}\nobtenido:\n${r.actualStdout}\n${r.stderr}`,
      });
    }
  }
  return failures;
}

/**
 * Ejecuta los casos de una pieza SQL. A diferencia de C++/C#, aquí NO hay
 * un binario compartido: cada caso construye su propio script combinado
 * (fixture + solución + post-check si lo hay, vía
 * `buildSqlScriptWithPostCheck` — la MISMA función que usa
 * `WandboxExecutor.runTests` en producción, para que ambos caminos evalúen
 * exactamente lo mismo) y corre contra una `:memory:` NUEVA. Dos casos del
 * mismo ejercicio nunca comparten estado.
 */
function runSqlCases(unit: Unit): Failure[] {
  const failures: Failure[] = [];
  for (const testCase of unit.cases) {
    const label = testCase.description
      ? `${unit.id} [${testCase.description}]`
      : `${unit.id} [fixture=${JSON.stringify(testCase.stdin)}]`;
    const effectiveSource = buildSqlScriptWithPostCheck(
      testCase.stdin,
      unit.code,
      testCase.postCheckSql,
    );

    const db = new DatabaseSync(":memory:");
    try {
      const rawOutput = runSqlScript(db, effectiveSource);
      const { student, postCheck } = splitAtPostCheckMarker(rawOutput);

      if (testCase.compareOutput) {
        const expected = normalizeOutput(testCase.expectedStdout);
        const actual = normalizeOutput(student);
        if (actual !== expected) {
          failures.push({
            id: label,
            kind: "output",
            detail: `esperado:\n${expected}\nobtenido:\n${actual}`,
          });
        }
      }

      if (testCase.postCheckSql) {
        const expectedPostCheck = normalizeOutput(testCase.postCheckExpectedStdout ?? "");
        const actualPostCheck = normalizeOutput(postCheck);
        if (actualPostCheck !== expectedPostCheck) {
          failures.push({
            id: `${label} [post-check]`,
            kind: "output",
            detail: `esperado:\n${expectedPostCheck}\nobtenido:\n${actualPostCheck}`,
          });
        }
      }
    } catch (err) {
      failures.push({
        id: label,
        kind: "runtime",
        detail: err instanceof Error ? err.message : String(err),
      });
    } finally {
      db.close();
    }
  }
  return failures;
}

async function runCase(
  unit: Unit,
  command: string,
  args: string[],
  testCase: Case,
  cwd: string,
): Promise<Failure[]> {
  const label = testCase.description
    ? `${unit.id} [${testCase.description}]`
    : `${unit.id} [stdin=${JSON.stringify(testCase.stdin)}]`;
  try {
    const child = run(command, args, { timeout: RUN_TIMEOUT_MS, cwd });
    // Un programa que no lee la entrada cierra el pipe antes de que
    // terminemos de escribir: EPIPE es normal aquí, no un fallo del
    // ejercicio.
    child.child.stdin?.on("error", () => {});
    child.child.stdin?.end(testCase.stdin);
    const { stdout } = await child;
    if (!testCase.compareOutput) return [];
    const actual = normalizeOutput(stdout);
    const expected = normalizeOutput(testCase.expectedStdout);
    if (actual !== expected) {
      return [
        {
          id: label,
          kind: "output",
          detail: `esperado:\n${expected}\nobtenido:\n${actual}`,
        },
      ];
    }
    return [];
  } catch (err) {
    // Un ejemplo puede terminar con `return 1` a propósito (enseñar códigos
    // de salida). Ahí lo que importa es lo que imprimió, no el código de
    // salida — que sí importa, y mucho, en un caso calificado: el ejecutor
    // lo reporta como runtime_error y el alumno no aprueba.
    const failed = err as { code?: unknown; stdout?: string };
    if (testCase.allowNonZeroExit && typeof failed.code === "number") {
      if (!testCase.compareOutput) return [];
      const actual = normalizeOutput(failed.stdout ?? "");
      const expected = normalizeOutput(testCase.expectedStdout);
      if (actual === expected) return [];
      return [
        {
          id: label,
          kind: "output",
          detail: `esperado:\n${expected}\nobtenido:\n${actual}`,
        },
      ];
    }
    return [{ id: label, kind: "runtime", detail: stderrOf(err) }];
  }
}

function stderrOf(err: unknown): string {
  const e = err as { stderr?: string; message?: string };
  return (e.stderr || e.message || String(err)).trim().slice(0, 1200);
}

function collect(courseFilter: string | undefined): Unit[] {
  const units: Unit[] = [];

  for (const course of allCourses) {
    if (courseFilter && course.slug !== courseFilter) continue;
    const language = course.language;

    for (const unit of course.units) {
      for (const lesson of unit.lessons) {
        for (const [index, step] of lesson.steps.entries()) {
          const where = `${course.slug}/${unit.slug}/${lesson.slug}#${index + 1}`;

          if (step.type === "code_example" && step.runnable) {
            const interactive = readsStdin(step.code, language);
            const declaresOutput = Boolean(step.expectedOutput?.trim());
            const compareOutput = declaresOutput && !interactive;
            units.push({
              id: `ejemplo ${where}`,
              language,
              code: step.code,
              cases: [
                {
                  stdin: "",
                  expectedStdout: step.expectedOutput ?? "",
                  visible: true,
                  description: compareOutput
                    ? "salida mostrada al alumno"
                    : interactive
                      ? "interactivo: sólo compila y corre"
                      : "sólo compila y corre",
                  compareOutput,
                  allowNonZeroExit: true,
                },
              ],
            });
          }

          if (step.type === "code_challenge") {
            units.push({
              id: `reto ${where}`,
              language,
              code: step.exercise.solutionCode,
              cases: step.exercise.testCases.map((tc) => ({
                stdin: tc.stdin ?? "",
                expectedStdout: tc.expectedStdout,
                visible: tc.visible ?? true,
                description: tc.description ?? null,
                compareOutput: true,
                allowNonZeroExit: false,
                postCheckSql: tc.postCheckSql,
                postCheckExpectedStdout: tc.postCheckExpectedStdout,
              })),
            });
          }
        }
      }
    }
  }

  for (const set of allPracticeSets) {
    if (courseFilter && set.courseSlug !== courseFilter) continue;
    const course = allCourses.find((c) => c.slug === set.courseSlug);
    if (!course) {
      throw new Error(`Práctica ${set.unitSlug}: curso ${set.courseSlug} no existe`);
    }
    for (const exercise of set.exercises) {
      units.push({
        id: `práctica ${set.courseSlug}/${exercise.slug}`,
        language: course.language,
        code: exercise.solutionCode,
        cases: exercise.testCases.map((tc) => ({
          stdin: tc.stdin ?? "",
          expectedStdout: tc.expectedStdout,
          visible: tc.visible ?? true,
          description: tc.description ?? null,
          compareOutput: true,
          allowNonZeroExit: false,
          postCheckSql: tc.postCheckSql,
          postCheckExpectedStdout: tc.postCheckExpectedStdout,
        })),
      });
    }
  }

  return units;
}

async function main() {
  const courseFilter = process.argv[2];
  const units = collect(courseFilter);
  const cases = units.reduce((n, u) => n + u.cases.length, 0);
  console.log(
    `🔧 Verificando ${units.length} piezas de código (${cases} casos)` +
      (courseFilter ? ` del curso ${courseFilter}` : "") +
      "…",
  );

  const failures: Failure[] = [];
  let done = 0;

  // Concurrencia moderada: compilar es lo caro y la máquina de CI no es
  // infinita.
  const CONCURRENCY = 8;
  const queue = [...units];
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      for (;;) {
        const unit = queue.shift();
        if (!unit) return;
        const dir = await mkdtemp(join(tmpdir(), "ceti-verify-"));
        try {
          failures.push(...(await compileAndRun(unit, dir)));
        } finally {
          await rm(dir, { recursive: true, force: true });
        }
        done++;
        if (done % 25 === 0) console.log(`   … ${done}/${units.length}`);
      }
    }),
  );

  const known = failures.filter((f) => KNOWN_DEVIATIONS.has(f.id));
  const real = failures.filter((f) => !KNOWN_DEVIATIONS.has(f.id));

  if (known.length > 0) {
    console.warn(
      `\n⚠️  ${known.length} desviación(es) conocida(s) y preexistente(s) ` +
        `del contenido de C++ (ver KNOWN_DEVIATIONS):`,
    );
    for (const f of known) console.warn(`   — ${f.id}`);
  }

  if (real.length === 0) {
    console.log(
      `\n✅ ${units.length} piezas compilan y producen la salida esperada.`,
    );
    return;
  }

  console.error(`\n❌ ${real.length} fallo(s):\n`);
  for (const f of real) {
    console.error(`— [${f.kind}] ${f.id}\n${f.detail}\n`);
  }
  process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
