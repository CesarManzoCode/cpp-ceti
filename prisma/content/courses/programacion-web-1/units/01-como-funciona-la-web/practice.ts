import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "web1-ficha-materia",
    title: "Ficha de la materia",
    description: "Una página mínima con título de pestaña, encabezado y dos párrafos.",
    prompt: `## Ficha de la materia

Crea la ficha de Programación Web I:

- Título de la pestaña: \`Ficha de materia\`.
- Un único \`<h1>\` con el texto exacto \`Programación Web I\`.
- Debajo, **dos** \`<p>\` con estos textos exactos y en este orden:
  - \`Semestre: 4\`
  - \`Turno: matutino\``,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Documento</title>
</head>
<body>
  <!-- TODO -->
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Ficha de materia</title>
</head>
<body>
  <h1>Programación Web I</h1>
  <p>Semestre: 4</p>
  <p>Turno: matutino</p>
</body>
</html>`,
    hints: [
      "¿Qué cambia el texto de la pestaña: el `<h1>` o el `<title>`?",
      "Cada dato va en su propio `<p>`.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: `print(cuenta("h1"), texto("h1"));`,
        expectedStdout: "1 Programación Web I\n",
        visible: true,
        description: "Un h1 con el nombre de la materia",
      },
      {
        stdin: `print(cuenta("body p"));
print(textos("body p").join(" | "));`,
        expectedStdout: "2\nSemestre: 4 | Turno: matutino\n",
        visible: false,
        description: "Dos párrafos en orden",
      },
      {
        stdin: `print(texto("title"));`,
        expectedStdout: "Ficha de materia\n",
        visible: false,
        description: "Título de la pestaña",
      },
    ],
  },
  {
    slug: "web1-aviso-mantenimiento",
    title: "Aviso de mantenimiento",
    description: "Escribe un documento HTML5 completo desde cero.",
    prompt: `## Aviso de mantenimiento

El servidor de la plataforma escolar va a entrar a mantenimiento. Escribe **desde cero** el documento completo:

1. \`<!DOCTYPE html>\` y \`<html lang="es">\`.
2. En el \`<head>\`: \`<meta charset="UTF-8">\`, el \`<meta name="viewport" ...>\` y el título \`Aviso de mantenimiento\`.
3. En el \`<body>\`: un \`<h1>\` con \`Plataforma en mantenimiento\` y un \`<p>\` con \`Regresamos el lunes a las 7:00.\``,
    starterCode: `<!-- Escribe aquí el documento completo -->
`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Aviso de mantenimiento</title>
</head>
<body>
  <h1>Plataforma en mantenimiento</h1>
  <p>Regresamos el lunes a las 7:00.</p>
</body>
</html>`,
    hints: [
      "¿Cuáles son las dos grandes secciones dentro de `<html>`?",
      "El orden es: DOCTYPE, `html`, `head` (meta, meta, title) y `body` (h1, p).",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: `print(attr("html", "lang"));
print(texto("title"));`,
        expectedStdout: "es\nAviso de mantenimiento\n",
        visible: true,
        description: "Idioma y título",
      },
      {
        stdin: `print(existe("head > meta[charset]"), existe("head > meta[name=viewport]"));`,
        expectedStdout: "true true\n",
        visible: false,
        description: "Metadatos en el head",
      },
      {
        stdin: `print(texto("body > h1"));
print(texto("body > p"));`,
        expectedStdout: "Plataforma en mantenimiento\nRegresamos el lunes a las 7:00.\n",
        visible: false,
        description: "Contenido visible en el body",
      },
    ],
  },
  {
    slug: "web1-arbol-semana",
    title: "Árbol de la semana",
    description: "Anida secciones, encabezados y listas en el orden correcto.",
    prompt: `## Árbol de la semana

Construye este árbol dentro de \`<body>\`:

- Un \`<main>\` con **dos** hijos \`<section>\`: el primero con \`id="lunes"\` y el segundo con \`id="martes"\`.
- Cada \`<section>\` tiene como hijos, en orden, un \`<h2>\` y un \`<ul>\` con **dos** \`<li>\`.
- Los \`<h2>\` dicen exactamente \`Lunes\` y \`Martes\`.

El texto de los \`<li>\` es libre.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Semana</title>
</head>
<body>
  <main>
    <!-- TODO: dos secciones -->
  </main>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Semana</title>
</head>
<body>
  <main>
    <section id="lunes">
      <h2>Lunes</h2>
      <ul>
        <li>Programación Web I</li>
        <li>Inglés</li>
      </ul>
    </section>
    <section id="martes">
      <h2>Martes</h2>
      <ul>
        <li>Bases de datos</li>
        <li>Matemáticas</li>
      </ul>
    </section>
  </main>
</body>
</html>`,
    hints: [
      "¿Cuántos hijos directos debe tener `<main>`?",
      "Dentro de cada `<section>`: primero `<h2>`, después `<ul>` con sus `<li>`.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: `print(hijos("main"));
print(attr("main > section:first-child", "id"));`,
        expectedStdout: "section section\nlunes\n",
        visible: true,
        description: "Dos secciones dentro de main",
      },
      {
        stdin: `print(hijos("#lunes"), "/", hijos("#martes"));
print(cuenta("#lunes li"), cuenta("#martes li"));`,
        expectedStdout: "h2 ul / h2 ul\n2 2\n",
        visible: false,
        description: "Cada sección tiene h2 y una lista de dos elementos",
      },
      {
        stdin: `print(textos("main h2").join(" | "));`,
        expectedStdout: "Lunes | Martes\n",
        visible: false,
        description: "Los títulos de cada día",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
