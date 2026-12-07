import { Window } from "happy-dom";
import {
  newQuickJSWASMModuleFromVariant,
  shouldInterruptAfterDeadline,
  type QuickJSContext,
  type QuickJSRuntime,
  type QuickJSWASMModule,
} from "quickjs-emscripten-core";

import type { CheckProgram } from "./check-program";
import { BridgeError, DomBridge } from "./dom-bridge";
import { SANDBOX_PRELUDE } from "./sandbox-prelude";

// =====================================================================
// Carga UNA página del alumno y, si hay, corre UNA comprobación.
//
//  1. happy-dom analiza el HTML y el CSS con la ejecución de JavaScript
//     DESACTIVADA y sin cargar nada externo (scripts, hojas, iframes,
//     imágenes, navegación). Es sólo un árbol DOM con su cascada CSS.
//  2. Los <script> en línea del alumno se ejecutan en QuickJS (WASM): un
//     intérprete aislado, sin acceso a Node, al sistema de archivos, a la
//     red ni a variables de entorno, con límite de memoria, de pila y de
//     tiempo. Su DOM es un puente (`DomBridge`) hacia el árbol de (1).
//  3. Se disparan DOMContentLoaded y load, y luego la comprobación del
//     caso (código de confianza del autor) corre en el MISMO sandbox con
//     su API (`print`, `texto`, `css`, `click`...). El reloj es virtual:
//     setTimeout/setInterval avanzan cuando la comprobación espera.
// =====================================================================

const MEMORY_LIMIT_BYTES = 64 * 1024 * 1024;
const STACK_LIMIT_BYTES = 1024 * 1024;
const MAX_LOOP_TURNS = 5000;
/** Sin comprobación ("Ejecutar"): cuántos temporizadores se dejan correr. */
const MAX_FREE_TIMER_FIRINGS = 500;

let modulePromise: Promise<QuickJSWASMModule> | null = null;

function getQuickJS(): Promise<QuickJSWASMModule> {
  if (!modulePromise) {
    // Variante "singlefile": el WASM va embebido en el JS. No hay un
    // archivo .wasm que el empaquetado pueda olvidar en el despliegue.
    modulePromise = newQuickJSWASMModuleFromVariant(
      import("@jitl/quickjs-singlefile-cjs-release-sync"),
    ).catch((err: unknown) => {
      modulePromise = null;
      throw err;
    });
  }
  return modulePromise;
}

export interface PageRunOutcome {
  /** Lo que imprimió la comprobación con `print` (lo que se califica). */
  checkOutput: string;
  /** Lo que imprimió el alumno con console.* */
  consoleOutput: string;
  /** Errores no atrapados de los scripts del alumno. */
  scriptErrors: string[];
  /** Error de la comprobación (o "se quedó esperando"). */
  checkError: string | null;
  timedOut: boolean;
  durationMs: number;
}

export interface PageRunOptions {
  html: string;
  /** `null` = sólo cargar la página ("Ejecutar" sin calificar). */
  check: CheckProgram | null;
  timeoutMs: number;
  viewport?: { width: number; height: number };
}

interface ResultsJson {
  salida: string[];
  consola: string[];
  errores: string[];
  check: { estado: string; error: string | null };
}

class Interrupted extends Error {}

