import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "grid-basico",
  title: "CSS Grid: columnas, fr, repeat y gap",
  description:
    "Arma cuadrículas en dos dimensiones definiendo columnas con fr y repeat, y haz que un elemento abarque varias.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Flexbox es una fila; Grid es una tabla de diseño

\`\`\`css
.galeria {
  display: grid;
  grid-template-columns: repeat(3, 1fr);  /* 3 columnas iguales */
  gap: 16px;
}
.destacado { grid-column: span 2; }       /* ocupa 2 columnas */
\`\`\`

- \`fr\` = una **fracción** del espacio libre. \`1fr 2fr\` → la segunda mide el doble.
- \`repeat(3, 1fr)\` es lo mismo que \`1fr 1fr 1fr\`.
- Puedes mezclar: \`200px 1fr\` → una columna fija de 200 y otra que toma el resto.
- Las filas se crean solas conforme llegan elementos.
- \`gap\` separa filas y columnas.

¿Cuándo cuál? **Flexbox** para acomodar en una dirección (un menú, una fila de botones). **Grid** para filas y columnas a la vez (galerías, maquetas de página).`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Grid</title>
  <style>
    .galeria {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
    }
    .galeria div { background-color: #e0f2fe; padding: 24px; text-align: center; }
    .galeria .destacado { grid-column: span 2; background-color: #fef3c7; }
  </style>
</head>
<body>
  <div class="galeria">
    <div class="destacado">1 (ocupa 2)</div>
    <div>2</div>
    <div>3</div>
    <div>4</div>
    <div>5</div>
  </div>
</body>
</html>`,
      explanation:
        "Cinco elementos en tres columnas: el primero ocupa dos lugares, así que la primera fila es \"1, 1, 2\". El resto se acomoda solo.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "`grid-template-columns: 1fr 2fr 1fr` en un contenedor de 800px sin gap. ¿Cuánto mide la columna de en medio?",
      options: ["200px", "266px", "400px", "533px"],
      correctIndex: 2,
      explanation: "Son 1 + 2 + 1 = 4 fracciones; cada fracción mide 200px, y la de en medio tiene 2: 400px.",
    },
    {
      type: "fill_blank",
      prompt: "Crea una cuadrícula de 4 columnas iguales separadas 12px.",
      template: `.tablero {
  display: {{0}};
  grid-template-columns: {{1}}(4, 1{{2}});
  gap: 12px;
}`,
      blanks: [{ answer: "grid" }, { answer: "repeat" }, { answer: "fr" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Galería de proyectos en cuadrícula

Escribe el CSS:

| Selector | Propiedades |
| --- | --- |
| \`.galeria\` | \`display: grid\`, \`grid-template-columns: repeat(3, 1fr)\`, \`gap: 16px\` |
| \`.destacado\` | \`grid-column: span 2\` |`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Galería</title>
  <style>
    .galeria article { background-color: #e0f2fe; padding: 16px; }
    /* TODO */
  </style>
</head>
<body>
  <h1>Proyectos de 6.º semestre</h1>
  <section class="galeria">
    <article class="destacado"><h2>Brazo robótico</h2></article>
    <article><h2>Invernadero</h2></article>
    <article><h2>Semáforo</h2></article>
    <article><h2>Dron</h2></article>
    <article><h2>Estación meteorológica</h2></article>
  </section>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Galería</title>
  <style>
    .galeria article { background-color: #e0f2fe; padding: 16px; }
    .galeria {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
    }
    .destacado {
      grid-column: span 2;
    }
  </style>
</head>
<body>
  <h1>Proyectos de 6.º semestre</h1>
  <section class="galeria">
    <article class="destacado"><h2>Brazo robótico</h2></article>
    <article><h2>Invernadero</h2></article>
    <article><h2>Semáforo</h2></article>
    <article><h2>Dron</h2></article>
    <article><h2>Estación meteorológica</h2></article>
  </section>
</body>
</html>`,
        hints: [
          "¿Qué valor de `display` convierte un contenedor en cuadrícula?",
          "`repeat(3, 1fr)` crea tres columnas iguales.",
          "`span 2` hace que un elemento ocupe dos columnas.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: `print(css(".galeria", "display"));
var c = css(".galeria", "grid-template-columns").split(" ").join("");
print(c === "repeat(3,1fr)" || c === "1fr1fr1fr" ? "3 columnas iguales" : c);`,
            expectedStdout: "grid\n3 columnas iguales\n",
            visible: true,
            description: "Cuadrícula de tres columnas iguales",
          },
          {
            stdin: `print(css(".galeria", "gap"));`,
            expectedStdout: "16px\n",
            visible: false,
            description: "Separación entre celdas",
          },
          {
            stdin: `print(css(".destacado", "grid-column").split(" ").join(""));`,
            expectedStdout: "span2\n",
            visible: false,
            description: "El proyecto destacado ocupa dos columnas",
          },
        ],
      },
    },
  ],
});
