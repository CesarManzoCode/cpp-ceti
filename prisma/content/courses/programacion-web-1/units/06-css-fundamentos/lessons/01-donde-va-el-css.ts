import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "donde-va-el-css",
  title: "Dónde va el CSS",
  description:
    "Escribe reglas CSS en una etiqueta style, conoce el atributo style y las hojas externas, y lee una regla: selector, propiedad y valor.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# HTML dice qué es; CSS dice cómo se ve

Una **regla** CSS:

\`\`\`css
h1 {
  color: #1e40af;
  font-size: 32px;
}
\`\`\`

\`h1\` es el **selector** (a quién), \`color\` la **propiedad** y \`#1e40af\` el **valor**. Cada declaración termina en \`;\`.

Tres lugares para escribirlo:

1. **Hoja externa**: \`<link rel="stylesheet" href="estilos.css">\` en el \`head\`. Lo normal en un sitio real: un archivo para todas las páginas.
2. **Etiqueta \`<style>\`** en el \`head\`: para una sola página. **Es la que usaremos aquí**, porque en Índice Cero todo vive en un solo archivo.
3. **Atributo \`style\`**: \`<p style="color: red">\`. Mezcla contenido y diseño; evítalo.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Estilos</title>
  <style>
    body {
      background-color: #f8fafc;
      color: #0f172a;
    }
    h1 {
      color: #1e40af;
    }
  </style>
</head>
<body>
  <h1>Cafetería CETI</h1>
  <p>Menú del día: enchiladas y agua de Jamaica.</p>
</body>
</html>`,
      explanation:
        "Un color `#rrggbb` son tres pares hexadecimales: rojo, verde y azul. `#1e40af` es un azul; `#f8fafc`, casi blanco.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "En `p { color: #15803d; }`, ¿qué es `color`?",
      options: ["El selector", "La propiedad", "El valor", "La etiqueta"],
      correctIndex: 1,
      explanation: "`p` es el selector, `color` la propiedad y `#15803d` el valor.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la regla: el fondo de la página en `#f8fafc`. Fíjate en la puntuación.",
      template: `{{0}} {
  background-color{{1}} #f8fafc{{2}}
}`,
      blanks: [{ answer: "body" }, { answer: ":" }, { answer: ";" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Primer estilo

Dentro del \`<style>\` (no uses el atributo \`style\`):

1. \`body\`: fondo \`#f8fafc\` y color de texto \`#0f172a\`.
2. \`h1\`: color \`#1e40af\`.

Los párrafos no necesitan regla propia: heredan el color del \`body\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Primer estilo</title>
  <style>
    /* TODO: reglas para body y h1 */
  </style>
</head>
<body>
  <h1>Taller de Electrónica</h1>
  <p>Las prácticas empiezan a las 7:00.</p>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Primer estilo</title>
  <style>
    body {
      background-color: #f8fafc;
      color: #0f172a;
    }
    h1 {
      color: #1e40af;
    }
  </style>
</head>
<body>
  <h1>Taller de Electrónica</h1>
  <p>Las prácticas empiezan a las 7:00.</p>
</body>
</html>`,
        hints: [
          "¿Qué propiedad cambia el fondo y cuál el color del texto?",
          "`background-color` para el fondo; `color` para el texto.",
          "Cada declaración termina en `;` y cada regla va entre `{ }`.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          {
            stdin: `print(color("h1"));`,
            expectedStdout: "rgb(30, 64, 175)\n",
            visible: true,
            description: "El h1 es azul (#1e40af)",
          },
          {
            stdin: `print(color("body", "background-color"));
print(color("p"));`,
            expectedStdout: "rgb(248, 250, 252)\nrgb(15, 23, 42)\n",
            visible: false,
            description: "Fondo del body y color heredado por el párrafo",
          },
          {
            stdin: `print(existe("head style"));
print(cuenta("[style]"));`,
            expectedStdout: "true\n0\n",
            visible: false,
            description: "Todo el CSS va en la etiqueta style",
          },
        ],
      },
    },
  ],
});
