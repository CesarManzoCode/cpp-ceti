import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "media-queries-mobile-first",
  title: "Media queries y mobile-first",
  description:
    "Escribe primero el diseño del celular y agrega cambios para pantallas anchas con @media (min-width).",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Una página, varios diseños

Una **media query** aplica reglas sólo si se cumple una condición sobre la pantalla:

\`\`\`css
/* 1. Base: celular (sin media query) */
.productos {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

/* 2. Tabletas y más: a partir de 768px */
@media (min-width: 768px) {
  .productos { grid-template-columns: repeat(3, 1fr); }
}
\`\`\`

**Mobile-first**: lo de afuera es el diseño del celular (el más simple) y con \`min-width\` **agregas** cambios conforme hay más espacio. Ventajas: el celular no descarga reglas que no usa, y piensas primero en lo esencial.

\`min-width: 768px\` se cumple cuando la ventana mide **768px o más**. Las reglas de adentro ganan porque aparecen **después** con la misma especificidad.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Responsivo</title>
  <style>
    nav ul { display: flex; flex-direction: column; gap: 8px; padding-left: 0; list-style: none; }
    .productos { display: grid; grid-template-columns: 1fr; gap: 16px; }
    .productos article { background-color: #e0f2fe; padding: 16px; }
    @media (min-width: 768px) {
      nav ul { flex-direction: row; }
      .productos { grid-template-columns: repeat(3, 1fr); }
    }
  </style>
</head>
<body>
  <nav aria-label="Principal">
    <ul><li><a href="#batas">Batas</a></li><li><a href="#kits">Kits</a></li><li><a href="#libros">Libros</a></li></ul>
  </nav>
  <section class="productos">
    <article>Bata</article>
    <article>Kit de electrónica</article>
    <article>Libro de cálculo</article>
  </section>
</body>
</html>`,
      explanation:
        "Alterna *Escritorio* y *Móvil* en la vista previa: en el celular, menú y productos en columna; en escritorio, en fila.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "Con `@media (min-width: 768px) { … }`, ¿en qué ancho de ventana se aplican esas reglas?",
      options: ["Sólo en 768px exactos", "De 768px en adelante", "Hasta 768px", "Sólo en celulares"],
      correctIndex: 1,
      explanation: "`min-width` es \"como mínimo\": 768px o más.",
    },
    {
      type: "quiz",
      question: "En mobile-first, ¿qué va FUERA de las media queries?",
      options: [
        "El diseño de escritorio",
        "El diseño del celular, que es la base",
        "Nada: todo va dentro de alguna media query",
        "Sólo los colores",
      ],
      correctIndex: 1,
      explanation: "La base es el celular; las media queries con `min-width` agregan cambios para pantallas más anchas.",
    },
    {
      type: "fill_blank",
      prompt: "A partir de 768px, pasa la cuadrícula a 3 columnas.",
      template: `{{0}} ({{1}}: 768px) {
  .productos {
    grid-template-columns: repeat(3, 1fr);
  }
}`,
      blanks: [{ answer: "@media" }, { answer: "min-width" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Catálogo responsivo (mobile-first)

**Base (celular)**, fuera de cualquier media query:

- \`.productos\`: \`display: grid\`, \`grid-template-columns: 1fr\`, \`gap: 16px\`
- \`nav ul\`: \`display: flex\`, \`flex-direction: column\`

**A partir de 768px** (\`@media (min-width: 768px)\`):

- \`.productos\`: \`grid-template-columns: repeat(3, 1fr)\`
- \`nav ul\`: \`flex-direction: row\``,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Catálogo</title>
  <style>
    nav ul { list-style: none; padding-left: 0; gap: 8px; }
    .productos article { background-color: #e0f2fe; padding: 16px; }
    /* TODO: base del celular */

    /* TODO: @media (min-width: 768px) */
  </style>
</head>
<body>
  <nav aria-label="Principal">
    <ul>
      <li><a href="#batas">Batas</a></li>
      <li><a href="#kits">Kits</a></li>
      <li><a href="#libros">Libros</a></li>
    </ul>
  </nav>
  <section class="productos">
    <article><h2>Bata</h2><p>$320</p></article>
    <article><h2>Kit de electrónica</h2><p>$450</p></article>
    <article><h2>Libro de cálculo</h2><p>$280</p></article>
  </section>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Catálogo</title>
  <style>
    nav ul { list-style: none; padding-left: 0; gap: 8px; }
    .productos article { background-color: #e0f2fe; padding: 16px; }
    .productos {
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
    }
    nav ul {
      display: flex;
      flex-direction: column;
    }

    @media (min-width: 768px) {
      .productos {
        grid-template-columns: repeat(3, 1fr);
      }
      nav ul {
        flex-direction: row;
      }
    }
  </style>
</head>
<body>
  <nav aria-label="Principal">
    <ul>
      <li><a href="#batas">Batas</a></li>
      <li><a href="#kits">Kits</a></li>
      <li><a href="#libros">Libros</a></li>
    </ul>
  </nav>
  <section class="productos">
    <article><h2>Bata</h2><p>$320</p></article>
    <article><h2>Kit de electrónica</h2><p>$450</p></article>
    <article><h2>Libro de cálculo</h2><p>$280</p></article>
  </section>
</body>
</html>`,
        hints: [
          "¿Qué diseño va fuera de la media query en mobile-first?",
          "La media query va **después** de las reglas base para ganarles con la misma especificidad.",
          "Dentro de `@media (min-width: 768px) { ... }` sólo cambias lo que es distinto en pantalla ancha.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: `var c = css(".productos", "grid-template-columns").split(" ").join("");
print(c === "repeat(3,1fr)" || c === "1fr1fr1fr" ? "3 columnas" : c);
print(css("nav ul", "flex-direction"));`,
            expectedStdout: "3 columnas\nrow\n",
            visible: true,
            description: "En escritorio (1024px): tres columnas y menú en fila",
          },
          {
            stdin: `@ancho 375
print(css(".productos", "display"), css(".productos", "grid-template-columns"));
print(css("nav ul", "display"), css("nav ul", "flex-direction"));`,
            expectedStdout: "grid 1fr\nflex column\n",
            visible: false,
            description: "En celular (375px): una columna y menú apilado",
          },
          {
            stdin: `@ancho 768
var c = css(".productos", "grid-template-columns").split(" ").join("");
print(c === "repeat(3,1fr)" || c === "1fr1fr1fr" ? "3 columnas" : c);
print(css(".productos", "gap"));`,
            expectedStdout: "3 columnas\n16px\n",
            visible: false,
            description: "Justo en 768px ya aplica el diseño ancho",
          },
          {
            stdin: `@ancho 767
print(css(".productos", "grid-template-columns"));
print(css("nav ul", "flex-direction"));`,
            expectedStdout: "1fr\ncolumn\n",
            visible: false,
            description: "En 767px todavía es el diseño de celular",
          },
        ],
      },
    },
  ],
});
