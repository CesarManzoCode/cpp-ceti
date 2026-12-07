import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "carga-y-error",
  title: "Estados de carga y de error",
  description:
    "Distingue cargando, éxito, respuesta con error (404, 500) y falla de red, y comunícalo en la interfaz.",
  estimatedMinutes: 15,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# fetch no falla con un 404

Una petición tiene más de dos finales posibles:

| Situación | ¿Qué hace \`fetch\`? | Qué muestras |
| --- | --- | --- |
| Esperando | promesa pendiente | "Cargando..." |
| 200 OK | se cumple, \`r.ok === true\` | los datos |
| 404, 500… | **se cumple** también, pero \`r.ok === false\` | un mensaje según \`r.status\` |
| Sin red | se **rechaza** | "Sin conexión" |

El error más común: creer que un 404 cae en el \`catch\`. No: el servidor sí respondió. Tienes que revisar \`r.ok\` o \`r.status\` tú mismo:

\`\`\`js
const r = await fetch(url);
if (!r.ok) {
  throw new Error("HTTP " + r.status);   // ahora sí, al catch
}
\`\`\``,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>r.ok</title>
</head>
<body>
  <script>
    // Una respuesta "falsa" con la misma forma que la de fetch
    function respuestaFalsa(status) {
      return Promise.resolve({ ok: status >= 200 && status < 300, status: status });
    }

    async function revisar(status) {
      const r = await respuestaFalsa(status);
      if (!r.ok) {
        console.log(status + ": la promesa se cumplió, pero r.ok es false");
        return;
      }
      console.log(status + ": todo bien");
    }

    async function main() {
      await revisar(200);
      await revisar(404);
      await revisar(500);
    }
    main();
  </script>
</body>
</html>`,
      explanation:
        "Para 404 y 500 la promesa se cumple igual que para 200: la única diferencia está en `ok` y `status`.",
      runnable: true,
      expectedOutput: `200: todo bien
404: la promesa se cumplió, pero r.ok es false
500: la promesa se cumplió, pero r.ok es false`,
    },
    {
      type: "quiz",
      question: "El servidor responde **404 Not Found** a tu `fetch`. ¿Qué pasa?",
      options: [
        "La promesa se rechaza y se ejecuta el `catch`.",
        "La promesa se cumple con una respuesta cuyo `ok` es `false`.",
        "`fetch` lanza un error de sintaxis.",
        "`fetch` reintenta automáticamente.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Sólo se rechaza si no hubo respuesta (red caída, servidor inalcanzable).",
        "",
        "No hay ningún error de sintaxis involucrado.",
        "`fetch` nunca reintenta por su cuenta.",
      ],
      explanation: "Revisa siempre `r.ok` (o `r.status`) antes de usar los datos.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: si la respuesta no es exitosa lanza un error con el código, y pase lo que pase vuelve a habilitar el botón.",
      template: `estado.textContent = "Cargando...";
