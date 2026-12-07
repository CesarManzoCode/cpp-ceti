import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "web1-noticia-semantica",
    title: "Noticia semántica",
    description: "Una noticia como article, con su propio header y footer.",
    prompt: `## Noticia de la gaceta

Dentro de \`<main>\` escribe **un** \`<article>\` cuyos hijos sean, en orden:

1. Un \`<header>\` con un \`<h2>\` → \`Abren laboratorio de redes\`.
2. **Dos** \`<p>\` con el cuerpo de la noticia (texto libre).
3. Un \`<footer>\` con un \`<p>\` → \`Publicado por Comunicación Social\`.

La página ya tiene su \`<h1>\`: no agregues otro.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Gaceta</title>
</head>
<body>
  <h1>Gaceta CETI</h1>
  <main>
    <!-- TODO: article -->
  </main>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Gaceta</title>
</head>
<body>
  <h1>Gaceta CETI</h1>
  <main>
    <article>
      <header>
        <h2>Abren laboratorio de redes</h2>
      </header>
      <p>El nuevo laboratorio cuenta con 30 equipos y switches administrables.</p>
      <p>Las prácticas de 5.º semestre empiezan la próxima semana.</p>
      <footer>
        <p>Publicado por Comunicación Social</p>
      </footer>
    </article>
  </main>
</body>
</html>`,
    hints: [
      "¿Puede un `article` tener su propio `header` y `footer`? Sí: son de la noticia, no de la página.",
      "El orden de hijos del artículo es: header, p, p, footer.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: `print(cuenta("main article"));
print(hijos("main article"));`,
        expectedStdout: "1\nheader p p footer\n",
        visible: true,
        description: "Estructura del artículo",
      },
      {
        stdin: `print(texto("article header h2"));
print(texto("article footer"));`,
        expectedStdout: "Abren laboratorio de redes\nPublicado por Comunicación Social\n",
        visible: false,
        description: "Título y pie de la noticia",
      },
      {
        stdin: `print(cuenta("h1"), cuenta("h2"));`,
        expectedStdout: "1 1\n",
        visible: false,
        description: "Un solo h1 en la página",
      },
    ],
  },
  {
    slug: "web1-portal-landmarks",
    title: "Portal con regiones",
    description: "Página completa con header, nav, main con secciones, aside y footer.",
    prompt: `## Portal del alumno

Escribe el \`<body>\`:

- Hijos de \`body\`, en orden: \`header\`, \`main\`, \`footer\`.
- \`header\`: un \`<h1>\` → \`Portal del alumno\` y un \`<nav aria-label="Principal">\` con 3 enlaces.
- \`main\`: **dos** \`<section>\` (cada una con un \`<h2>\`) y después un \`<aside>\` con un \`<h2>\` → \`Avisos\`.
- \`footer\`: un \`<p>\` → \`CETI Colomos · Guadalajara, Jalisco\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Portal del alumno</title>
</head>
<body>
  <!-- TODO -->
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Portal del alumno</title>
</head>
<body>
  <header>
    <h1>Portal del alumno</h1>
    <nav aria-label="Principal">
      <a href="#calificaciones">Calificaciones</a>
      <a href="#horario">Horario</a>
      <a href="#tramites">Trámites</a>
    </nav>
  </header>
  <main>
    <section id="calificaciones">
      <h2>Calificaciones</h2>
      <p>Consulta tus parciales.</p>
    </section>
    <section id="horario">
      <h2>Horario</h2>
      <p>Grupo 4A, turno matutino.</p>
    </section>
    <aside>
      <h2>Avisos</h2>
      <p>La reinscripción cierra el viernes.</p>
    </aside>
  </main>
  <footer>
    <p>CETI Colomos · Guadalajara, Jalisco</p>
  </footer>
</body>
</html>`,
    hints: [
      "¿Qué región va dentro del header para el menú?",
      "Las secciones y el aside son hijos de `main`, en ese orden.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: `print(hijos("body"));
print(hijos("main"));`,
        expectedStdout: "header main footer\nsection section aside\n",
        visible: true,
        description: "Regiones de la página",
      },
      {
        stdin: `print(texto("header h1"), "/", attr("header nav", "aria-label"), "/", cuenta("header nav a"));`,
        expectedStdout: "Portal del alumno / Principal / 3\n",
        visible: false,
        description: "Encabezado con menú nombrado",
      },
      {
        stdin: `print(cuenta("main section > h2"), texto("aside h2"));
print(texto("footer"));`,
        expectedStdout: "2 Avisos\nCETI Colomos · Guadalajara, Jalisco\n",
        visible: false,
        description: "Secciones con título, avisos y pie",
      },
    ],
  },
  {
    slug: "web1-auditoria-accesibilidad",
    title: "Auditoría de accesibilidad",
    description: "Corrige idioma, títulos, textos alternativos, etiquetas y botones.",
    prompt: `## Auditoría de accesibilidad

Esta página tiene 5 problemas. Corrígelos:

1. Falta \`lang="es"\` en \`<html>\`.
2. Hay **dos** \`<h1>\`: el segundo (\`Buscar un libro\`) debe ser \`<h2>\`.
3. La imagen \`logo.png\` no tiene \`alt\`: ponle \`alt="Biblioteca CETI"\`.
4. El campo \`#busqueda\` no tiene etiqueta: agrega \`<label for="busqueda">\`.
5. El \`<div onclick>\` debe ser un \`<button type="submit">\` con el texto \`Buscar\`.`,
    starterCode: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Biblioteca</title>
</head>
<body>
  <header>
    <img src="logo.png">
    <h1>Biblioteca</h1>
  </header>
  <main>
    <h1>Buscar un libro</h1>
    <form action="/buscar" method="get">
      <input type="text" id="busqueda" name="q">
      <div onclick="buscar()">Buscar</div>
    </form>
  </main>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Biblioteca</title>
</head>
<body>
  <header>
    <img src="logo.png" alt="Biblioteca CETI">
    <h1>Biblioteca</h1>
  </header>
  <main>
    <h2>Buscar un libro</h2>
    <form action="/buscar" method="get">
      <label for="busqueda">Título o autor</label>
      <input type="text" id="busqueda" name="q">
      <button type="submit">Buscar</button>
    </form>
  </main>
</body>
</html>`,
    hints: [
      "¿Cuál de los dos `h1` describe toda la página?",
      "El botón real debe enviar el formulario: `type=\"submit\"`.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: `print(attr("html", "lang"));
print(cuenta("h1"), texto("h2"));`,
        expectedStdout: "es\n1 Buscar un libro\n",
        visible: true,
        description: "Idioma y jerarquía de títulos",
      },
      {
        stdin: `print(attr('img[src="logo.png"]', "alt"));
print(cuenta('label[for="busqueda"]'));`,
        expectedStdout: "Biblioteca CETI\n1\n",
        visible: false,
        description: "Texto alternativo y etiqueta del campo",
      },
      {
        stdin: `print(cuenta("[onclick]"));
print(attr("form button", "type"), texto("form button"));
click("form button");
print(navegaciones().join(","));`,
        expectedStdout: "0\nsubmit Buscar\nsubmit:/buscar\n",
        visible: false,
        description: "Un botón real que envía la búsqueda",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
