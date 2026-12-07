import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "eventos-click",
  title: "Responder a un clic",
  description:
    "Escucha el evento click con addEventListener y actualiza la página cada vez que el usuario presiona un botón.",
  estimatedMinutes: 15,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Esperar a que el usuario haga algo

\`\`\`js
const boton = document.querySelector("#sumar");
let asistentes = 0;

boton.addEventListener("click", function () {
  asistentes = asistentes + 1;
  contador.textContent = "Asistentes: " + asistentes;
});
\`\`\`

- \`addEventListener("click", función)\` **registra** la función; no la ejecuta en ese momento.
- La función corre **cada vez** que hay un clic.
- La variable \`asistentes\` vive **fuera** de la función para que recuerde su valor entre clics.
- Usa \`<button type="button">\`: es accesible con teclado y no intenta enviar un formulario.

Otros eventos comunes: \`"input"\` (escriben en un campo), \`"submit"\` (envían un formulario), \`"keydown"\` (presionan una tecla).`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Clic</title>
</head>
<body>
  <button type="button" id="boton">Presióname</button>
  <script>
    const boton = document.querySelector("#boton");
    let clics = 0;
    boton.addEventListener("click", function () {
      clics = clics + 1;
      console.log("Clic número " + clics);
    });
    boton.click();
    boton.click();
  </script>
</body>
</html>`,
      explanation:
        "`boton.click()` simula dos clics desde el código para que veas la salida al ejecutar. En la vista previa, cada clic tuyo agrega una línea en la consola del navegador.",
      runnable: true,
      expectedOutput: `Clic número 1
Clic número 2`,
    },
    {
      type: "quiz",
      question:
        "Un contador declara `let total = 0;` **dentro** de la función del clic. Después de tres clics, ¿qué muestra?",
      options: ["3", "1", "0", "Un error"],
      correctIndex: 1,
      explanation:
        "Cada clic crea un `total` nuevo en 0 y le suma 1: siempre 1. La variable debe vivir fuera de la función.",
    },
    {
      type: "fill_blank",
      prompt: "Registra una función que se ejecute en cada clic del botón.",
      template: `const boton = document.querySelector("#reiniciar");
boton.{{0}}("{{1}}", {{2}} () {
  contador.textContent = "Asistentes: 0";
});`,
      blanks: [{ answer: "addEventListener" }, { answer: "click" }, { answer: "function" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Contador de asistencia

La página tiene \`<p id="contador">Asistentes: 0</p>\` y dos botones. Programa:

- Cada clic en \`#sumar\` suma 1 y el párrafo muestra \`Asistentes: N\`.
- Un clic en \`#reiniciar\` vuelve a \`Asistentes: 0\`, y los siguientes clics en \`#sumar\` cuentan desde ahí.

Escribe siempre el texto completo (\`"Asistentes: " + total\`).`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Asistencia</title>
</head>
<body>
  <h1>Asistencia al taller</h1>
  <p id="contador">Asistentes: 0</p>
  <button type="button" id="sumar">Llegó alguien</button>
  <button type="button" id="reiniciar">Reiniciar</button>
  <script>
    const contador = document.querySelector("#contador");
    // TODO: selecciona los botones, guarda el total y registra los clics
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Asistencia</title>
</head>
<body>
  <h1>Asistencia al taller</h1>
  <p id="contador">Asistentes: 0</p>
  <button type="button" id="sumar">Llegó alguien</button>
  <button type="button" id="reiniciar">Reiniciar</button>
  <script>
    const contador = document.querySelector("#contador");
    const sumar = document.querySelector("#sumar");
    const reiniciar = document.querySelector("#reiniciar");
    let total = 0;

    sumar.addEventListener("click", function () {
      total = total + 1;
      contador.textContent = "Asistentes: " + total;
    });

    reiniciar.addEventListener("click", function () {
      total = 0;
      contador.textContent = "Asistentes: " + total;
    });
  </script>
</body>
</html>`,
        hints: [
          "¿Dónde tiene que vivir la variable `total` para que recuerde su valor entre clics?",
          "Necesitas dos `addEventListener`: uno por botón.",
          "En reiniciar, regresa `total` a 0 **y** actualiza el texto.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: `click("#sumar");
print(texto("#contador"));`,
            expectedStdout: "Asistentes: 1\n",
            visible: true,
            description: "Un clic suma uno",
          },
          {
            stdin: `click("#sumar");
click("#sumar");
click("#sumar");
click("#sumar");
print(texto("#contador"));`,
            expectedStdout: "Asistentes: 4\n",
            visible: false,
            description: "Cuatro clics",
          },
          {
            stdin: `print(texto("#contador"));
click("#sumar");
click("#sumar");
click("#reiniciar");
print(texto("#contador"));
click("#sumar");
print(texto("#contador"));`,
            expectedStdout: "Asistentes: 0\nAsistentes: 0\nAsistentes: 1\n",
            visible: false,
            description: "Reiniciar y volver a contar",
          },
        ],
      },
    },
  ],
});
