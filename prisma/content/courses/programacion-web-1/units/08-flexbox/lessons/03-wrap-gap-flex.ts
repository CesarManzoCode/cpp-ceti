import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "wrap-gap-flex",
  title: "flex-wrap, gap y flex: 1",
  description:
    "Deja que los elementos bajen de renglón, sepáralos con gap y haz que crezcan para llenar el espacio.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Que quepan y se repartan

En el **contenedor**:

- \`flex-wrap: wrap\`: si no caben en un renglón, bajan al siguiente (por defecto \`nowrap\`: se aprietan).
- \`gap: 16px\`: espacio **entre** elementos, sin márgenes ni espacio extra en las orillas.

En cada **elemento**:

- \`flex: 1\`: crece para ocupar el espacio libre. Si varios tienen \`flex: 1\`, se lo reparten en partes iguales.
- \`flex: 1 1 200px\`: \`flex-grow\` (crece), \`flex-shrink\` (se encoge) y \`flex-basis\` (tamaño base: 200px).

\`\`\`css
.tarjetas { display: flex; flex-wrap: wrap; gap: 16px; }
.tarjeta  { flex: 1 1 200px; }  /* mínimo cómodo de 200px y crece */
\`\`\`

Con \`wrap\` + \`flex-basis\`, en pantalla ancha caben varias por renglón y en el celular se apilan, **sin media queries**.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Wrap</title>
  <style>
    .buscador { display: flex; gap: 8px; margin-bottom: 16px; }
    .buscador input { flex: 1; padding: 8px; }
    .tarjetas { display: flex; flex-wrap: wrap; gap: 16px; }
    .tarjeta { flex: 1 1 200px; background-color: #e0f2fe; padding: 16px; }
  </style>
</head>
<body>
  <form class="buscador">
    <input type="search" aria-label="Buscar taller" placeholder="Buscar taller">
    <button type="submit">Buscar</button>
  </form>
  <div class="tarjetas">
    <article class="tarjeta">Robótica</article>
    <article class="tarjeta">Ajedrez</article>
    <article class="tarjeta">Danza</article>
    <article class="tarjeta">Fotografía</article>
  </div>
</body>
</html>`,
      explanation:
        "El campo de búsqueda crece y el botón conserva su tamaño. Cambia a vista *Móvil* en la vista previa: las tarjetas se acomodan solas.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "Tres hijos: el primero con `flex: 2` y los otros dos con `flex: 1`. ¿Cómo se reparten el espacio libre?",
      options: ["Igual entre los tres", "El primero recibe la mitad; los otros, un cuarto cada uno", "El primero recibe todo", "El primero recibe el doble que todos juntos"],
      correctIndex: 1,
      explanation: "Son 2 + 1 + 1 = 4 partes: el primero toma 2/4 y cada uno de los otros 1/4.",
    },
    {
      type: "fill_blank",
      prompt: "Permite que las tarjetas bajen de renglón y sepáralas 16px.",
      template: `.tarjetas {
  display: flex;
  {{0}}: wrap;
  {{1}}: 16px;
}`,
      blanks: [{ answer: "flex-wrap" }, { answer: "gap" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tarjetas que se acomodan

Escribe el CSS:

| Selector | Propiedades |
| --- | --- |
| \`.tarjetas\` | \`display: flex\`, \`flex-wrap: wrap\`, \`gap: 16px\` |
| \`.tarjeta\` | \`flex: 1 1 200px\` |
| \`.buscador\` | \`display: flex\` |
| \`.buscador input\` | \`flex: 1\` |

Usa \`px\` en el \`gap\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Talleres</title>
  <style>
    .tarjeta { background-color: #e0f2fe; padding: 16px; }
    /* TODO */
  </style>
</head>
<body>
  <h1>Talleres extracurriculares</h1>
  <form class="buscador">
    <input type="search" aria-label="Buscar taller" placeholder="Buscar taller">
    <button type="submit">Buscar</button>
  </form>
  <div class="tarjetas">
    <article class="tarjeta"><h2>Robótica</h2></article>
    <article class="tarjeta"><h2>Ajedrez</h2></article>
    <article class="tarjeta"><h2>Danza</h2></article>
  </div>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Talleres</title>
  <style>
    .tarjeta { background-color: #e0f2fe; padding: 16px; }
    .tarjetas {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }
    .tarjeta {
      flex: 1 1 200px;
    }
    .buscador {
      display: flex;
    }
    .buscador input {
      flex: 1;
    }
  </style>
</head>
<body>
  <h1>Talleres extracurriculares</h1>
  <form class="buscador">
    <input type="search" aria-label="Buscar taller" placeholder="Buscar taller">
    <button type="submit">Buscar</button>
  </form>
  <div class="tarjetas">
    <article class="tarjeta"><h2>Robótica</h2></article>
    <article class="tarjeta"><h2>Ajedrez</h2></article>
    <article class="tarjeta"><h2>Danza</h2></article>
  </div>
</body>
</html>`,
        hints: [
          "¿Cuáles propiedades van en el contenedor y cuáles en los elementos?",
          "`flex: 1 1 200px` = crece 1, se encoge 1, base 200px.",
          "El campo crece con `flex: 1`; el botón se queda de su tamaño.",
        ],
        difficulty: "medium",
        xpReward: 25,
        testCases: [
          {
            stdin: `print(css(".tarjetas", "flex-wrap"), css(".tarjetas", "gap"));`,
            expectedStdout: "wrap 16px\n",
            visible: true,
            description: "Las tarjetas bajan de renglón y tienen separación",
          },
          {
            stdin: `print(css(".tarjeta", "flex-grow"), css(".tarjeta", "flex-basis"));
print(css(".tarjetas", "display"));`,
            expectedStdout: "1 200px\nflex\n",
            visible: false,
            description: "Cada tarjeta crece desde 200px",
          },
          {
            stdin: `print(css(".buscador", "display"));
print(css(".buscador input", "flex-grow"));`,
            expectedStdout: "flex\n1\n",
            visible: false,
            description: "El campo de búsqueda llena el espacio",
          },
        ],
      },
    },
  ],
});
