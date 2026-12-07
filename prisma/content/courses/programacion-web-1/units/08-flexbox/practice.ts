import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "web1-flex-pie-pagina",
    title: "Pie de página en columnas",
    description: "Un footer flex con espacio repartido y columnas internas.",
    prompt: `## Pie de página del sitio

Escribe el CSS:

| Selector | Propiedades |
| --- | --- |
| \`footer\` | \`display: flex\`, \`justify-content: space-around\`, \`align-items: flex-start\` |
| \`.columna\` | \`display: flex\`, \`flex-direction: column\`, \`gap: 8px\` |`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Pie</title>
  <style>
    footer { background-color: #0f172a; color: #ffffff; padding: 24px; }
    footer a { color: #e0f2fe; }
    /* TODO */
  </style>
</head>
<body>
  <footer>
    <section class="columna">
      <h2>Plantel</h2>
      <a href="#colomos">Colomos</a>
      <a href="#tonala">Tonalá</a>
    </section>
    <section class="columna">
      <h2>Alumnos</h2>
      <a href="#becas">Becas</a>
      <a href="#servicio">Servicio social</a>
    </section>
    <section class="columna">
      <h2>Contacto</h2>
      <a href="mailto:informes@ceti.mx">informes@ceti.mx</a>
    </section>
  </footer>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Pie</title>
  <style>
    footer { background-color: #0f172a; color: #ffffff; padding: 24px; }
    footer a { color: #e0f2fe; }
    footer {
      display: flex;
      justify-content: space-around;
      align-items: flex-start;
    }
    .columna {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
  </style>
</head>
<body>
  <footer>
    <section class="columna">
      <h2>Plantel</h2>
      <a href="#colomos">Colomos</a>
      <a href="#tonala">Tonalá</a>
    </section>
    <section class="columna">
      <h2>Alumnos</h2>
      <a href="#becas">Becas</a>
      <a href="#servicio">Servicio social</a>
    </section>
    <section class="columna">
      <h2>Contacto</h2>
      <a href="mailto:informes@ceti.mx">informes@ceti.mx</a>
    </section>
  </footer>
</body>
</html>`,
    hints: [
      "¿Qué valor de `justify-content` deja espacio alrededor de cada columna?",
      "Las columnas también son contenedores flex, pero en dirección vertical.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: `print(css("footer", "display"), css("footer", "justify-content"));`,
        expectedStdout: "flex space-around\n",
        visible: true,
        description: "Footer flex con espacio alrededor",
      },
      {
        stdin: `print(css("footer", "align-items"));`,
        expectedStdout: "flex-start\n",
        visible: false,
        description: "Columnas alineadas arriba",
      },
      {
        stdin: `print(css(".columna", "display"), css(".columna", "flex-direction"), css(".columna", "gap"));`,
        expectedStdout: "flex column 8px\n",
        visible: false,
        description: "Cada columna apila sus enlaces",
      },
    ],
  },
  {
    slug: "web1-flex-galeria",
    title: "Galería flexible",
    description: "Elementos que bajan de renglón, crecen y uno que ocupa el doble.",
    prompt: `## Galería de la expo

Escribe el CSS:

| Selector | Propiedades |
| --- | --- |
| \`.galeria\` | \`display: flex\`, \`flex-wrap: wrap\`, \`gap: 12px\`, \`justify-content: center\` |
| \`.foto\` | \`flex: 1 1 150px\` |
| \`.foto.destacada\` | \`flex-grow: 2\` |`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Galería</title>
  <style>
    .foto { background-color: #e0f2fe; padding: 24px; }
    /* TODO */
  </style>
</head>
<body>
  <h1>Expo de proyectos</h1>
  <div class="galeria">
    <figure class="foto destacada"><figcaption>Brazo robótico</figcaption></figure>
    <figure class="foto"><figcaption>Invernadero automático</figcaption></figure>
    <figure class="foto"><figcaption>Semáforo inteligente</figcaption></figure>
    <figure class="foto"><figcaption>Dron de reparto</figcaption></figure>
  </div>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Galería</title>
  <style>
    .foto { background-color: #e0f2fe; padding: 24px; }
    .galeria {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      justify-content: center;
    }
    .foto {
      flex: 1 1 150px;
    }
    .foto.destacada {
      flex-grow: 2;
    }
  </style>
</head>
<body>
  <h1>Expo de proyectos</h1>
  <div class="galeria">
    <figure class="foto destacada"><figcaption>Brazo robótico</figcaption></figure>
    <figure class="foto"><figcaption>Invernadero automático</figcaption></figure>
    <figure class="foto"><figcaption>Semáforo inteligente</figcaption></figure>
    <figure class="foto"><figcaption>Dron de reparto</figcaption></figure>
  </div>
</body>
</html>`,
    hints: [
      "¿Por qué `.foto.destacada` le gana a `.foto` aunque las dos sean clases?",
      "`flex-grow: 2` hace que esa foto reciba el doble de espacio libre que las demás.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: `print(css(".galeria", "flex-wrap"), css(".galeria", "gap"), css(".galeria", "justify-content"));`,
        expectedStdout: "wrap 12px center\n",
        visible: true,
        description: "El contenedor reparte y envuelve",
      },
      {
        stdin: `print(css(".foto:not(.destacada)", "flex-grow"), css(".foto:not(.destacada)", "flex-basis"));`,
        expectedStdout: "1 150px\n",
        visible: false,
        description: "Las fotos crecen desde 150px",
      },
      {
        stdin: `print(css(".destacada", "flex-grow"), css(".destacada", "flex-basis"));
print(css(".galeria", "display"));`,
        expectedStdout: "2 150px\nflex\n",
        visible: false,
        description: "La destacada crece el doble",
      },
    ],
  },
  {
    slug: "web1-flex-modal-centrado",
    title: "Ventana centrada",
    description: "Centrar una caja en la pantalla con un fondo fijo y flexbox.",
    prompt: `## Confirmación de inscripción

Escribe el CSS:

| Selector | Propiedades |
| --- | --- |
| \`.fondo\` | \`position: fixed\`, \`top: 0\`, \`left: 0\`, \`width: 100%\`, \`height: 100%\`, \`display: flex\`, \`justify-content: center\`, \`align-items: center\` |
| \`.ventana\` | \`width: 320px\`, \`padding: 24px\`, \`background-color: #ffffff\` |
| \`.botones\` | \`display: flex\`, \`justify-content: flex-end\`, \`gap: 8px\` |`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Confirmación</title>
  <style>
    .fondo { background-color: rgba(15, 23, 42, 0.6); }
    /* TODO */
  </style>
</head>
<body>
  <div class="fondo">
    <section class="ventana" aria-label="Confirmar inscripción">
      <h2>¿Confirmas tu inscripción?</h2>
      <p>Taller de robótica, sábados de 9:00 a 12:00.</p>
      <div class="botones">
        <button type="button">Cancelar</button>
        <button type="button">Confirmar</button>
      </div>
    </section>
  </div>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Confirmación</title>
  <style>
    .fondo { background-color: rgba(15, 23, 42, 0.6); }
    .fondo {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .ventana {
      width: 320px;
      padding: 24px;
      background-color: #ffffff;
    }
    .botones {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
    }
  </style>
</head>
<body>
  <div class="fondo">
    <section class="ventana" aria-label="Confirmar inscripción">
      <h2>¿Confirmas tu inscripción?</h2>
      <p>Taller de robótica, sábados de 9:00 a 12:00.</p>
      <div class="botones">
        <button type="button">Cancelar</button>
        <button type="button">Confirmar</button>
      </div>
    </section>
  </div>
</body>
</html>`,
    hints: [
      "¿Qué dos propiedades de flexbox centran en ambos ejes?",
      "`flex-end` manda los botones a la orilla derecha.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: `print(css(".fondo", "display"), css(".fondo", "justify-content"), css(".fondo", "align-items"));`,
        expectedStdout: "flex center center\n",
        visible: true,
        description: "El fondo centra la ventana",
      },
      {
        stdin: `print(css(".fondo", "position"), css(".fondo", "width"), css(".fondo", "height"));
print(css(".ventana", "width"), css(".ventana", "padding-top"));`,
        expectedStdout: "fixed 100% 100%\n320px 24px\n",
        visible: false,
        description: "Fondo a pantalla completa y ventana con tamaño",
      },
      {
        stdin: `print(css(".botones", "display"), css(".botones", "justify-content"), css(".botones", "gap"));`,
        expectedStdout: "flex flex-end 8px\n",
        visible: false,
        description: "Botones a la derecha",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
