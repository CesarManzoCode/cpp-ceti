import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "grid-areas",
  title: "Maquetar una página con grid-template-areas",
  description:
    "Dibuja la maqueta de la página con nombres de áreas y asigna cada región a su lugar.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Dibuja la página con palabras

\`\`\`css
.pagina {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-areas:
    "encabezado encabezado"
    "menu       contenido"
    "pie        pie";
  gap: 12px;
}
header { grid-area: encabezado; }
aside  { grid-area: menu; }
main   { grid-area: contenido; }
footer { grid-area: pie; }
\`\`\`

- Cada cadena entre comillas es una **fila**; cada palabra, una **celda**.
- Repetir un nombre (\`encabezado encabezado\`) hace que el área abarque esas celdas.
- Cada fila debe tener el mismo número de celdas que columnas.
- \`grid-area\` en el hijo dice en qué área vive.

Para reacomodar la página sólo cambias el "dibujo", no el HTML.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Áreas</title>
  <style>
    .pagina {
      display: grid;
      grid-template-columns: 200px 1fr;
      grid-template-areas:
        "encabezado encabezado"
        "menu contenido"
        "pie pie";
      gap: 12px;
    }
    header { grid-area: encabezado; background-color: #1e40af; color: #ffffff; }
    aside { grid-area: menu; background-color: #fef3c7; }
    main { grid-area: contenido; background-color: #e0f2fe; }
    footer { grid-area: pie; background-color: #0f172a; color: #ffffff; }
    header, aside, main, footer { padding: 12px; }
  </style>
</head>
<body>
  <div class="pagina">
    <header>Portal escolar</header>
    <aside>Menú</aside>
    <main>Contenido</main>
    <footer>Pie</footer>
  </div>
</body>
</html>`,
      explanation:
        "Cambia `\"menu contenido\"` por `\"contenido menu\"` en el editor: el menú se pasa a la derecha sin tocar el HTML.",
      runnable: true,
    },
    {
      type: "quiz",
      question:
        "Con `grid-template-columns: 1fr 1fr 1fr`, ¿cuál fila de `grid-template-areas` es válida?",
      options: ["\"a b\"", "\"a a b\"", "\"a b c d\"", "\"a\""],
      correctIndex: 1,
      explanation: "Cada fila necesita tantas celdas como columnas: tres.",
    },
    {
      type: "fill_blank",
      prompt: "Asigna cada región a su área de la maqueta.",
      template: `header { {{0}}: encabezado; }
main   { grid-area: {{1}}; }
footer { grid-area: {{2}}; }`,
      blanks: [{ answer: "grid-area" }, { answer: "contenido" }, { answer: "pie" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Maqueta del portal escolar

Escribe el CSS:

1. \`.pagina\`: \`display: grid\`, \`grid-template-columns: 200px 1fr\`, \`gap: 12px\` y estas áreas:

\`\`\`
"encabezado encabezado"
"menu contenido"
"pie pie"
\`\`\`

2. Asigna \`grid-area\`: \`header\` → \`encabezado\`, \`aside\` → \`menu\`, \`main\` → \`contenido\`, \`footer\` → \`pie\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Portal escolar</title>
  <style>
    header, aside, main, footer { padding: 12px; background-color: #e0f2fe; }
    /* TODO */
  </style>
</head>
<body>
  <div class="pagina">
    <header><h1>Portal escolar</h1></header>
    <aside>
      <nav aria-label="Secciones">
        <a href="#calificaciones">Calificaciones</a>
        <a href="#horario">Horario</a>
      </nav>
    </aside>
    <main><h2>Bienvenido</h2><p>Revisa tus avisos.</p></main>
    <footer>CETI Colomos</footer>
  </div>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Portal escolar</title>
  <style>
    header, aside, main, footer { padding: 12px; background-color: #e0f2fe; }
    .pagina {
      display: grid;
      grid-template-columns: 200px 1fr;
      grid-template-areas:
        "encabezado encabezado"
        "menu contenido"
        "pie pie";
      gap: 12px;
    }
    header { grid-area: encabezado; }
    aside { grid-area: menu; }
    main { grid-area: contenido; }
    footer { grid-area: pie; }
  </style>
</head>
<body>
  <div class="pagina">
    <header><h1>Portal escolar</h1></header>
    <aside>
      <nav aria-label="Secciones">
        <a href="#calificaciones">Calificaciones</a>
        <a href="#horario">Horario</a>
      </nav>
    </aside>
    <main><h2>Bienvenido</h2><p>Revisa tus avisos.</p></main>
    <footer>CETI Colomos</footer>
  </div>
</body>
</html>`,
        hints: [
          "¿Cuántas columnas tiene la maqueta y cuántas palabras debe llevar cada fila de áreas?",
          "Cada fila de `grid-template-areas` va entre comillas dobles.",
          "En los hijos, el nombre del área va sin comillas: `grid-area: menu;`.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: `print(css(".pagina", "display"));
print(css("header", "grid-area"), css("footer", "grid-area"));`,
            expectedStdout: "grid\nencabezado pie\n",
            visible: true,
            description: "Cuadrícula con encabezado y pie asignados",
          },
          {
            stdin: `print(css("aside", "grid-area"), css("main", "grid-area"));`,
            expectedStdout: "menu contenido\n",
            visible: false,
            description: "Menú y contenido en su lugar",
          },
          {
            stdin: `print(css(".pagina", "grid-template-columns").split(" ").join("") === "200px1fr");
var a = css(".pagina", "grid-template-areas");
print(a.indexOf("encabezado") >= 0 && a.indexOf("menu") >= 0 && a.indexOf("contenido") >= 0 && a.indexOf("pie") >= 0);
print(css(".pagina", "gap"));`,
            expectedStdout: "true\ntrue\n12px\n",
            visible: false,
            description: "Columnas, áreas y separación de la maqueta",
          },
        ],
      },
    },
  ],
});
