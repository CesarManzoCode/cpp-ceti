import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "viewport-unidades",
  title: "Meta viewport y unidades relativas",
  description:
    "Prepara la página para el celular con la meta viewport y usa %, rem y max-width en lugar de medidas rígidas.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Diseñar para pantallas de todos tamaños

**1. La meta viewport.** Sin ella, el celular finge tener 980px de ancho y encoge la página hasta volverla ilegible.

\`\`\`html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
\`\`\`

**2. Unidades relativas.**

| Unidad | Relativa a | Úsala para |
| --- | --- | --- |
| \`%\` | El ancho del padre | Anchos fluidos |
| \`rem\` | El tamaño de letra raíz (16px) | Textos y espacios |
| \`em\` | El tamaño de letra del propio elemento | Espacios que crecen con su texto |
| \`vw\` / \`vh\` | 1% del ancho / alto de la ventana | Portadas a pantalla completa |

**3. Contenedor fluido con tope:**

\`\`\`css
.contenedor { width: 90%; max-width: 960px; margin: 0 auto; }
\`\`\`

En el celular ocupa el 90%; en una pantalla grande se detiene en 960px y se centra.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Fluido</title>
  <style>
    .contenedor { width: 90%; max-width: 600px; margin: 0 auto; background-color: #e0f2fe; padding: 1rem; }
    h1 { font-size: 2rem; }
    .nota { font-size: 0.875rem; }
  </style>
</head>
<body>
  <div class="contenedor">
    <h1>Convocatoria de becas</h1>
    <p>Registro del 1 al 15 de septiembre.</p>
    <p class="nota">Consulta las bases en Servicios Escolares.</p>
  </div>
</body>
</html>`,
      explanation:
        "Cambia entre *Escritorio* y *Móvil* en la vista previa: el contenedor se ajusta en el celular y no pasa de 600px en escritorio.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "¿Qué pasa si olvidas la meta viewport?",
      options: [
        "La página no carga en celulares",
        "El celular la dibuja como si fuera de escritorio y la encoge",
        "Se desactiva el CSS",
        "Nada: es opcional y no cambia nada",
      ],
      correctIndex: 1,
      explanation: "Sin ella, el navegador móvil simula una pantalla ancha; tus media queries tampoco funcionarían como esperas.",
    },
    {
      type: "matching",
      prompt: "Con la raíz en 16px y un padre de 800px de ancho, relaciona cada medida con su valor en píxeles.",
      pairs: [
        { left: "50%", right: "400px" },
        { left: "1.5rem", right: "24px" },
        { left: "0.75rem", right: "12px" },
        { left: "2rem", right: "32px" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Completa la meta viewport y un contenedor fluido con tope de 960px.",
      template: `<meta name="{{0}}" content="width=device-width, initial-scale=1.0">
...
.contenedor {
  width: 90%;
  {{1}}: 960px;
  margin: 0 {{2}};
}`,
      blanks: [{ answer: "viewport" }, { answer: "max-width" }, { answer: "auto" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Contenedor fluido

1. Agrega en el \`<head>\` la meta viewport con \`content="width=device-width, initial-scale=1.0"\`.
2. \`.contenedor\`: \`width: 90%\`, \`max-width: 960px\`, \`margin: 0 auto\`.
3. \`h1\`: \`font-size: 2rem\`.
4. \`.nota\`: \`font-size: 0.875rem\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <!-- TODO: meta viewport -->
  <title>Becas</title>
  <style>
    /* TODO */
  </style>
</head>
<body>
  <div class="contenedor">
    <h1>Convocatoria de becas</h1>
    <p>Registro del 1 al 15 de septiembre.</p>
    <p class="nota">Consulta las bases en Servicios Escolares.</p>
  </div>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Becas</title>
  <style>
    .contenedor {
      width: 90%;
      max-width: 960px;
      margin: 0 auto;
    }
    h1 {
      font-size: 2rem;
    }
    .nota {
      font-size: 0.875rem;
    }
  </style>
</head>
<body>
  <div class="contenedor">
    <h1>Convocatoria de becas</h1>
    <p>Registro del 1 al 15 de septiembre.</p>
    <p class="nota">Consulta las bases en Servicios Escolares.</p>
  </div>
</body>
</html>`,
        hints: [
          "¿Qué atributo `name` lleva la meta que controla el ancho en celulares?",
          "`max-width` pone el tope; `width: 90%` lo hace fluido.",
          "2rem son 32px y 0.875rem son 14px con la raíz en 16px.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: `var v = attr('meta[name="viewport"]', "content").split(" ").join("");
print(v.indexOf("width=device-width") >= 0);`,
            expectedStdout: "true\n",
            visible: true,
            description: "La página tiene la meta viewport",
          },
          {
            stdin: `print(css(".contenedor", "width"), css(".contenedor", "max-width"));
print(css(".contenedor", "margin-left"));`,
            expectedStdout: "90% 960px\nauto\n",
            visible: false,
            description: "Contenedor fluido, con tope y centrado",
          },
          {
            stdin: `print(css("h1", "font-size"), css(".nota", "font-size"));`,
            expectedStdout: "32px 14px\n",
            visible: false,
            description: "Tamaños en rem",
          },
        ],
      },
    },
  ],
});