try {
  const r = await fetch(url);
  if (!r.{{0}}) {
    throw new Error("HTTP " + r.{{1}});
  }
  pintar(await r.json());
} catch (error) {
  estado.textContent = "Error: " + error.message;
} {{2}} {
  boton.disabled = false;
}`,
      blanks: [{ answer: "ok" }, { answer: "status" }, { answer: "finally" }],
    },
    {
      type: "matching",
      prompt: "Relaciona cada situación con lo que deberías mostrar.",
      pairs: [
        { left: "Promesa pendiente", right: "Cargando..." },
        { left: "r.status === 404", right: "No se encontró" },
        { left: "r.status === 500", right: "Error del servidor" },
        { left: "fetch rechazado", right: "Sin conexión" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Horario por grupo

Declara \`async function cargarHorario(grupo)\`:

1. De inmediato: \`#estado\` = \`Cargando...\` y vacía \`#horario\`.
2. Pide \`GET /api/horarios/<grupo>\` (por ejemplo \`/api/horarios/5A\`). La API responde un arreglo \`[{"hora":"07:00","materia":"Programación Web II"}, ...]\`.
3. Según el resultado:
   - **200**: un \`<li>\` por clase con el texto \`<hora> <materia>\`, y \`#estado\` = \`Horario del grupo <grupo>\`.
   - **404**: \`#estado\` = \`No se encontró el grupo\`.
   - **otro error HTTP**: \`#estado\` = \`Error del servidor (<status>)\`.
   - **sin conexión** (fetch rechazado): \`#estado\` = \`Sin conexión\`.

La comprobación llama \`cargarHorario(...)\` directamente con respuestas simuladas.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Horarios</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <label for="grupo">Grupo</label>
  <select id="grupo">
    <option value="5A">5A</option>
    <option value="5B">5B</option>
  </select>
  <button id="ver">Ver horario</button>
  <p id="estado"></p>
  <ul id="horario"></ul>
  <script>
    async function cargarHorario(grupo) {
      const estado = document.querySelector("#estado");
      const ul = document.querySelector("#horario");
      // TODO
    }

    document.querySelector("#ver").addEventListener("click", () => {
      cargarHorario(document.querySelector("#grupo").value);
    });
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Horarios</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <label for="grupo">Grupo</label>
  <select id="grupo">
    <option value="5A">5A</option>
    <option value="5B">5B</option>
  </select>
  <button id="ver">Ver horario</button>
  <p id="estado"></p>
  <ul id="horario"></ul>
  <script>
    async function cargarHorario(grupo) {
      const estado = document.querySelector("#estado");
      const ul = document.querySelector("#horario");
      estado.textContent = "Cargando...";
      ul.innerHTML = "";
      let r;
      try {
        r = await fetch("/api/horarios/" + grupo);
      } catch (error) {
        estado.textContent = "Sin conexión";
        return;
      }
      if (r.status === 404) {
        estado.textContent = "No se encontró el grupo";
        return;
      }
      if (!r.ok) {
        estado.textContent = "Error del servidor (" + r.status + ")";
        return;
      }
      const clases = await r.json();
      clases.forEach((c) => {
        const li = document.createElement("li");
        li.textContent = c.hora + " " + c.materia;
        ul.appendChild(li);
      });
      estado.textContent = "Horario del grupo " + grupo;
    }

    document.querySelector("#ver").addEventListener("click", () => {
      cargarHorario(document.querySelector("#grupo").value);
    });
  </script>
</body>
</html>`,
        hints: [
          "¿En qué caso se ejecuta el `catch` y en cuáles tienes que revisar `r.status`?",
          "Envuelve sólo el `await fetch(...)` en `try/catch`; después revisa 404, luego `!r.ok`.",
          "Escribe `Cargando...` ANTES del primer `await` para que se vea de inmediato.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: `@fetch /api/horarios/5A [{"hora":"07:00","materia":"Programación Web II"},{"hora":"08:40","materia":"Bases de datos"}]
cargarHorario("5A");
print(texto("#estado"));
await esperar(0);
print(texto("#estado"));
print(textos("#horario li").join(" | "));`,
            expectedStdout:
              "Cargando...\nHorario del grupo 5A\n07:00 Programación Web II | 08:40 Bases de datos\n",
            visible: true,
            description: "Respuesta 200",
          },
          {
            stdin: `@fetch /api/horarios/9Z 404 {"error":"no existe"}
cargarHorario("9Z");
await esperar(0);
print(texto("#estado"));
print(cuenta("#horario li"));`,
            expectedStdout: "No se encontró el grupo\n0\n",
            description: "Grupo inexistente (404)",
          },
          {
            stdin: `@fetch /api/horarios/5B 500 {"error":"falla"}
cargarHorario("5B");
await esperar(0);
print(texto("#estado"));
cargarHorario("3C");
await esperar(0);
print(texto("#estado"));`,
            expectedStdout: "Error del servidor (500)\nSin conexión\n",
            description: "Error 500 y sin conexión",
          },
          {
            stdin: `@fetch /api/horarios/5A [{"hora":"07:00","materia":"Cálculo"},{"hora":"08:40","materia":"Física"}]
@fetch /api/horarios/5B [{"hora":"10:20","materia":"Inglés"}]
cargarHorario("5A");
await esperar(0);
cargarHorario("5B");
await esperar(0);
print(textos("#horario li").join(" | "));
print(texto("#estado"));`,
            expectedStdout: "10:20 Inglés\nHorario del grupo 5B\n",
            description: "Cambiar de grupo vacía la lista anterior",
          },
        ],
      },
    },
  ],
});
