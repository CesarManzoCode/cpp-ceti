import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "web1-menu-cafeteria",
    title: "Menú de la cafetería",
    description: "Encabezados por categoría y una lista para cada una.",
    prompt: `## Menú de la cafetería

Escribe el menú:

- Un \`<h1>\` → \`Cafetería del plantel\`.
- Un \`<h2>\` → \`Desayunos\` seguido de un \`<ul>\` con **3** \`<li>\`: \`Chilaquiles\`, \`Molletes\`, \`Fruta con granola\`.
- Un \`<h2>\` → \`Bebidas\` seguido de un \`<ul>\` con **2** \`<li>\`: \`Café de olla\`, \`Agua de horchata\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Cafetería</title>
</head>
<body>
  <!-- TODO -->
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Cafetería</title>
</head>
<body>
  <h1>Cafetería del plantel</h1>
  <h2>Desayunos</h2>
  <ul>
    <li>Chilaquiles</li>
    <li>Molletes</li>
    <li>Fruta con granola</li>
  </ul>
  <h2>Bebidas</h2>
  <ul>
    <li>Café de olla</li>
    <li>Agua de horchata</li>
  </ul>
</body>
</html>`,
    hints: [
      "¿Cuántas listas necesitas y de qué tipo, si el orden de los platillos no importa?",
      "Cada `<h2>` va seguido de su propio `<ul>`.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: `print(texto("h1"));
print(textos("h2").join(" | "));`,
        expectedStdout: "Cafetería del plantel\nDesayunos | Bebidas\n",
        visible: true,
        description: "Encabezados del menú",
      },
      {
        stdin: `print(cuenta("ul"));
print($$("ul").map(function (u) { return u.children.length; }).join(" "));`,
        expectedStdout: "2\n3 2\n",
        visible: false,
        description: "Dos listas con 3 y 2 elementos",
      },
      {
        stdin: `print(textos("li").join(" | "));`,
        expectedStdout:
          "Chilaquiles | Molletes | Fruta con granola | Café de olla | Agua de horchata\n",
        visible: false,
        description: "Los platillos y bebidas en orden",
      },
    ],
  },
  {
    slug: "web1-receta-anidada",
    title: "Receta con sublistas",
    description: "Una lista numerada con una lista de viñetas anidada dentro de un paso.",
    prompt: `## Agua de jamaica

Crea un \`<ol id="receta">\` con **3** pasos (hijos directos \`<li>\`):

1. \`Hierve la flor de jamaica\`
2. \`Cuela y endulza\` — este \`<li>\` contiene además un \`<ul>\` con **2** \`<li>\`: \`Azúcar\` y \`Hielo\`.
3. \`Sirve frío\`

La sublista va **dentro** del segundo \`<li>\`, después de su texto.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Receta</title>
</head>
<body>
  <h1>Agua de jamaica</h1>
  <!-- TODO: ol#receta con una sublista en el paso 2 -->
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Receta</title>
</head>
<body>
  <h1>Agua de jamaica</h1>
  <ol id="receta">
    <li>Hierve la flor de jamaica</li>
    <li>Cuela y endulza
      <ul>
        <li>Azúcar</li>
        <li>Hielo</li>
      </ul>
    </li>
    <li>Sirve frío</li>
  </ol>
</body>
</html>`,
    hints: [
      "¿De quién es hija la sublista: del `ol` o del segundo `li`?",
      "Abre el `<ul>` antes de cerrar el `</li>` del paso 2.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: `print(cuenta("#receta > li"));`,
        expectedStdout: "3\n",
        visible: true,
        description: "Tres pasos principales",
      },
      {
        stdin: `print(hijos("#receta > li:nth-child(2)"));
print(textos("#receta > li:nth-child(2) li").join(" | "));`,
        expectedStdout: "ul\nAzúcar | Hielo\n",
        visible: false,
        description: "La sublista vive dentro del segundo paso",
      },
      {
        stdin: `print(hijos("#receta"));
print(texto("#receta > li:last-child"));`,
        expectedStdout: "li li li\nSirve frío\n",
        visible: false,
        description: "El ol sólo tiene li como hijos",
      },
    ],
  },
  {
    slug: "web1-indice-enlaces",
    title: "Índice con enlaces",
    description: "Un índice que salta a tres secciones y un enlace externo seguro.",
    prompt: `## Índice de la guía del alumno

1. Un \`<nav>\` con **3** enlaces internos, en orden: \`#inscripcion\`, \`#becas\` y \`#servicio-social\`.
2. Tres \`<section>\` con esos mismos \`id\`, cada una con su \`<h2>\`.
3. Dentro de \`#becas\`, un enlace a \`https://www.becasbenitojuarez.gob.mx\` que abra en otra pestaña (\`target="_blank"\` y \`rel="noopener"\`).`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Guía del alumno</title>
</head>
<body>
  <h1>Guía del alumno</h1>
  <!-- TODO: nav y secciones -->
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Guía del alumno</title>
</head>
<body>
  <h1>Guía del alumno</h1>
  <nav>
    <a href="#inscripcion">Inscripción</a>
    <a href="#becas">Becas</a>
    <a href="#servicio-social">Servicio social</a>
  </nav>
  <section id="inscripcion">
    <h2>Inscripción</h2>
    <p>Se hace en línea cada semestre.</p>
  </section>
  <section id="becas">
    <h2>Becas</h2>
    <p>Consulta la <a href="https://www.becasbenitojuarez.gob.mx" target="_blank" rel="noopener">convocatoria de becas</a>.</p>
  </section>
  <section id="servicio-social">
    <h2>Servicio social</h2>
    <p>Se libera a partir de 5.º semestre.</p>
  </section>
</body>
</html>`,
    hints: [
      "¿Qué debe coincidir entre el `href` de cada enlace y su sección?",
      "`href=\"#becas\"` salta a `<section id=\"becas\">`.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: `print($$("nav a").map(function (a) { return a.getAttribute("href"); }).join(" "));`,
        expectedStdout: "#inscripcion #becas #servicio-social\n",
        visible: true,
        description: "Los enlaces del índice en orden",
      },
      {
        stdin: `print(cuenta("section"));
print($$("section").map(function (s) { return s.id; }).join(" "));
print(cuenta("section > h2"));`,
        expectedStdout: "3\ninscripcion becas servicio-social\n3\n",
        visible: false,
        description: "Cada enlace tiene su sección destino",
      },
      {
        stdin: `var a = '#becas a[href="https://www.becasbenitojuarez.gob.mx"]';
print(attr(a, "target"));
print(attr(a, "rel").split(" ").indexOf("noopener") >= 0);`,
        expectedStdout: "_blank\ntrue\n",
        visible: false,
        description: "El enlace externo abre en otra pestaña de forma segura",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
