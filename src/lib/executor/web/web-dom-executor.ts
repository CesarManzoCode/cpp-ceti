import type { ExecutionProfileId } from "@/lib/code-languages";

import { buildTestResult, failedTestResult } from "../test-result";
import {
  ExecutorProfileUnavailableError,
  type CodeExecutor,
  type ExecutionRequest,
  type ExecutionResult,
  type TestCaseInput,
  type TestCaseResult,
  type TestRunRequest,
} from "../types";
import { CheckProgramError, parseCheckProgram } from "./check-program";
import { runWebPage, type PageRunOutcome } from "./run-page";

// =====================================================================
// Ejecutor del perfil `web-dom-quickjs` (Programación Web I y II).
//
// A diferencia de Wandbox/Piston/Judge0 no sale a la red: carga la
// página EN PROCESO (happy-dom sin JS + QuickJS aislado, ver
// `run-page.ts`). Por eso no depende de `CODE_EXECUTOR_PROVIDER`:
// `getExecutorForProfile` lo enruta directo para este perfil, y ningún
// otro adapter acepta el perfil (fallan cerrado como siempre).
//
//  - `execute` ("Ejecutar"): carga la página, corre sus scripts y
//    devuelve lo que el alumno escribió en la consola. La vista previa
//    VISUAL la pinta el navegador del alumno en un iframe aislado
//    (`components/editor/web-preview.tsx`): ésa no califica nada.
//  - `runTests` ("Enviar solución"): una página nueva por caso; el
//    `stdin` del caso es el programa de comprobación y su salida
//    (`print`) se compara con `expectedStdout` con la normalización de
//    siempre (`buildTestResult`).
// =====================================================================

const PROFILE: ExecutionProfileId = "web-dom-quickjs";
const DEFAULT_TIMEOUT_MS = 4000;

export class WebDomExecutor implements CodeExecutor {
  supportsProfile(profileId: ExecutionProfileId): boolean {
    return profileId === PROFILE;
  }

  private assertProfile(profileId: ExecutionProfileId): void {
    if (profileId !== PROFILE) {
      throw new ExecutorProfileUnavailableError(profileId, "web-dom");
    }
  }

  async execute(req: ExecutionRequest): Promise<ExecutionResult> {
    this.assertProfile(req.profileId);
    const outcome = await runWebPage({
      html: req.sourceCode,
      check: null,
      timeoutMs: timeoutFor(req.cpuTimeLimit),
    });
    return toExecutionResult(outcome, outcome.consoleOutput);
  }

  async runTests(
    req: TestRunRequest,
    tests: TestCaseInput[],
  ): Promise<TestCaseResult[]> {
    this.assertProfile(req.profileId);
    const results: TestCaseResult[] = [];
    for (const test of tests) {
      try {
        const check = parseCheckProgram(test.stdin);
        const outcome = await runWebPage({
          html: req.sourceCode,
          check,
          timeoutMs: timeoutFor(req.cpuTimeLimit),
        });
        results.push(buildTestResult(test, toExecutionResult(outcome, outcome.checkOutput)));
      } catch (err) {
        if (err instanceof CheckProgramError) {
          // Error de CONTENIDO (directiva mal escrita), no del alumno.
          results.push(failedTestResult(test, new Error(`Comprobación inválida: ${err.message}`)));
        } else {
          results.push(failedTestResult(test, err));
        }
      }
    }
    return results;
  }
}

function timeoutFor(cpuTimeLimit: number | undefined): number {
  if (!cpuTimeLimit || cpuTimeLimit <= 0) return DEFAULT_TIMEOUT_MS;
  return Math.min(cpuTimeLimit * 1000, 10_000);
}

function toExecutionResult(outcome: PageRunOutcome, stdout: string): ExecutionResult {
  const stderr = outcome.scriptErrors.join("\n");
  if (outcome.timedOut) {
    return {
      status: "time_limit",
      stdout,
      stderr: stderr || "Tu JavaScript tardó demasiado (¿un ciclo infinito?).",
      compileOutput: "",
      durationMs: outcome.durationMs,
      memoryKb: 0,
      message: "Tiempo límite excedido",
    };
  }
  if (outcome.checkError) {
    return {
      status: "runtime_error",
      stdout,
      stderr: [stderr, `La comprobación no pudo terminar: ${outcome.checkError}`]
        .filter(Boolean)
        .join("\n"),
      compileOutput: "",
      durationMs: outcome.durationMs,
      memoryKb: 0,
      message: "Error al comprobar la página",
    };
  }
  // Un error en un <script> NO invalida la página (el navegador también
  // sigue pintándola): la comprobación decide. Se reporta en stderr.
  return {
    status: "accepted",
    stdout,
    stderr,
    compileOutput: "",
    durationMs: outcome.durationMs,
    memoryKb: 0,
    message: stderr ? "Página cargada con errores de JavaScript" : "Página cargada",
  };
}
