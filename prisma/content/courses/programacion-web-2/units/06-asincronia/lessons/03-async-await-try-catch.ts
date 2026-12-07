import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "async-await-try-catch",
  title: "async/await con try/catch",
  description:
    "Escribe código asíncrono que se lee de arriba abajo, maneja errores con try/catch y limpia con finally.",
  estimatedMinutes: 15,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Promesas que se leen como código normal

\`await\` pausa **sólo la función** \`async\` donde está, hasta que la promesa se cumpla, y te da su valor:

\`\`\`js
async function mostrarCupo(taller) {
  cargando.hidden = false;
  try {
    const cupo = await consultarCupo(taller);   // espera aquí
    resultado.textContent = cupo + " lugares";
  } catch (error) {                             // si la promesa se rechaza
    resultado.textContent = "Error: " + error.message;
  } finally {                                   // siempre, al final
    cargando.hidden = true;
  }
}
\`\`\`

- Una función \`async\` **siempre regresa una promesa**.
- \`await\` sólo se usa dentro de funciones \`async\`.
- Mientras una función espera, el resto de la página sigue respondiendo.
- \`finally\` es el lugar para apagar indicadores de carga: corre haya error o no.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>async/await</title>
</head>
<body>
  <script>
    function consultarCupo(taller) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (taller === "Robótica") {
            resolve(5);
          } else {
            reject(new Error("Taller no encontrado"));
          }
        }, 1000);
      });
    }

    async function mostrarCupo(taller) {
      console.log("Buscando " + taller + "...");
      try {
        const cupo = await consultarCupo(taller);
        console.log(taller + ": " + cupo + " lugares");
      } catch (error) {
        console.log("Error: " + error.message);
      } finally {
        console.log("Fin de " + taller);
      }
    }

    async function main() {
      await mostrarCupo("Robótica");
      await mostrarCupo("Ajedrez");
      console.log("Todo listo");
    }

    main();
    console.log("main() ya regresó una promesa");
  </script>
</body>
</html>`,
      explanation:
        "`main()` empieza, imprime \"Buscando Robótica...\" y al llegar al primer `await` regresa el control: por eso la última línea sale en segundo lugar. Lo demás ocurre en orden conforme se cumplen las promesas.",
      runnable: true,
      expectedOutput: `Buscando Robótica...
main() ya regresó una promesa
Robótica: 5 lugares
Fin de Robótica
Buscando Ajedrez...
Error: Taller no encontrado
Fin de Ajedrez
Todo listo`,
    },
    {
      type: "quiz",
      question: "¿Qué regresa al llamarla `async function total() { return 10; }`?",
      options: [
        "El número 10.",
        "Una promesa que se cumple con 10.",
        "`undefined`.",
        "Un error, porque no hay `await`.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Una función `async` envuelve su resultado en una promesa.",
        "",
        "Sí regresa algo: una promesa.",
        "`await` es opcional dentro de una función `async`.",
      ],
      explanation:
        "Para obtener el 10 necesitas `await total()` (dentro de otra función async) o `total().then(...)`.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: la función es asíncrona, espera a `obtenerDatos()` y atrapa el error si falla.",
      template: `{{0}} function cargar() {
  try {
    const datos = {{1}} obtenerDatos();
    console.log(datos);
  } {{2}} (error) {
    console.log("Falló: " + error.message);
  }
}`,
      blanks: [{ answer: "async" }, { answer: "await" }, { answer: "catch" }],
    },
    {
      type: "code_completion",
      prompt:
        "Ordena la función para que el indicador de carga se apague aunque `enviarDatos` falle.",
      lines: [
        "async function guardar() {",
        "  cargando.hidden = false;",
        "  try {",
        "    await enviarDatos();",
        "  } finally {",
        "    cargando.hidden = true;",
        "  }",
        "}",
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Mostrar calificación con indicador de carga

El script ya trae \`consultarCalificacion(matricula)\` (la de la lección anterior: promesa de 500 ms). La página tiene \`<p id="cargando" hidden>Cargando...</p>\` y \`<p id="resultado">\`.

Declara \`async function mostrarCalificacion(matricula)\` que:

1. Muestre \`#cargando\` (quítale \`hidden\`) y vacíe \`#resultado\`.
2. Espere a \`consultarCalificacion(matricula)\` con \`await\`.
3. Si se cumple: \`#resultado\` = \`<matricula>: <calificación>\` (por ejemplo \`A001: 92\`).
4. Si falla: \`#resultado\` = \`Error: <mensaje>\`.
5. **Siempre**, al final, oculte \`#cargando\`.

Llama a \`consultarCalificacion\` por su nombre: la comprobación puede **reemplazarla** por otra versión con datos distintos.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Calificaciones</title>
  <style>
    body { font-family: sans-serif; }
    #cargando { color: #6b7280; }
  </style>
</head>
<body>
  <label for="matricula">Matrícula</label>
  <input id="matricula" value="A001">
  <button id="consultar">Consultar</button>
  <p id="cargando" hidden>Cargando...</p>
  <p id="resultado"></p>
  <script>
    const calificaciones = { A001: 92, A002: 67, A003: 100 };

    function consultarCalificacion(matricula) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (matricula in calificaciones) {
            resolve(calificaciones[matricula]);
          } else {
            reject(new Error("Matrícula no encontrada"));
          }
        }, 500);
      });
    }

    async function mostrarCalificacion(matricula) {
      // TODO: try / catch / finally
    }

    document.querySelector("#consultar").addEventListener("click", () => {
      mostrarCalificacion(document.querySelector("#matricula").value.trim());
    });
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Calificaciones</title>
  <style>
    body { font-family: sans-serif; }
    #cargando { color: #6b7280; }
  </style>
</head>
<body>
  <label for="matricula">Matrícula</label>
  <input id="matricula" value="A001">
  <button id="consultar">Consultar</button>
  <p id="cargando" hidden>Cargando...</p>
  <p id="resultado"></p>
  <script>
    const calificaciones = { A001: 92, A002: 67, A003: 100 };

    function consultarCalificacion(matricula) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (matricula in calificaciones) {
            resolve(calificaciones[matricula]);
          } else {
            reject(new Error("Matrícula no encontrada"));
          }
        }, 500);
      });
    }

    async function mostrarCalificacion(matricula) {
      const cargando = document.querySelector("#cargando");
      const resultado = document.querySelector("#resultado");
      cargando.hidden = false;
      resultado.textContent = "";
      try {
        const calif = await consultarCalificacion(matricula);
        resultado.textContent = matricula + ": " + calif;
      } catch (error) {
        resultado.textContent = "Error: " + error.message;
      } finally {
        cargando.hidden = true;
      }
    }

    document.querySelector("#consultar").addEventListener("click", () => {
      mostrarCalificacion(document.querySelector("#matricula").value.trim());
    });
  </script>
</body>
</html>`,
        hints: [
          "¿Dónde pones el código que debe correr tanto si hubo error como si no?",
          "`const calif = await consultarCalificacion(matricula);` dentro de `try`.",
          "Oculta `#cargando` en `finally` con `cargando.hidden = true`.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: `mostrarCalificacion("A001");
print(existe("#cargando[hidden]"));
await esperar(500);
print(texto("#resultado"));
print(existe("#cargando[hidden]"));`,
            expectedStdout: "false\nA001: 92\ntrue\n",
            visible: true,
            description: "Consulta exitosa",
          },
          {
            stdin: `mostrarCalificacion("X1");
print(existe("#cargando[hidden]"));
await esperar(500);
print(texto("#resultado"));
print(existe("#cargando[hidden]"));`,
            expectedStdout: "false\nError: Matrícula no encontrada\ntrue\n",
            description: "Matrícula inexistente",
          },
          {
            stdin: `window.consultarCalificacion = function (m) {
  return new Promise(function (res) {
    setTimeout(function () { res(77); }, 100);
  });
};
mostrarCalificacion("B200");
await esperar(100);
print(texto("#resultado"));
print(existe("#cargando[hidden]"));`,
            expectedStdout: "B200: 77\ntrue\n",
            description: "Otra fuente de datos",
          },
        ],
      },
    },
  ],
});
