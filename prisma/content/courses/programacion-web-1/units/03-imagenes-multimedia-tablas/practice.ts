import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "web1-tarjeta-producto-imagen",
    title: "Producto con figura",
    description: "Una figura con imagen descrita, tamaño reservado y pie de foto.",
    prompt: `## Calculadora científica en oferta

Dentro de \`<article id="producto">\`:

1. Un \`<figure>\` con:
   - \`<img src="calculadora.jpg">\` con \`alt\` descriptivo (no vacío), \`width="240"\` y \`height="240"\`;
   - un \`<figcaption>\` con el texto exacto \`Calculadora científica de 240 funciones\`.
2. Después de la figura, un \`<p>\` con el texto exacto \`Precio: $389\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Producto</title>
</head>
<body>
  <article id="producto">
    <h2>Calculadora científica</h2>
    <!-- TODO -->
  </article>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Producto</title>
</head>
<body>
  <article id="producto">
    <h2>Calculadora científica</h2>
    <figure>
      <img src="calculadora.jpg" alt="Calculadora científica gris con pantalla de dos líneas" width="240" height="240">
      <figcaption>Calculadora científica de 240 funciones</figcaption>
    </figure>
    <p>Precio: $389</p>
  </article>
</body>
</html>`,
    hints: [
      "¿Qué etiqueta agrupa la imagen con su pie de foto?",
      "El orden de hijos del artículo queda: h2, figure, p.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: `print(hijos("#producto"));
print(hijos("#producto figure"));`,
        expectedStdout: "h2 figure p\nimg figcaption\n",
        visible: true,
        description: "Estructura del artículo",
      },
      {
        stdin: `var i = $("#producto img");
print(i ? (i.getAttribute("alt") || "").trim().length > 0 : false);
print(attr("#producto img", "width"), attr("#producto img", "height"));`,
        expectedStdout: "true\n240 240\n",
        visible: false,
        description: "Imagen descrita con tamaño reservado",
      },
      {
        stdin: `print(texto("#producto figcaption"));
print(texto("#producto > p"));`,
        expectedStdout: "Calculadora científica de 240 funciones\nPrecio: $389\n",
        visible: false,
        description: "Pie de foto y precio",
      },
    ],
  },
  {
    slug: "web1-tabla-calificaciones",
    title: "Tabla de calificaciones",
    description: "Tabla con caption, encabezados de fila y columna, y un pie con colspan.",
    prompt: `## Calificaciones del primer parcial

Construye una tabla con:

- \`<caption>\` → \`Primer parcial · Programación Web I\`
- \`<thead>\`: \`Alumno\`, \`Práctica\`, \`Examen\` (tres \`<th scope="col">\`).
- \`<tbody>\` con estas filas (el nombre en \`<th scope="row">\`):

| Alumno | Práctica | Examen |
| --- | --- | --- |
| Ana | 10 | 9 |
| Bruno | 8 | 7 |
| Carla | 9 | 10 |

- \`<tfoot>\` con una fila: \`<th scope="row">Promedio del grupo</th>\` y un \`<td colspan="2">\` con \`8.8\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Calificaciones</title>
</head>
<body>
  <table>
    <!-- TODO -->
  </table>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Calificaciones</title>
</head>
<body>
  <table>
    <caption>Primer parcial · Programación Web I</caption>
    <thead>
      <tr>
        <th scope="col">Alumno</th>
        <th scope="col">Práctica</th>
        <th scope="col">Examen</th>
      </tr>
    </thead>
    <tbody>
      <tr><th scope="row">Ana</th><td>10</td><td>9</td></tr>
      <tr><th scope="row">Bruno</th><td>8</td><td>7</td></tr>
      <tr><th scope="row">Carla</th><td>9</td><td>10</td></tr>
    </tbody>
    <tfoot>
      <tr><th scope="row">Promedio del grupo</th><td colspan="2">8.8</td></tr>
    </tfoot>
  </table>
</body>
</html>`,
    hints: [
      "¿En qué parte de la tabla va un renglón de totales o promedios?",
      "`<tfoot>` va después de `<tbody>`; su celda de dato lleva `colspan=\"2\"`.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: `print(texto("caption"));
print(textos("thead th").join(" | "));`,
        expectedStdout: "Primer parcial · Programación Web I\nAlumno | Práctica | Examen\n",
        visible: true,
        description: "Título y encabezados",
      },
      {
        stdin: `print(textos('tbody th[scope="row"]').join(" "));
print(textos("tbody td").join(" "));`,
        expectedStdout: "Ana Bruno Carla\n10 9 8 7 9 10\n",
        visible: false,
        description: "Datos del cuerpo en orden",
      },
      {
        stdin: `print(texto("tfoot th"));
print(attr("tfoot td", "colspan"), texto("tfoot td"));`,
        expectedStdout: "Promedio del grupo\n2 8.8\n",
        visible: false,
        description: "Pie de tabla con colspan",
      },
    ],
  },
  {
    slug: "web1-clase-grabada",
    title: "Clase grabada",
    description: "Video con dos formatos, audio y una imagen decorativa.",
    prompt: `## Clase grabada de Física

1. Un \`<video id="clase">\` con \`controls\` y dos \`<source>\` en este orden: \`clase-fisica.webm\` (\`type="video/webm"\`) y \`clase-fisica.mp4\` (\`type="video/mp4"\`).
2. Un \`<audio id="resumen">\` con \`controls\` y una fuente \`resumen.mp3\` (\`type="audio/mpeg"\`).
3. Una imagen decorativa \`<img src="linea.png">\` con \`alt\` **vacío** (\`alt=""\`) entre el video y el audio.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Clase grabada</title>
</head>
<body>
  <h1>Física II · Tiro parabólico</h1>
  <!-- TODO -->
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Clase grabada</title>
</head>
<body>
  <h1>Física II · Tiro parabólico</h1>
  <video id="clase" controls>
    <source src="clase-fisica.webm" type="video/webm">
    <source src="clase-fisica.mp4" type="video/mp4">
    Tu navegador no puede reproducir este video.
  </video>
  <img src="linea.png" alt="">
  <audio id="resumen" controls>
    <source src="resumen.mp3" type="audio/mpeg">
  </audio>
</body>
</html>`,
    hints: [
      "¿Cómo le dices a un lector de pantalla que ignore una imagen decorativa?",
      "Un `alt=\"\"` vacío no es lo mismo que no poner `alt`.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: `print(existe("#clase[controls]"), existe("#resumen[controls]"));`,
        expectedStdout: "true true\n",
        visible: true,
        description: "Video y audio con controles",
      },
      {
        stdin: `print($$("#clase > source").map(function (s) { return s.getAttribute("src"); }).join(" "));
print(attr("#resumen > source", "type"));`,
        expectedStdout: "clase-fisica.webm clase-fisica.mp4\naudio/mpeg\n",
        visible: false,
        description: "Fuentes en el orden pedido",
      },
      {
        stdin: `print(existe('img[src="linea.png"][alt]'));
print(attr('img[src="linea.png"]', "alt") === "");`,
        expectedStdout: "true\ntrue\n",
        visible: false,
        description: "La imagen decorativa tiene alt vacío",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
