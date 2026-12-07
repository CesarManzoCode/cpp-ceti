import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "box-sizing",
  title: "box-sizing y centrar con margin auto",
  description:
    "Calcula el ancho real de una caja con content-box y border-box, y centra un contenedor.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# ¿Cuánto mide en realidad?

\`\`\`css
.columna { width: 300px; padding: 20px; border: 5px solid #94a3b8; }
\`\`\`

- Con \`box-sizing: content-box\` (el valor por defecto), \`width\` es sólo el contenido:
  **300 + 20 + 20 + 5 + 5 = 350px** de ancho real. Sorpresa: ya no cabe donde esperabas.
- Con \`box-sizing: border-box\`, \`width\` incluye padding y borde: mide **300px**, y el contenido se encoge a 250.

Casi todos los proyectos empiezan con:

\`\`\`css
* { box-sizing: border-box; }
\`\`\`

(\`*\` es el selector universal: todos los elementos.)

**Centrar una caja**: dale un ancho y márgenes laterales automáticos.

\`\`\`css
.contenedor { width: 600px; margin: 0 auto; }
\`\`\``,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>box-sizing</title>
  <style>
    .caja {
      width: 300px;
      padding: 20px;
      border: 5px solid #1e40af;
      margin-bottom: 12px;
      background-color: #e0f2fe;
    }
    .border-box { box-sizing: border-box; }
  </style>
</head>
<body>
  <div class="caja">content-box: mide 350px</div>
  <div class="caja border-box">border-box: mide 300px</div>
</body>
</html>`,
      explanation:
        "Las dos tienen `width: 300px`, pero en la vista previa la primera se ve más ancha: suma padding y borde.",
      runnable: true,
    },
    {
      type: "quiz",
      question:
        "`width: 200px; padding: 10px; border: 2px solid;` con `content-box`. ¿Cuál es el ancho total?",
      options: ["200px", "212px", "224px", "220px"],
      correctIndex: 2,
      explanation: "200 + 10 + 10 + 2 + 2 = 224px.",
    },
    {
      type: "quiz",
      question: "La misma caja con `box-sizing: border-box`. ¿Cuánto mide el área de contenido?",
      options: ["200px", "176px", "180px", "196px"],
      correctIndex: 1,
      explanation: "El total queda en 200; al contenido le quedan 200 − 20 − 4 = 176px.",
    },
    {
      type: "fill_blank",
      prompt: "Haz que todos los elementos usen border-box y centra el contenedor de 600px.",
      template: `{{0}} { box-sizing: {{1}}; }
.contenedor {
  width: 600px;
  margin: 0 {{2}};
}`,
      blanks: [{ answer: "*" }, { answer: "border-box" }, { answer: "auto" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Columnas que sí caben

1. Haz que **todos** los elementos usen \`box-sizing: border-box\` con el selector universal \`*\`.
2. \`.contenedor\`: \`width: 600px\` y centrado con \`margin: 0 auto\`.
3. \`.columna\`: \`width: 300px\`, \`padding: 20px\` y \`border: 5px solid #94a3b8\`.

Con border-box, dos columnas de 300px caben exactas en 600px.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Columnas</title>
  <style>
    /* TODO: selector universal */

    /* TODO: .contenedor */

    /* TODO: .columna */
    .columna { display: inline-block; vertical-align: top; }
  </style>
</head>
<body>
  <div class="contenedor"><div class="columna">
      <h2>Turno matutino</h2>
      <p>7:00 a 13:00</p>
    </div><div class="columna">
      <h2>Turno vespertino</h2>
      <p>13:00 a 19:00</p>
    </div></div>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Columnas</title>
  <style>
    * { box-sizing: border-box; }

    .contenedor {
      width: 600px;
      margin: 0 auto;
    }

    .columna {
      width: 300px;
      padding: 20px;
      border: 5px solid #94a3b8;
    }
    .columna { display: inline-block; vertical-align: top; }
  </style>
</head>
<body>
  <div class="contenedor"><div class="columna">
      <h2>Turno matutino</h2>
      <p>7:00 a 13:00</p>
    </div><div class="columna">
      <h2>Turno vespertino</h2>
      <p>13:00 a 19:00</p>
    </div></div>
</body>
</html>`,
        hints: [
          "¿Qué selector elige a todos los elementos de la página?",
          "`margin: 0 auto` deja 0 arriba y abajo, y reparte el espacio sobrante a los lados.",
          "El `border` va completo: `5px solid #94a3b8`.",
        ],
        difficulty: "medium",
        xpReward: 25,
        testCases: [
          {
            stdin: `print(css(".columna", "box-sizing"));
print(css("p", "box-sizing"), css(".contenedor", "box-sizing"));`,
            expectedStdout: "border-box\nborder-box border-box\n",
            visible: true,
            description: "Todos los elementos usan border-box",
          },
          {
            stdin: `print(css(".contenedor", "width"));
print(css(".contenedor", "margin-left"), css(".contenedor", "margin-right"));`,
            expectedStdout: "600px\nauto auto\n",
            visible: false,
            description: "El contenedor está centrado",
          },
          {
            stdin: `print(css(".columna", "width"), css(".columna", "padding-left"), css(".columna", "border-left-width"));`,
            expectedStdout: "300px 20px 5px\n",
            visible: false,
            description: "Medidas de cada columna",
          },
        ],
      },
    },
  ],
});
