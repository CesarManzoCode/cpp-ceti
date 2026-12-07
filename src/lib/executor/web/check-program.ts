// =====================================================================
// Formato del "programa de comprobación" de un caso de prueba web.
//
// En el perfil `web-dom-quickjs`, `TestCase.stdin` NO es entrada
// interactiva: es la comprobación (JavaScript de confianza, escrito por
// el autor del contenido) que se ejecuta DESPUÉS de cargar la página del
// alumno, y cuya salida (`print(...)`) se compara con `expectedStdout`.
// Mismo truco que el perfil SQL (allí `stdin` es el fixture): el
// contrato de TestCase no cambia y la base de datos tampoco.
//
// Las primeras líneas pueden ser directivas `@nombre valor`:
//
//   @ancho 375                       ancho de la ventana (media queries)
//   @alto 700                        alto de la ventana
//   @fetch /api/productos [...]      respuesta simulada de fetch (200)
//   @fetch POST /api/alta 201 {...}  método y estado opcionales
//   @storage carrito [1,2]           valor inicial de localStorage
//   @prompt Ana                      respuesta en cola para prompt()
//   @confirm no                      respuesta en cola para confirm()
//   @semilla 7                       semilla de Math.random
//
// Todo lo demás es el código de la comprobación. Ver
// `docs/vista-previa-web.md`.
// =====================================================================

export interface FetchMock {
  method?: string;
  url: string;
  status: number;
  body: string;
}

export interface CheckProgram {
  width: number;
  height: number;
  fetch: FetchMock[];
  storage: { key: string; value: string }[];
  prompts: (string | null)[];
  confirms: boolean[];
  seed?: number;
  code: string;
}

export const DEFAULT_VIEWPORT = { width: 1024, height: 768 } as const;

const HTTP_METHODS = new Set(["GET", "POST", "PUT", "PATCH", "DELETE"]);

export class CheckProgramError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CheckProgramError";
  }
}

export function parseCheckProgram(source: string | null | undefined): CheckProgram {
  const program: CheckProgram = {
    width: DEFAULT_VIEWPORT.width,
    height: DEFAULT_VIEWPORT.height,
    fetch: [],
    storage: [],
    prompts: [],
    confirms: [],
    code: "",
  };

  const lines = (source ?? "").replace(/\r\n/g, "\n").split("\n");
  let i = 0;
  for (; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line === "") continue;
    const match = /^@([a-z-]+)(?:\s+(.*))?$/.exec(line);
    if (!match) break;
    applyDirective(program, match[1], (match[2] ?? "").trim());
  }
  program.code = lines.slice(i).join("\n");
  return program;
}

function applyDirective(program: CheckProgram, name: string, value: string): void {
  switch (name) {
    case "ancho":
    case "alto": {
      const n = Number(value);
      if (!Number.isInteger(n) || n < 200 || n > 4000) {
        throw new CheckProgramError(`@${name} inválido: "${value}"`);
      }
      if (name === "ancho") program.width = n;
      else program.height = n;
      return;
    }
    case "fetch": {
      const tokens = value.split(/\s+/);
      let method: string | undefined;
      if (tokens.length > 0 && HTTP_METHODS.has(tokens[0].toUpperCase())) {
        method = tokens.shift()!.toUpperCase();
      }
      const url = tokens.shift();
      if (!url) throw new CheckProgramError("@fetch sin URL");
      let status = 200;
      if (tokens.length > 0 && /^\d{3}$/.test(tokens[0])) {
        status = Number(tokens.shift());
      }
      program.fetch.push({ method, url, status, body: tokens.join(" ") });
      return;
    }
    case "storage": {
      const space = value.indexOf(" ");
      if (space <= 0) throw new CheckProgramError(`@storage inválido: "${value}"`);
      program.storage.push({
        key: value.slice(0, space),
        value: value.slice(space + 1),
      });
      return;
    }
    case "prompt":
      program.prompts.push(value === "(nulo)" ? null : value);
      return;
    case "confirm":
      program.confirms.push(!/^(no|false|cancelar)$/i.test(value));
      return;
    case "semilla": {
      const n = Number(value);
      if (!Number.isInteger(n)) throw new CheckProgramError(`@semilla inválida: "${value}"`);
      program.seed = n;
      return;
    }
    default:
      throw new CheckProgramError(`directiva desconocida: @${name}`);
  }
}
