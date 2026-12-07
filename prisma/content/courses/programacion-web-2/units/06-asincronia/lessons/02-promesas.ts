import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "promesas",
  title: "Promesas",
  description:
    "Representa un resultado que llegará después con una Promise; consúmela con then, catch y finally.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Una promesa de resultado

Anidar callbacks dentro de callbacks se vuelve ilegible. Una **Promise** es un objeto que representa un valor que llegará después. Tiene tres estados:

- **pendiente** — todavía no hay resultado;
- **cumplida** — llegó el valor (\`resolve(valor)\`);
- **rechazada** — hubo un error (\`reject(error)\`).

\`\`\`js
function consultarCupo(taller) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (taller === "Robótica") resolve(5);
      else reject(new Error("Taller no encontrado"));
    }, 1000);
  });
}

consultarCupo("Robótica")
  .then((cupo) => console.log(cupo))          // si se cumple
  .catch((error) => console.log(error.message)) // si se rechaza
  .finally(() => console.log("Listo"));         // en ambos casos
\`\`\`

\`fetch\`, que verás en la unidad siguiente, regresa una promesa.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Promesas</title>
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

    console.log("Consultando...");
    consultarCupo("Robótica")
      .then((cupo) => console.log("Cupo: " + cupo))
      .catch((error) => console.log("Error: " + error.message));

    consultarCupo("Ajedrez")
      .then((cupo) => console.log("Cupo: " + cupo))
      .catch((error) => console.log("Error: " + error.message))
      .finally(() => console.log("Consulta terminada"));
  </script>
</body>
</html>`,
      explanation:
        "\"Consultando...\" sale de inmediato. Un segundo después se cumple la primera promesa y se rechaza la segunda; `finally` corre al final de la segunda cadena.",
      runnable: true,
      expectedOutput: `Consultando...
Cupo: 5
Error: Taller no encontrado
Consulta terminada`,
    },
    {
      type: "quiz",
      question: "¿Qué recibe la función que le pasas a `.then`?",
      options: [
        "La promesa misma.",
        "El valor con el que se llamó `resolve`.",
        "El error del `reject`.",
        "Nada; sólo avisa que terminó.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "`then` recibe el valor ya resuelto, no la promesa.",
        "",
        "El error llega a `.catch`.",
        "Eso se parece más a `.finally`, que no recibe el valor.",
      ],
      explanation: "`resolve(5)` → `.then((cupo) => ...)` recibe `5`.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa `pausa`: crea una promesa que se cumple después de `ms` milisegundos, y úsala.",
      template: `function pausa(ms) {
  return new {{0}}((resolve) => {
    setTimeout({{1}}, ms);
  });
}
pausa(500).{{2}}(() => console.log("Listo"));`,
      blanks: [{ answer: "Promise" }, { answer: "resolve" }, { answer: "then" }],
    },
    {
      type: "matching",
      prompt: "Relaciona cada parte con su papel.",
      pairs: [
        { left: "resolve(valor)", right: "Cumple la promesa con un resultado" },
        { left: "reject(error)", right: "Rechaza la promesa con un error" },
        { left: ".then(fn)", right: "Recibe el resultado si se cumple" },
        { left: ".catch(fn)", right: "Recibe el error si se rechaza" },
        { left: ".finally(fn)", right: "Corre en ambos casos" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Consulta de calificación

Declara \`function consultarCalificacion(matricula)\` que **regrese una promesa** que, **500 ms** después:

- se cumple con la calificación (número) si la matrícula está en este objeto:

  \`\`\`js
  const calificaciones = { A001: 92, A002: 67, A003: 100 };
  \`\`\`

- se rechaza con \`new Error("Matrícula no encontrada")\` si no está.

La comprobación usa tu función con \`.then\`, \`.catch\` y \`await\`, y avanza el reloj. Por ejemplo:

\`\`\`js
consultarCalificacion("A001").then(function (c) { print("Calificación: " + c); });
await esperar(499);
print("Aún esperando");
await esperar(1);
\`\`\`

imprime \`Aún esperando\` y luego \`Calificación: 92\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Calificaciones</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <script>
    const calificaciones = { A001: 92, A002: 67, A003: 100 };

    function consultarCalificacion(matricula) {
      // TODO: return new Promise(...) con setTimeout de 500 ms
    }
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
  </style>
</head>
<body>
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

    consultarCalificacion("A001").then((c) => console.log("Calificación: " + c));
  </script>
</body>
</html>`,
        hints: [
          "¿Qué debe regresar la función de inmediato, antes de que pasen los 500 ms?",
          "Dentro de `new Promise((resolve, reject) => { ... })` programa un `setTimeout` de 500.",
          "`matricula in calificaciones` te dice si la clave existe.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: `consultarCalificacion("A001").then(function (c) { print("Calificación: " + c); });
await esperar(499);
print("Aún esperando");
await esperar(1);`,
            expectedStdout: "Aún esperando\nCalificación: 92\n",
            visible: true,
            description: "Se cumple a los 500 ms",
          },
          {
            stdin: `consultarCalificacion("Z999")
  .then(function (c) { print("Calificación: " + c); })
  .catch(function (e) { print("Error: " + e.message); });
await esperar(500);
consultarCalificacion("A002").then(function (c) { print("Calificación: " + c); });
await esperar(500);`,
            expectedStdout: "Error: Matrícula no encontrada\nCalificación: 67\n",
            description: "Matrícula inexistente y otra válida",
          },
          {
            stdin: `print(consultarCalificacion("A003") instanceof Promise);
var c = await consultarCalificacion("A003");
print(c);`,
            expectedStdout: "true\n100\n",
            description: "Regresa una promesa que se puede esperar",
          },
        ],
      },
    },
  ],
});
