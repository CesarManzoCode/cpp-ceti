import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "web1-grid-tablero",
    title: "Tablero de avisos",
    description: "Cuadrícula de columnas mixtas y un aviso que ocupa todo el ancho.",
    prompt: `## Tablero de avisos

Escribe el CSS:

| Selector | Propiedades |
| --- | --- |
| \`.tablero\` | \`display: grid\`, \`grid-template-columns: repeat(4, 1fr)\`, \`gap: 20px\` |
| \`.urgente\` | \`grid-column: span 4\` (ocupa toda la fila) |
| \`.doble\` | \`grid-column: span 2\` |`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Tablero</title>
  <style>
    .tablero article { background-color: #fef3c7; padding: 12px; }
    /* TODO */
  </style>
</head>
<body>
  <h1>Tablero de avisos</h1>
  <section class="tablero">
    <article class="urgente">Suspensión de clases el viernes</article>
    <article class="doble">Convocatoria de becas</article>
    <article>Torneo de ajedrez</article>
    <article>Feria de ciencias</article>
  </section>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Tablero</title>
  <style>
    .tablero article { background-color: #fef3c7; padding: 12px; }
    .tablero {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }
    .urgente {
      grid-column: span 4;
    }
    .doble {
      grid-column: span 2;
    }
  </style>
</head>
<body>
  <h1>Tablero de avisos</h1>
  <section class="tablero">
    <article class="urgente">Suspensión de clases el viernes</article>
    <article class="doble">Convocatoria de becas</article>
    <article>Torneo de ajedrez</article>
    <article>Feria de ciencias</article>
  </section>
</body>
</html>`,
    hints: [
      "¿Cuántas columnas tiene que abarcar un aviso para ocupar toda la fila de 4?",
      "`repeat(4, 1fr)` crea cuatro columnas iguales.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: `print(css(".tablero", "display"));
var c = css(".tablero", "grid-template-columns").split(" ").join("");
print(c === "repeat(4,1fr)" || c === "1fr1fr1fr1fr" ? "4 columnas iguales" : c);`,
        expectedStdout: "grid\n4 columnas iguales\n",
        visible: true,
        description: "Tablero de cuatro columnas",
      },
      {
        stdin: `print(css(".urgente", "grid-column").split(" ").join(""));
print(css(".doble", "grid-column").split(" ").join(""));`,
        expectedStdout: "span4\nspan2\n",
        visible: false,
        description: "Avisos que abarcan varias columnas",
      },
      {
        stdin: `print(css(".tablero", "gap"));`,
        expectedStdout: "20px\n",
        visible: false,
        description: "Separación entre avisos",
      },
    ],
  },
  {
    slug: "web1-grid-areas-blog",
    title: "Maqueta de blog con áreas",
    description: "grid-template-areas con una barra lateral a la derecha.",
    prompt: `## Blog de la academia

1. \`.pagina\`: \`display: grid\`, \`grid-template-columns: 1fr 250px\` y estas áreas:

\`\`\`
"cabecera cabecera"
"articulo lateral"
"pie pie"
\`\`\`

2. Asigna \`grid-area\`: \`header\` → \`cabecera\`, \`article\` → \`articulo\`, \`aside\` → \`lateral\`, \`footer\` → \`pie\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Blog</title>
  <style>
    header, article, aside, footer { padding: 12px; background-color: #e0f2fe; }
    /* TODO */
  </style>
</head>
<body>
  <div class="pagina">
    <header><h1>Blog de la academia</h1></header>
    <article><h2>¿Qué es un algoritmo?</h2><p>Una receta paso a paso.</p></article>
    <aside><h2>Entradas recientes</h2></aside>
    <footer>Academia de Programación</footer>
  </div>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Blog</title>
  <style>
    header, article, aside, footer { padding: 12px; background-color: #e0f2fe; }
    .pagina {
      display: grid;
      grid-template-columns: 1fr 250px;
      grid-template-areas:
        "cabecera cabecera"
        "articulo lateral"
        "pie pie";
    }
    header { grid-area: cabecera; }
    article { grid-area: articulo; }
    aside { grid-area: lateral; }
    footer { grid-area: pie; }
  </style>
</head>
<body>
  <div class="pagina">
    <header><h1>Blog de la academia</h1></header>
    <article><h2>¿Qué es un algoritmo?</h2><p>Una receta paso a paso.</p></article>
    <aside><h2>Entradas recientes</h2></aside>
    <footer>Academia de Programación</footer>
  </div>
</body>
</html>`,
    hints: [
      "¿Qué columna mide 250px: la de la izquierda o la de la derecha?",
      "La fila del medio es `\"articulo lateral\"`: el artículo a la izquierda y la barra a la derecha.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: `print(css(".pagina", "display"));
print(css("header", "grid-area"), css("footer", "grid-area"));`,
        expectedStdout: "grid\ncabecera pie\n",
        visible: true,
        description: "Cabecera y pie asignados",
      },
      {
        stdin: `print(css("article", "grid-area"), css("aside", "grid-area"));
print(css(".pagina", "grid-template-columns").split(" ").join(""));`,
        expectedStdout: "articulo lateral\n1fr250px\n",
        visible: false,
        description: "Artículo y barra lateral con su ancho",
      },
      {
        stdin: `var a = css(".pagina", "grid-template-areas").split('"').join("").split("'").join("").split(" ").join("");
print(a);`,
        expectedStdout: "cabeceracabeceraarticulolateralpiepie\n",
        visible: false,
        description: "El dibujo de áreas en el orden correcto",
      },
    ],
  },
  {
    slug: "web1-responsivo-tarjetas",
    title: "Tarjetas en 1, 2 y 4 columnas",
    description: "Mobile-first con dos puntos de quiebre.",
    prompt: `## Directorio de talleres responsivo

Mobile-first:

- **Base** (celular): \`.talleres\` con \`display: grid\`, \`grid-template-columns: 1fr\`, \`gap: 12px\`.
- **Desde 600px**: \`grid-template-columns: repeat(2, 1fr)\`.
- **Desde 1000px**: \`grid-template-columns: repeat(4, 1fr)\`.

Escribe las dos media queries con \`min-width\` y en ese orden (la de 600px antes que la de 1000px).`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Talleres</title>
  <style>
    .talleres article { background-color: #e0f2fe; padding: 16px; }
    /* TODO */
  </style>
</head>
<body>
  <h1>Talleres</h1>
  <section class="talleres">
    <article>Robótica</article>
    <article>Ajedrez</article>
    <article>Danza</article>
    <article>Fotografía</article>
  </section>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Talleres</title>
  <style>
    .talleres article { background-color: #e0f2fe; padding: 16px; }
    .talleres {
      display: grid;
      grid-template-columns: 1fr;
      gap: 12px;
    }
    @media (min-width: 600px) {
      .talleres { grid-template-columns: repeat(2, 1fr); }
    }
    @media (min-width: 1000px) {
      .talleres { grid-template-columns: repeat(4, 1fr); }
    }
  </style>
</head>
<body>
  <h1>Talleres</h1>
  <section class="talleres">
    <article>Robótica</article>
    <article>Ajedrez</article>
    <article>Danza</article>
    <article>Fotografía</article>
  </section>
</body>
</html>`,
    hints: [
      "¿Por qué la media query de 1000px tiene que ir después de la de 600px?",
      "En 1200px se cumplen las dos condiciones; gana la que aparece al final.",
    ],
    difficulty: "medium",
    xpReward: 30,
    testCases: [
      {
        stdin: `@ancho 375
print(css(".talleres", "display"), css(".talleres", "grid-template-columns"));`,
        expectedStdout: "grid 1fr\n",
        visible: true,
        description: "Celular: una columna",
      },
      {
        stdin: `@ancho 700
var c = css(".talleres", "grid-template-columns").split(" ").join("");
print(c === "repeat(2,1fr)" || c === "1fr1fr" ? "2 columnas" : c);`,
        expectedStdout: "2 columnas\n",
        visible: false,
        description: "Tableta: dos columnas",
      },
      {
        stdin: `@ancho 1200
var c = css(".talleres", "grid-template-columns").split(" ").join("");
print(c === "repeat(4,1fr)" || c === "1fr1fr1fr1fr" ? "4 columnas" : c);
print(css(".talleres", "gap"));`,
        expectedStdout: "4 columnas\n12px\n",
        visible: false,
        description: "Escritorio: cuatro columnas",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