export async function runWebPage(options: PageRunOptions): Promise<PageRunOutcome> {
  const startedAt = Date.now();
  const quickjs = await getQuickJS();

  const width = options.check?.width ?? options.viewport?.width ?? 1024;
  const height = options.check?.height ?? options.viewport?.height ?? 768;

  const window = new Window({
    url: "http://localhost/",
    width,
    height,
    settings: {
      enableJavaScriptEvaluation: false,
      disableJavaScriptFileLoading: true,
      disableCSSFileLoading: true,
      enableImageFileLoading: false,
      handleDisabledFileLoadingAsSuccess: true,
      navigation: {
        disableMainFrameNavigation: true,
        disableChildFrameNavigation: true,
        disableChildPageNavigation: true,
        disableFallbackToSetURL: true,
      },
    },
  });

  let runtime: QuickJSRuntime | null = null;
  let context: QuickJSContext | null = null;
  let timedOut = false;
  let checkError: string | null = null;
  const hostErrors: string[] = [];

  try {
    window.document.write(options.html);
    const bridge = new DomBridge(window);
    const scripts = collectScripts(window, hostErrors);

    runtime = quickjs.newRuntime();
    runtime.setMemoryLimit(MEMORY_LIMIT_BYTES);
    runtime.setMaxStackSize(STACK_LIMIT_BYTES);
    runtime.setInterruptHandler(
      shouldInterruptAfterDeadline(Date.now() + options.timeoutMs),
    );
    context = runtime.newContext();
    const ctx = context;
    const rt = runtime;

    const hostFn = ctx.newFunction("__host", (opHandle, argsHandle) => {
      let payload: string;
      try {
        const op = ctx.getString(opHandle);
        const args = JSON.parse(ctx.getString(argsHandle)) as unknown[];
        const value = bridge.call(op, Array.isArray(args) ? args : []);
        payload = JSON.stringify({ v: value === undefined ? null : value });
      } catch (err) {
        const name = err instanceof BridgeError ? err.jsName : "Error";
        const message = err instanceof Error ? err.message : String(err);
        payload = JSON.stringify({ e: message, n: name });
      }
      return ctx.newString(payload);
    });
    ctx.setProp(ctx.global, "__host", hostFn);
    hostFn.dispose();

    const evalOrThrow = (code: string, filename: string): unknown => {
      const result = ctx.evalCode(code, filename, { type: "global" });
      if (result.error) {
        const err = ctx.dump(result.error) as { name?: string; message?: string } | string;
        result.dispose();
        if (isInterrupted(err)) throw new Interrupted();
        throw new Error(describe(err));
      }
      const value = ctx.dump(result.value) as unknown;
      result.dispose();
      return value;
    };

    const drainJobs = () => {
      for (let turn = 0; turn < MAX_LOOP_TURNS && rt.hasPendingJob(); turn++) {
        const res = rt.executePendingJobs();
        if (res.error) {
          const err = ctx.dump(res.error) as unknown;
          res.dispose();
          if (isInterrupted(err)) throw new Interrupted();
          reportToSandbox(err);
        } else {
          res.dispose();
        }
      }
    };

    const reportToSandbox = (err: unknown) => {
      try {
        evalOrThrow(
          `__reportarError(${JSON.stringify({ name: errName(err), message: errMessage(err) })})`,
          "host.js",
        );
      } catch (e) {
        if (e instanceof Interrupted) throw e;
      }
    };

    try {
      evalOrThrow(SANDBOX_PRELUDE, "preludio.js");
      if (options.check) {
        evalOrThrow(
          `__configurar(${JSON.stringify({
            fetch: options.check.fetch,
            storage: options.check.storage,
            prompts: options.check.prompts,
            confirms: options.check.confirms,
            seed: options.check.seed,
          })})`,
          "config.js",
        );
      }

      // Scripts del alumno, en orden de documento, en el ámbito global
      // (igual que varios <script> clásicos de una página).
      scripts.forEach((code, index) => {
        try {
          evalOrThrow(code, `script-${index + 1}.js`);
        } catch (err) {
          if (err instanceof Interrupted) throw err;
          reportToSandbox(parseErrorText(err));
        }
        drainJobs();
      });

      evalOrThrow("__cargar()", "carga.js");
      drainJobs();

      if (options.check) {
        evalOrThrow(
          "__checar(function (__api) { return (async function () { with (__api) {\n" +
            options.check.code +
            "\n} })(); });",
          "comprobacion.js",
        );
        let settled = false;
        for (let turn = 0; turn < MAX_LOOP_TURNS; turn++) {
          drainJobs();
          if (evalOrThrow("__estadoCheck()", "estado.js") !== "pendiente") {
            settled = true;
            break;
          }
          const advanced = evalOrThrow("__avanzarReloj()", "reloj.js");
          if (advanced !== true) {
            drainJobs();
            settled = evalOrThrow("__estadoCheck()", "estado.js") !== "pendiente";
            break;
          }
        }
        if (!settled) {
          checkError =
            "La comprobación se quedó esperando algo que nunca ocurrió (un evento, un temporizador o una promesa).";
        }
      } else {
        for (let fired = 0; fired < MAX_FREE_TIMER_FIRINGS; fired++) {
          drainJobs();
          if (evalOrThrow("__avanzarReloj()", "reloj.js") !== true) break;
        }
        drainJobs();
      }
    } catch (err) {
      if (err instanceof Interrupted) {
        timedOut = true;
      } else {
        checkError = err instanceof Error ? err.message : String(err);
      }
    }

    // Recuperar resultados (con el reloj de interrupción vencido, quitar
    // el manejador para poder leerlos).
    rt.removeInterruptHandler();
    const raw = evalSafe(ctx, "__resultados()");
    const parsed: ResultsJson = raw
      ? (JSON.parse(raw) as ResultsJson)
      : { salida: [], consola: [], errores: [], check: { estado: "error", error: null } };

    if (!timedOut && options.check && !checkError && parsed.check.estado === "error") {
      checkError = parsed.check.error ?? "La comprobación falló.";
    }

    return {
      checkOutput: parsed.salida.join("\n"),
      consoleOutput: parsed.consola.join("\n"),
      scriptErrors: [...hostErrors, ...parsed.errores],
      checkError,
      timedOut,
      durationMs: Date.now() - startedAt,
    };
  } finally {
    try {
      context?.dispose();
    } catch {
      /* sin efecto: el runtime se libera abajo */
    }
    try {
      runtime?.dispose();
    } catch {
      /* QuickJS puede quejarse de objetos vivos tras una interrupción */
    }
    try {
      await window.happyDOM.close();
    } catch {
      /* cerrar una ventana sin tareas pendientes no debe tumbar nada */
    }
  }
}

