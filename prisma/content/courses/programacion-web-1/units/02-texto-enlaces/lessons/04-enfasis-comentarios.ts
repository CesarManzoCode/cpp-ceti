import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "enfasis-comentarios",
  title: "Énfasis y comentarios",
  description:
    "Marca lo importante con strong y em, y deja notas en el código con comentarios que el usuario no ve.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# Dar significado, no sólo formato

- \`<strong>\`: **importancia** ("el uso de credencial es **obligatorio**"). Se ve en negritas.
- \`<em>\`: **énfasis** al leer en voz alta ("llega con *puntualidad*"). Se ve en cursiva.
- \`<br>\`: un salto de renglón dentro del mismo párrafo (por ejemplo, en una dirección). No lo uses para separar párrafos.

Un **comentario** es una nota para quien lee el código:

\`\`\`html
<!-- Revisar el horario con la coordinación -->
\`\`\`

El navegador lo guarda en el DOM, pero **no lo muestra**. Úsalo para recordatorios, nunca para datos privados: cualquiera puede ver el código de tu página.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Aviso</title>
</head>
<body>
  <!-- Este aviso lo pidió Servicios Escolares -->
  <p>La entrega de boletas es <strong>sólo con credencial</strong>.</p>
  <p>Te esperamos <em>el viernes</em>, no el jueves.</p>
  <p>Ventanilla 3<br>Edificio A, planta baja</p>
</body>
</html>`,
      explanation:
        "En la vista previa no aparece el comentario. `strong` y `em` cambian el significado (y por eso un lector de pantalla los entona distinto).",
      runnable: true,
    },
    {
      type: "quiz",
      question: "¿Qué ve el usuario de `<p>Hola <!-- falta el nombre --> Ana</p>`?",
      options: [
        "Hola <!-- falta el nombre --> Ana",
        "Hola falta el nombre Ana",
        "Hola Ana",
        "Un error de HTML",
      ],
      correctIndex: 2,
      explanation: "El comentario existe en el código, pero el navegador no lo pinta.",
    },
    {
      type: "fill_blank",
      prompt:
        "Marca **obligatorio** como importante, *puntual* como énfasis y escribe la apertura y el cierre del comentario.",
      template: `{{0}} Aviso para 4.º semestre {{1}}
<p>El examen es <{{2}}>obligatorio</strong>. Sé <{{3}}>puntual</em>.</p>`,
      blanks: [
        { answer: "<!--" },
        { answer: "-->" },
        { answer: "strong" },
        { answer: "em" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Aviso de la biblioteca

Dentro de \`<section id="biblioteca">\`:

1. Escribe el párrafo \`<p id="aviso">\` con el texto exacto:

   \`El uso de credencial es obligatorio. Recuerda llegar con puntualidad.\`

   donde **obligatorio** va dentro de \`<strong>\` y **puntualidad** dentro de \`<em>\`.
2. Agrega el comentario \`<!-- Revisar con la coordinación -->\` dentro de la sección. No debe verse en la página.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Biblioteca</title>
</head>
<body>
  <section id="biblioteca">
    <h2>Biblioteca</h2>
    <!-- TODO: comentario y párrafo del aviso -->
  </section>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Biblioteca</title>
</head>
<body>
  <section id="biblioteca">
    <h2>Biblioteca</h2>
    <!-- Revisar con la coordinación -->
    <p id="aviso">El uso de credencial es <strong>obligatorio</strong>. Recuerda llegar con <em>puntualidad</em>.</p>
  </section>
</body>
</html>`,
        hints: [
          "¿Cuál de las dos palabras es importante y cuál sólo se enfatiza?",
          "`<strong>obligatorio</strong>` y `<em>puntualidad</em>`, dentro del mismo `<p>`.",
          "Un comentario empieza con `<!--` y termina con `-->`. Puedes reemplazar el TODO por el tuyo.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          {
            stdin: `print(texto("#aviso strong"));
print(texto("#aviso em"));`,
            expectedStdout: "obligatorio\npuntualidad\n",
            visible: true,
            description: "Las palabras marcadas con strong y em",
          },
          {
            stdin: `print(texto("#aviso"));`,
            expectedStdout:
              "El uso de credencial es obligatorio. Recuerda llegar con puntualidad.\n",
            visible: false,
            description: "El texto completo del aviso",
          },
          {
            stdin: `var s = $("#biblioteca");
print(s ? s.innerHTML.indexOf("Revisar con la coordinación") >= 0 : false);
print(texto("#biblioteca").indexOf("Revisar") >= 0);`,
            expectedStdout: "true\nfalse\n",
            visible: false,
            description: "El comentario está en el código pero no se ve",
          },
        ],
      },
    },
  ],
});
