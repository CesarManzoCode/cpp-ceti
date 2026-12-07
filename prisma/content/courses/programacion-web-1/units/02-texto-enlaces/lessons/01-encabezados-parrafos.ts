import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "encabezados-parrafos",
  title: "Encabezados en jerarquía y párrafos",
  description:
    "Organiza un texto con h1, h2 y h3 como un índice, y separa las ideas en párrafos.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# Los títulos son un índice

HTML tiene seis niveles: \`<h1>\` … \`<h6>\`. **No** son tamaños de letra: son niveles de importancia.

\`\`\`html
<h1>Reglamento del laboratorio</h1>   <!-- el tema de la página -->
<h2>Antes de entrar</h2>              <!-- una sección -->
<p>Deja tu mochila en los lockers.</p>
<h2>Durante la práctica</h2>
<h3>Uso del cautín</h3>               <!-- subsección de "Durante" -->
<p>Regrésalo siempre a su base.</p>
\`\`\`

Reglas prácticas:

- Un solo \`<h1>\` por página.
- No te saltes niveles: después de un \`h2\` viene un \`h3\`, no un \`h4\`.
- Cada idea va en su propio \`<p>\`. Los saltos de línea del código **no** se ven en la página.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Saltos de línea</title>
</head>
<body>
  <h1>Prueba de párrafos</h1>
  <p>Esta línea
     y esta otra
     se ven juntas.</p>
  <p>Este es otro párrafo: sí empieza en un renglón nuevo.</p>
</body>
</html>`,
      explanation:
        "El navegador junta los espacios y saltos de línea en uno solo. Para separar ideas usa párrafos distintos, no Enter en el código.",
      runnable: true,
    },
    {
      type: "quiz",
      question:
        "Tu página tiene `h1`, luego `h2` \"Requisitos\" y quieres una subsección \"Documentos\" dentro de Requisitos. ¿Qué etiqueta usas?",
      options: ["`<h1>`", "`<h3>`", "`<h4>`", "`<p>` con letra grande"],
      correctIndex: 1,
      feedbackPerOption: [
        "Sólo debe haber un `h1` por página.",
        "",
        "Te saltarías el nivel `h3`.",
        "Un párrafo no forma parte del índice de la página.",
      ],
      explanation: "Una subsección de un `h2` es un `h3`: un nivel más abajo, sin saltos.",
    },
    {
      type: "fill_blank",
      prompt: "Completa los niveles: título de la página, una sección y una subsección dentro de ella.",
      template: `<{{0}}>Guía del taller</h1>
<{{1}}>Seguridad</h2>
<{{2}}>Lentes de protección</h3>`,
      blanks: [{ answer: "h1" }, { answer: "h2" }, { answer: "h3" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Reglamento del laboratorio

Escribe en el \`<body>\`, en este orden:

1. \`<h1>\` → \`Reglamento del laboratorio\`
2. \`<h2>\` → \`Antes de entrar\`, seguido de un \`<p>\`
3. \`<h2>\` → \`Durante la práctica\`, seguido de un \`<p>\`
4. \`<h3>\` → \`Uso del cautín\`, seguido de un \`<p>\`

En total debe haber **exactamente 3** párrafos; su texto es libre.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Reglamento</title>
</head>
<body>
  <!-- TODO: h1, h2 + p, h2 + p, h3 + p -->
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Reglamento</title>
</head>
<body>
  <h1>Reglamento del laboratorio</h1>
  <h2>Antes de entrar</h2>
  <p>Deja tu mochila en los lockers y lávate las manos.</p>
  <h2>Durante la práctica</h2>
  <p>Trabaja sólo en tu mesa y con el equipo asignado.</p>
  <h3>Uso del cautín</h3>
  <p>Regrésalo siempre a su base después de usarlo.</p>
</body>
</html>`,
        hints: [
          "¿Qué nivel le corresponde a una subsección de \"Durante la práctica\"?",
          "Después de cada encabezado de sección va su `<p>`.",
          "El orden de etiquetas queda: h1, h2, p, h2, p, h3, p.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          {
            stdin: `print(cuenta("h1"), cuenta("h2"), cuenta("h3"));`,
            expectedStdout: "1 2 1\n",
            visible: true,
            description: "Cantidad de encabezados por nivel",
          },
          {
            stdin: `print($$("h1, h2, h3").map(etiqueta).join(" "));
print(texto("h3"));`,
            expectedStdout: "h1 h2 h2 h3\nUso del cautín\n",
            visible: false,
            description: "Los niveles aparecen en orden, sin saltos",
          },
          {
            stdin: `print(cuenta("p"));
print(textos("h2").join(" | "));`,
            expectedStdout: "3\nAntes de entrar | Durante la práctica\n",
            visible: false,
            description: "Tres párrafos y los títulos de sección",
          },
        ],
      },
    },
  ],
});