/** <script> en línea, en orden de documento. Los externos no se cargan. */
function collectScripts(window: Window, hostErrors: string[]): string[] {
  const out: string[] = [];
  const nodes = Array.from(window.document.querySelectorAll("script"));
  for (const node of nodes) {
    const type = (node.getAttribute("type") ?? "").trim().toLowerCase();
    if (type && type !== "text/javascript" && type !== "application/javascript" && type !== "module") {
      continue;
    }
    const src = node.getAttribute("src");
    if (src) {
      hostErrors.push(
        `No se cargan scripts externos (src="${src}"): escribe tu JavaScript dentro de <script>.`,
      );
      continue;
    }
    out.push(node.textContent ?? "");
  }
  return out;
}

function evalSafe(ctx: QuickJSContext, code: string): string | null {
  try {
    const result = ctx.evalCode(code, "resultados.js", { type: "global" });
    if (result.error) {
      result.dispose();
      return null;
    }
    const value = ctx.dump(result.value) as unknown;
    result.dispose();
    return typeof value === "string" ? value : null;
  } catch {
    return null;
  }
}

function isInterrupted(err: unknown): boolean {
  const message = errMessage(err);
  return errName(err) === "InternalError" && /interrupted/i.test(message);
}

function errName(err: unknown): string {
  if (err && typeof err === "object" && "name" in err && typeof err.name === "string") {
    return err.name;
  }
  return "Error";
}

function errMessage(err: unknown): string {
  if (err && typeof err === "object" && "message" in err) return String(err.message);
  return String(err);
}

function describe(err: unknown): string {
  return `${errName(err)}: ${errMessage(err)}`;
}

/** `describe` produce "Nombre: mensaje"; lo regresa a objeto para el sandbox. */
function parseErrorText(err: unknown): { name: string; message: string } {
  const text = err instanceof Error ? err.message : String(err);
  const match = /^(\w*Error): ([\s\S]*)$/.exec(text);
  return match ? { name: match[1], message: match[2] } : { name: "Error", message: text };
}
