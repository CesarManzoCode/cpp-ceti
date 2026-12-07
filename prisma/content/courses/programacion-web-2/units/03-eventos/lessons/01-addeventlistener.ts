import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "addeventlistener",
  title: "Escuchar eventos con addEventListener",
  description:
    "Conecta funciones a clics y otros eventos sin mezclar JavaScript en el HTML.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# Cuando el usuario hace algo

Un **evento** es algo que pasa en la página: un clic, una tecla, escribir en un campo, enviar un formulario. Le pides al elemento que te avise:

\`\`\`js
const boton = document.querySelector("#saludar");
boton.addEventListener("click", saludar);   // pasa la función, NO la llames

function saludar() {
  console.log("¡Hola!");
}
\`\`\`

- El primer argumento es el **tipo** de evento: \`"click"\`, \`"input"\`, \`"submit"\`, \`"keydown"\`…
- El segundo es la función que se ejecutará **después**, cada vez que ocurra.
- Escribir \`saludar()\` con paréntesis la ejecutaría **ya** y pasaría su resultado (\`undefined\`).
- Evita \`onclick="..."\` en el HTML: separa estructura y comportamiento.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Clics</title>
</head>
<body>
  <button id="saludar">Saludar</button>
  <p id="mensaje"></p>
  <script>
    const boton = document.querySelector("#saludar");
    let clics = 0;

    boton.addEventListener("click", () => {
      clics = clics + 1;
      document.querySelector("#mensaje").textContent = "Clics: " + clics;
      console.log("Clic número " + clics);
    });

    boton.click();
    boton.click();
    console.log(document.querySelector("#mensaje").textContent);
  </script>
</body>
</html>`,
      explanation:
        "`boton.click()` simula un clic desde código: útil para probar. La variable `clics` vive fuera de la función, por eso conserva su valor entre clics.",
      runnable: true,
      expectedOutput: `Clic número 1
Clic número 2
Clics: 2`,
    },
    {
      type: "quiz",
      question:
        "¿Qué está mal en `boton.addEventListener(\"click\", saludar());`?",
      options: [
        "Nada, así se escribe.",
        "`saludar()` se ejecuta de inmediato y se registra su resultado (`undefined`), no la función.",
        "El tipo de evento debe ir en mayúsculas.",
        "Falta un tercer argumento obligatorio.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Los paréntesis cambian todo: llaman a la función en ese momento.",
        "",
        "Los tipos de evento van en minúsculas: `\"click\"`.",
        "El tercer argumento es opcional.",
      ],
      explanation:
        "Pasa la referencia: `addEventListener(\"click\", saludar)` o una flecha `() => saludar()`.",
    },
    {
      type: "fill_blank",
      prompt:
        "Haz que cada clic en `#me-gusta` ejecute la función `contar`.",
      template: `let total = 0;
function contar() {
  total++;
  document.querySelector("#total").textContent = total;
}
document.querySelector("#me-gusta").{{0}}("{{1}}", {{2}});`,
      blanks: [
        { answer: "addEventListener" },
        { answer: "click" },
        { answer: "contar" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Contador de asistentes

La página tiene \`<p id="contador">0</p>\` y tres botones: \`#mas\` (+1), \`#menos\` (−1) y \`#reiniciar\`.

Programa los tres con \`addEventListener\`:

- \`#mas\` suma 1.
- \`#menos\` resta 1, pero el contador **nunca baja de 0**.
- \`#reiniciar\` lo regresa a 0.

Después de cada clic, \`#contador\` muestra el número actual. La comprobación hace clics reales, por ejemplo tres en \`#mas\` y uno en \`#menos\`, y revisa que \`#contador\` diga \`2\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Asistentes</title>
  <style>
    body { font-family: sans-serif; text-align: center; }
    #contador { font-size: 48px; margin: 8px; }
    button { font-size: 18px; padding: 6px 14px; }
  </style>
</head>
<body>
  <h1>Asistentes al taller</h1>
  <p id="contador">0</p>
  <button id="menos">−1</button>
  <button id="mas">+1</button>
  <button id="reiniciar">Reiniciar</button>
  <script>
    let asistentes = 0;

    function mostrar() {
      document.querySelector("#contador").textContent = asistentes;
    }

    // TODO: listeners de #mas, #menos y #reiniciar
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Asistentes</title>
  <style>
    body { font-family: sans-serif; text-align: center; }
    #contador { font-size: 48px; margin: 8px; }
    button { font-size: 18px; padding: 6px 14px; }
  </style>
</head>
<body>
  <h1>Asistentes al taller</h1>
  <p id="contador">0</p>
  <button id="menos">−1</button>
  <button id="mas">+1</button>
  <button id="reiniciar">Reiniciar</button>
  <script>
    let asistentes = 0;

    function mostrar() {
      document.querySelector("#contador").textContent = asistentes;
    }

    document.querySelector("#mas").addEventListener("click", () => {
      asistentes = asistentes + 1;
      mostrar();
    });

    document.querySelector("#menos").addEventListener("click", () => {
      if (asistentes > 0) {
        asistentes = asistentes - 1;
      }
      mostrar();
    });

    document.querySelector("#reiniciar").addEventListener("click", () => {
      asistentes = 0;
      mostrar();
    });
  </script>
</body>
</html>`,
        hints: [
          "¿Dónde guardas el número para que sobreviva entre un clic y otro?",
          "Antes de restar, pregunta si `asistentes > 0`.",
          "Cada listener cambia la variable y luego llama a `mostrar()`.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: `click("#mas");
click("#mas");
click("#mas");
click("#menos");
print(texto("#contador"));`,
            expectedStdout: "2\n",
            visible: true,
            description: "Tres más y uno menos",
          },
          {
            stdin: `click("#menos");
click("#menos");
print(texto("#contador"));
click("#mas");
print(texto("#contador"));`,
            expectedStdout: "0\n1\n",
            description: "No baja de cero",
          },
          {
            stdin: `click("#mas");
click("#mas");
click("#mas");
click("#mas");
click("#mas");
click("#reiniciar");
print(texto("#contador"));
click("#mas");
print(texto("#contador"));`,
            expectedStdout: "0\n1\n",
            description: "Reiniciar y seguir contando",
          },
        ],
      },
    },
  ],
});
