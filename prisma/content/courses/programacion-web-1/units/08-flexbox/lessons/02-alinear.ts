import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "alinear-flex",
  title: "justify-content y align-items",
  description:
    "Reparte el espacio sobre el eje principal y alinea sobre el eje cruzado; centra cualquier cosa.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Dos ejes, dos propiedades

- \`justify-content\` → eje **principal** (horizontal en \`row\`):
  \`flex-start\` · \`center\` · \`flex-end\` · \`space-between\` (extremos pegados a las orillas) · \`space-around\` · \`space-evenly\`
- \`align-items\` → eje **cruzado** (vertical en \`row\`):
  \`stretch\` (por defecto) · \`flex-start\` · \`center\` · \`flex-end\`

Encabezado clásico: logo a la izquierda, menú a la derecha, ambos centrados verticalmente.

\`\`\`css
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
\`\`\`

Centrar algo en una caja (por fin):

\`\`\`css
.portada { display: flex; justify-content: center; align-items: center; height: 200px; }
\`\`\``,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Alinear</title>
  <style>
    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: #0f172a;
      color: #ffffff;
      padding: 8px 16px;
    }
    .portada {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 200px;
      background-color: #e0f2fe;
    }
  </style>
</head>
<body>
  <header>
    <strong>CETI</strong>
    <nav>Inicio · Talleres · Contacto</nav>
  </header>
  <section class="portada">
    <h1>Centrado en los dos ejes</h1>
  </section>
</body>
</html>`,
      explanation:
        "En el editor cambia `space-between` por `center` o `space-evenly` y observa cómo se reparte el espacio.",
      runnable: true,
    },
    {
      type: "quiz",
      question:
        "Un contenedor con `flex-direction: column`. ¿Qué propiedad centra a los hijos **horizontalmente**?",
      options: ["justify-content", "align-items", "text-align", "flex-wrap"],
      correctIndex: 1,
      explanation:
        "En `column` el eje principal es vertical; el horizontal es el cruzado, y ése lo controla `align-items`.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada valor de `justify-content` con cómo reparte tres botones en una fila ancha.",
      pairs: [
        { left: "flex-start", right: "Todos juntos a la izquierda" },
        { left: "center", right: "Todos juntos en medio" },
        { left: "space-between", right: "Uno en cada orilla y uno en medio" },
        { left: "space-evenly", right: "El mismo espacio en todos los huecos, orillas incluidas" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Centra el contenido de `.portada` en ambos ejes.",
      template: `.portada {
  display: flex;
  {{0}}: center;
  {{1}}: center;
}`,
      blanks: [{ answer: "justify-content" }, { answer: "align-items" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Encabezado con logo y menú

Escribe el CSS:

| Selector | Propiedades |
| --- | --- |
| \`header\` | \`display: flex\`, \`justify-content: space-between\`, \`align-items: center\` |
| \`.portada\` | \`display: flex\`, \`justify-content: center\`, \`align-items: center\`, \`height: 200px\` |`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Club de ajedrez</title>
  <style>
    header { background-color: #0f172a; color: #ffffff; padding: 8px 16px; }
    header a { color: #ffffff; margin-left: 12px; }
    .portada { background-color: #e0f2fe; }
    /* TODO */
  </style>
</head>
<body>
  <header>
    <strong>♞ Club de ajedrez</strong>
    <nav>
      <a href="#torneos">Torneos</a>
      <a href="#ranking">Ranking</a>
    </nav>
  </header>
  <section class="portada">
    <h1>Torneo relámpago este viernes</h1>
  </section>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Club de ajedrez</title>
  <style>
    header { background-color: #0f172a; color: #ffffff; padding: 8px 16px; }
    header a { color: #ffffff; margin-left: 12px; }
    .portada { background-color: #e0f2fe; }
    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .portada {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 200px;
    }
  </style>
</head>
<body>
  <header>
    <strong>♞ Club de ajedrez</strong>
    <nav>
      <a href="#torneos">Torneos</a>
      <a href="#ranking">Ranking</a>
    </nav>
  </header>
  <section class="portada">
    <h1>Torneo relámpago este viernes</h1>
  </section>
</body>
</html>`,
        hints: [
          "¿Qué valor de `justify-content` manda el logo a una orilla y el menú a la otra?",
          "`align-items: center` los alinea a la mitad de la altura del encabezado.",
          "Para centrar en ambos ejes necesitas las dos propiedades en `center`, más una altura.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: `print(css("header", "display"), css("header", "justify-content"));`,
            expectedStdout: "flex space-between\n",
            visible: true,
            description: "Logo y menú en orillas opuestas",
          },
          {
            stdin: `print(css("header", "align-items"));`,
            expectedStdout: "center\n",
            visible: false,
            description: "Alineados verticalmente al centro",
          },
          {
            stdin: `print(css(".portada", "display"), css(".portada", "justify-content"), css(".portada", "align-items"));
print(css(".portada", "height"));`,
            expectedStdout: "flex center center\n200px\n",
            visible: false,
            description: "La portada centra su título",
          },
        ],
      },
    },
  ],
});
