import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "listas",
  title: "Listas ordenadas, desordenadas y anidadas",
  description:
    "Usa ul cuando el orden no importa, ol cuando sí, y anida una lista dentro de un elemento.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# ¿Importa el orden?

- \`<ul>\` (*unordered list*): viñetas. Una lista de materiales.
- \`<ol>\` (*ordered list*): números. Los pasos de una práctica.
- Cada elemento es un \`<li>\`, **siempre** hijo directo de \`ul\` u \`ol\`.

Para anidar, la lista nueva va **dentro de un \`<li>\`**:

\`\`\`html
<ol>
  <li>Prepara el equipo
    <ul>
      <li>Cautín</li>
      <li>Estaño</li>
    </ul>
  </li>
  <li>Suelda</li>
</ol>
\`\`\``,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Listas</title>
</head>
<body>
  <h2>Útiles para Dibujo Técnico</h2>
  <ul>
    <li>Escuadras</li>
    <li>Compás</li>
    <li>Lápiz 2H</li>
  </ul>
  <h2>Cómo sacar la credencial</h2>
  <ol>
    <li>Llena el formato en línea</li>
    <li>Paga en ventanilla</li>
    <li>Toma la foto en Servicios Escolares</li>
  </ol>
</body>
</html>`,
      explanation:
        "Los útiles no tienen orden (viñetas); los trámites sí (números). El navegador numera solo: tú no escribes 1, 2, 3.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "¿Cuál es la forma correcta de anidar una sublista?",
      options: [
        "`<ul><li>Uno</li><ul><li>a</li></ul></ul>`",
        "`<ul><li>Uno<ul><li>a</li></ul></li></ul>`",
        "`<ul><ul><li>a</li></ul></ul>`",
        "`<li><ul>Uno</ul></li>`",
      ],
      correctIndex: 1,
      explanation:
        "Los hijos de un `ul` sólo pueden ser `li`; la sublista va dentro del `li` al que pertenece.",
    },
    {
      type: "fill_blank",
      prompt: "Completa una lista **numerada** de dos pasos.",
      template: `<{{0}}>
  <{{1}}>Calienta el cautín</li>
  <li>Limpia la punta</li>
</{{2}}>`,
      blanks: [{ answer: "ol" }, { answer: "li" }, { answer: "ol" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Práctica de soldadura

Completa la página con dos listas:

- Un \`<ul id="materiales">\` con **3** \`<li>\`: \`Cautín\`, \`Soldadura de estaño\`, \`Pasta para soldar\`.
- Un \`<ol id="pasos">\` con **4** \`<li>\` en este orden exacto:
  \`Calienta el cautín\`, \`Limpia la punta\`, \`Aplica la soldadura\`, \`Deja enfriar\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Soldadura</title>
</head>
<body>
  <h1>Práctica de soldadura</h1>
  <h2>Materiales</h2>
  <!-- TODO: lista de materiales -->
  <h2>Pasos</h2>
  <!-- TODO: lista numerada de pasos -->
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Soldadura</title>
</head>
<body>
  <h1>Práctica de soldadura</h1>
  <h2>Materiales</h2>
  <ul id="materiales">
    <li>Cautín</li>
    <li>Soldadura de estaño</li>
    <li>Pasta para soldar</li>
  </ul>
  <h2>Pasos</h2>
  <ol id="pasos">
    <li>Calienta el cautín</li>
    <li>Limpia la punta</li>
    <li>Aplica la soldadura</li>
    <li>Deja enfriar</li>
  </ol>
</body>
</html>`,
        hints: [
          "¿En cuál de las dos listas importa el orden?",
          "Los materiales van en `<ul>`; los pasos, en `<ol>`.",
          "No olvides los `id`: `materiales` y `pasos`.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          {
            stdin: `print(cuenta("#materiales > li"), cuenta("#pasos > li"));`,
            expectedStdout: "3 4\n",
            visible: true,
            description: "Número de elementos en cada lista",
          },
          {
            stdin: `print(etiqueta("#materiales"), etiqueta("#pasos"));`,
            expectedStdout: "ul ol\n",
            visible: false,
            description: "Cada lista es del tipo correcto",
          },
          {
            stdin: `print(textos("#pasos > li").join(" | "));`,
            expectedStdout:
              "Calienta el cautín | Limpia la punta | Aplica la soldadura | Deja enfriar\n",
            visible: false,
            description: "Los pasos en el orden pedido",
          },
        ],
      },
    },
  ],
});
