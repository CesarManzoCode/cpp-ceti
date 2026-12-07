import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "contenedor-flex",
  title: "Contenedor flex y dirección",
  description:
    "Convierte un contenedor en flex para acomodar a sus hijos en fila o en columna.",
  estimatedMinutes: 13,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Flexbox: el padre manda

\`display: flex\` se pone en el **contenedor**; sus **hijos directos** se vuelven *elementos flex* y se acomodan sobre un eje.

\`\`\`css
.acciones {
  display: flex;
  flex-direction: row;      /* fila: izquierda → derecha (por defecto) */
}
.lateral {
  display: flex;
  flex-direction: column;   /* columna: arriba → abajo */
}
\`\`\`

- El **eje principal** sigue \`flex-direction\`: horizontal con \`row\`, vertical con \`column\`.
- El **eje cruzado** es el perpendicular.
- Sólo los hijos **directos** se acomodan; los nietos siguen su flujo normal.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Flex</title>
  <style>
    .fila { display: flex; flex-direction: row; }
    .columna { display: flex; flex-direction: column; }
    .fila div, .columna div { background-color: #e0f2fe; border: 1px solid #1e40af; padding: 8px; margin: 4px; }
  </style>
</head>
<body>
  <h2>row</h2>
  <div class="fila"><div>Uno</div><div>Dos</div><div>Tres</div></div>
  <h2>column</h2>
  <div class="columna"><div>Uno</div><div>Dos</div><div>Tres</div></div>
</body>
</html>`,
      explanation:
        "Los mismos tres `div` (que normalmente se apilan porque son bloques) quedan en fila con `row`. Prueba `row-reverse` en el editor.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "Pones `display: flex` en un `<ul>`. ¿Qué elementos se acomodan en fila?",
      options: [
        "El `<ul>` y su padre",
        "Los `<li>` (hijos directos del `ul`)",
        "Todos los elementos de la página",
        "Los `<a>` dentro de los `<li>`",
      ],
      correctIndex: 1,
      explanation: "Flexbox afecta sólo a los hijos directos del contenedor.",
    },
    {
      type: "fill_blank",
      prompt: "Haz que la barra lateral apile sus botones de arriba hacia abajo con flexbox.",
      template: `.lateral {
  display: {{0}};
  {{1}}: {{2}};
}`,
      blanks: [{ answer: "flex" }, { answer: "flex-direction" }, { answer: "column" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Fila de botones y barra lateral

Escribe el CSS:

1. \`.acciones\`: \`display: flex\` y \`flex-direction: row\` (escríbelo aunque sea el valor por defecto).
2. \`.lateral\`: \`display: flex\` y \`flex-direction: column\`.

No modifiques el HTML.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Panel</title>
  <style>
    button { padding: 8px 12px; margin: 4px; }
    /* TODO: .acciones y .lateral */
  </style>
</head>
<body>
  <aside class="lateral">
    <a href="#perfil">Perfil</a>
    <a href="#calificaciones">Calificaciones</a>
    <a href="#salir">Salir</a>
  </aside>
  <div class="acciones">
    <button type="button">Guardar</button>
    <button type="button">Imprimir</button>
    <button type="button">Cancelar</button>
  </div>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Panel</title>
  <style>
    button { padding: 8px 12px; margin: 4px; }
    .acciones {
      display: flex;
      flex-direction: row;
    }
    .lateral {
      display: flex;
      flex-direction: column;
    }
  </style>
</head>
<body>
  <aside class="lateral">
    <a href="#perfil">Perfil</a>
    <a href="#calificaciones">Calificaciones</a>
    <a href="#salir">Salir</a>
  </aside>
  <div class="acciones">
    <button type="button">Guardar</button>
    <button type="button">Imprimir</button>
    <button type="button">Cancelar</button>
  </div>
</body>
</html>`,
        hints: [
          "¿En quién va `display: flex`: en el contenedor o en cada botón?",
          "`row` acomoda en fila; `column`, en columna.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          {
            stdin: `print(css(".acciones", "display"));`,
            expectedStdout: "flex\n",
            visible: true,
            description: "La fila de botones es un contenedor flex",
          },
          {
            stdin: `print(css(".acciones", "flex-direction"));
print(css(".lateral", "flex-direction"));`,
            expectedStdout: "row\ncolumn\n",
            visible: false,
            description: "Cada contenedor tiene su dirección",
          },
          {
            stdin: `print(css(".lateral", "display"));
print(css("button", "display"));`,
            expectedStdout: "flex\ninline-block\n",
            visible: false,
            description: "flex va en el contenedor, no en los hijos",
          },
        ],
      },
    },
  ],
});
