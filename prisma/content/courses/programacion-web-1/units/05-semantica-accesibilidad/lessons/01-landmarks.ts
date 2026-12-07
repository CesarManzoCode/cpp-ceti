import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "etiquetas-semanticas",
  title: "header, nav, main, section, article, aside, footer",
  description:
    "Reemplaza divs genéricos por etiquetas que dicen qué es cada región de la página.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Regiones con nombre

\`<div>\` no significa nada: es una caja. Las etiquetas semánticas dicen **qué** es cada parte, y los lectores de pantalla las usan para saltar directo a ellas.

| Etiqueta | Qué es |
| --- | --- |
| \`<header>\` | Encabezado: logo, título, a veces el menú |
| \`<nav>\` | Navegación principal |
| \`<main>\` | El contenido central (**uno** por página) |
| \`<section>\` | Una sección temática con su título |
| \`<article>\` | Algo que se entiende solo: una noticia, una tarjeta de producto |
| \`<aside>\` | Contenido lateral relacionado: avisos, enlaces extra |
| \`<footer>\` | Pie: contacto, derechos, créditos |

\`\`\`html
<body>
  <header>…<nav>…</nav></header>
  <main>
    <article>…</article>
    <aside>…</aside>
  </main>
  <footer>…</footer>
</body>
\`\`\``,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Gaceta CETI</title>
</head>
<body>
  <header>
    <h1>Gaceta CETI</h1>
    <nav>
      <a href="#noticias">Noticias</a>
      <a href="#eventos">Eventos</a>
    </nav>
  </header>
  <main>
    <section id="noticias">
      <h2>Noticias</h2>
      <article>
        <h3>Ganamos el concurso de robótica</h3>
        <p>El equipo de 6.º semestre obtuvo el primer lugar estatal.</p>
      </article>
    </section>
    <aside>
      <h2>Aviso</h2>
      <p>La biblioteca cierra a las 18:00.</p>
    </aside>
  </main>
  <footer>
    <p>Centro de Enseñanza Técnica Industrial</p>
  </footer>
</body>
</html>`,
      explanation:
        "Se ve igual que con `div`, pero ahora el código y el lector de pantalla saben qué es cada parte.",
      runnable: true,
    },
    {
      type: "matching",
      prompt: "Elige la etiqueta para cada parte de la página de una tienda escolar.",
      pairs: [
        { left: "Logo y nombre de la tienda", right: "header" },
        { left: "Menú: Inicio, Productos, Contacto", right: "nav" },
        { left: "Tarjeta de un producto", right: "article" },
        { left: "Recuadro lateral de ofertas", right: "aside" },
        { left: "Dirección y teléfono al final", right: "footer" },
      ],
    },
    {
      type: "quiz",
      question: "¿Cuántos `<main>` debe tener una página?",
      options: ["Ninguno, es opcional", "Exactamente uno", "Uno por sección", "Los que quieras"],
      correctIndex: 1,
      explanation:
        "`main` marca EL contenido principal; un lector de pantalla tiene un atajo para saltar directo a él.",
    },
    {
      type: "fill_blank",
      prompt: "Completa las regiones: encabezado, contenido principal y pie.",
      template: `<{{0}}>
  <h1>Club de robótica</h1>
</header>
<{{1}}>
  <p>Inscripciones abiertas.</p>
</main>
<{{2}}>
  <p>Edificio C, laboratorio 3</p>
</footer>`,
      blanks: [{ answer: "header" }, { answer: "main" }, { answer: "footer" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## De divs a semántica

La página del club usa puros \`<div>\`. Cámbialos para que:

- Los hijos de \`<body>\` sean, en orden: \`header\`, \`main\` y \`footer\`.
- El \`header\` contenga el \`<h1>\` y un \`<nav>\` con los **3** enlaces.
- Los hijos de \`main\` sean, en orden: un \`article\` (la noticia) y un \`aside\` (el aviso).
- No quede **ningún** \`<div>\`.

Conserva los textos.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Club de Robótica</title>
</head>
<body>
  <div class="encabezado">
    <h1>Club de Robótica</h1>
    <div class="menu">
      <a href="#inicio">Inicio</a>
      <a href="#proyectos">Proyectos</a>
      <a href="#contacto">Contacto</a>
    </div>
  </div>
  <div class="contenido">
    <div class="noticia">
      <h2>Nuevo brazo robótico</h2>
      <p>Este semestre armamos un brazo de cuatro ejes.</p>
    </div>
    <div class="lateral">
      <h2>Aviso</h2>
      <p>Las reuniones son los viernes.</p>
    </div>
  </div>
  <div class="pie">
    <p>Club de Robótica CETI Colomos</p>
  </div>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Club de Robótica</title>
</head>
<body>
  <header>
    <h1>Club de Robótica</h1>
    <nav>
      <a href="#inicio">Inicio</a>
      <a href="#proyectos">Proyectos</a>
      <a href="#contacto">Contacto</a>
    </nav>
  </header>
  <main>
    <article>
      <h2>Nuevo brazo robótico</h2>
      <p>Este semestre armamos un brazo de cuatro ejes.</p>
    </article>
    <aside>
      <h2>Aviso</h2>
      <p>Las reuniones son los viernes.</p>
    </aside>
  </main>
  <footer>
    <p>Club de Robótica CETI Colomos</p>
  </footer>
</body>
</html>`,
        hints: [
          "¿Qué es cada `div` según su clase: encabezado, menú, contenido, noticia, lateral, pie?",
          "`menu` → `nav`, `contenido` → `main`, `noticia` → `article`, `lateral` → `aside`.",
          "Cambia también las etiquetas de cierre: `</div>` → `</header>`, etc.",
        ],
        difficulty: "medium",
        xpReward: 25,
        testCases: [
          {
            stdin: `print(hijos("body"));`,
            expectedStdout: "header main footer\n",
            visible: true,
            description: "Las tres regiones principales",
          },
          {
            stdin: `print(existe("header > h1"), existe("header nav"), cuenta("header nav a"));
print(hijos("main"));`,
            expectedStdout: "true true 3\narticle aside\n",
            visible: false,
            description: "Menú dentro del encabezado y contenido con article y aside",
          },
          {
            stdin: `print(cuenta("div"));
print(texto("footer"));`,
            expectedStdout: "0\nClub de Robótica CETI Colomos\n",
            visible: false,
            description: "Ya no hay divs y el pie conserva su texto",
          },
        ],
      },
    },
  ],
});
