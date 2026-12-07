import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "tablas",
  title: "Tablas de datos",
  description:
    "Construye tablas con caption, thead, tbody, th y celdas que ocupan varias columnas.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Tablas para datos, no para acomodar

\`\`\`html
<table>
  <caption>Calificaciones del primer parcial</caption>
  <thead>
    <tr><th scope="col">Alumno</th><th scope="col">Calificación</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Ana</th><td>9</td></tr>
    <tr><th scope="row">Luis</th><td>8</td></tr>
  </tbody>
</table>
\`\`\`

- \`<caption>\`: el título de la tabla (primer hijo de \`table\`).
- \`<thead>\` / \`<tbody>\`: encabezado y cuerpo.
- \`<tr>\`: una fila. \`<th>\`: celda de encabezado. \`<td>\`: celda de dato.
- \`scope="col"\` o \`scope="row"\`: le dice al lector de pantalla si el \`th\` titula una columna o una fila.
- \`colspan="2"\`: la celda ocupa dos columnas (\`rowspan\` hace lo mismo hacia abajo).`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Tabla</title>
</head>
<body>
  <table border="1">
    <caption>Préstamo de equipo</caption>
    <thead>
      <tr><th scope="col">Equipo</th><th scope="col">Lunes</th><th scope="col">Martes</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Osciloscopio</th><td>4A</td><td>4B</td></tr>
      <tr><th scope="row">Multímetro</th><td colspan="2">Mantenimiento toda la semana</td></tr>
    </tbody>
  </table>
</body>
</html>`,
      explanation:
        "La segunda fila sólo tiene dos celdas, pero la de `colspan=\"2\"` cubre lunes y martes. (`border=\"1\"` es sólo para verla en la vista previa; los bordes se ponen con CSS).",
      runnable: true,
    },
    {
      type: "quiz",
      question: "Una tabla tiene 4 columnas. Una fila tiene `<th>` y luego `<td colspan=\"3\">`. ¿Cuántas columnas ocupa esa fila?",
      options: ["2", "3", "4", "5"],
      correctIndex: 2,
      explanation: "1 del `th` + 3 del `td` con `colspan=\"3\"` = 4 columnas.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada etiqueta con su papel.",
      pairs: [
        { left: "<caption>", right: "Título de la tabla" },
        { left: "<tr>", right: "Una fila" },
        { left: "<th>", right: "Celda de encabezado" },
        { left: "<td>", right: "Celda de dato" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Completa una fila cuyo encabezado titula la fila y cuya celda ocupa dos columnas.",
      template: `<tr>
  <th {{0}}="row">8:00</th>
  <td {{1}}="2">Receso</{{2}}>
</tr>`,
      blanks: [{ answer: "scope" }, { answer: "colspan" }, { answer: "td" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Horario del grupo 4A

Construye la tabla:

- \`<caption>\` → \`Horario del grupo 4A\`
- \`<thead>\` con una fila de 3 \`<th scope="col">\`: \`Hora\`, \`Lunes\`, \`Martes\`.
- \`<tbody>\` con **3** filas. La primera celda de cada fila es un \`<th scope="row">\` con la hora:
  1. \`7:00\` → \`Programación Web I\` y \`Bases de datos\`
  2. \`8:00\` → una sola celda \`Receso\` que ocupa las 2 columnas (\`colspan="2"\`)
  3. \`8:30\` → \`Inglés\` y \`Matemáticas\``,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Horario</title>
</head>
<body>
  <table>
    <!-- TODO: caption, thead y tbody -->
  </table>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Horario</title>
</head>
<body>
  <table>
    <caption>Horario del grupo 4A</caption>
    <thead>
      <tr>
        <th scope="col">Hora</th>
        <th scope="col">Lunes</th>
        <th scope="col">Martes</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">7:00</th>
        <td>Programación Web I</td>
        <td>Bases de datos</td>
      </tr>
      <tr>
        <th scope="row">8:00</th>
        <td colspan="2">Receso</td>
      </tr>
      <tr>
        <th scope="row">8:30</th>
        <td>Inglés</td>
        <td>Matemáticas</td>
      </tr>
    </tbody>
  </table>
</body>
</html>`,
        hints: [
          "¿Qué etiqueta va primero dentro de `<table>` para darle título?",
          "Cada fila es un `<tr>`; la hora es `<th scope=\"row\">` y las materias son `<td>`.",
          "La fila del receso tiene sólo dos celdas: el `th` y `<td colspan=\"2\">Receso</td>`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: `print(texto("caption"));
print(textos("thead th").join(" | "));`,
            expectedStdout: "Horario del grupo 4A\nHora | Lunes | Martes\n",
            visible: true,
            description: "Título y encabezados de columna",
          },
          {
            stdin: `print(cuenta("tbody tr"));
print(cuenta('tbody th[scope="row"]'));
print(textos("tbody th").join(" "));`,
            expectedStdout: "3\n3\n7:00 8:00 8:30\n",
            visible: false,
            description: "Tres filas, cada una encabezada por su hora",
          },
          {
            stdin: `print(attr("td[colspan]", "colspan"));
print(texto("td[colspan]"));
print(cuenta("tbody td"));`,
            expectedStdout: "2\nReceso\n5\n",
            visible: false,
            description: "El receso ocupa dos columnas",
          },
        ],
      },
    },
  ],
});
