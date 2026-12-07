import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "figure-figcaption",
  title: "Figuras con pie de foto",
  description:
    "Agrupa una imagen con su descripción visible usando figure y figcaption.",
  estimatedMinutes: 10,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# Imagen + pie de foto = \`<figure>\`

\`\`\`html
<figure>
  <img src="brazo.jpg" alt="Brazo robótico de cuatro ejes armado con servomotores">
  <figcaption>Brazo robótico</figcaption>
</figure>
\`\`\`

- \`<figure>\` agrupa un contenido que se entiende solo (foto, diagrama, fragmento de código).
- \`<figcaption>\` es su pie, **visible** para todos. Va como primer o último hijo de la figura.
- El \`alt\` sigue siendo necesario: describe la imagen; el \`figcaption\` la titula o la comenta.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Figura</title>
</head>
<body>
  <figure>
    <img src="circuito.png" alt="Diagrama de un LED en serie con una resistencia de 220 ohms" width="320" height="180">
    <figcaption>Figura 1. Circuito básico con LED.</figcaption>
  </figure>
</body>
</html>`,
      explanation:
        "El pie de foto queda pegado a su imagen: si mueves la figura, se mueve completa.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "¿Cuál es la diferencia entre `alt` y `figcaption`?",
      options: [
        "Son lo mismo; basta con uno.",
        "`alt` reemplaza la imagen para quien no la ve; `figcaption` es un pie visible para todos.",
        "`figcaption` sólo lo leen los lectores de pantalla.",
        "`alt` se escribe dentro de `figcaption`.",
      ],
      correctIndex: 1,
      explanation: "Uno sustituye a la imagen y el otro la acompaña; normalmente usas los dos.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la figura y su pie de foto.",
      template: `<{{0}}>
  <img src="estacion.jpg" alt="Estación meteorológica con anemómetro en la azotea">
  <{{1}}>Estación meteorológica</figcaption>
</{{2}}>`,
      blanks: [{ answer: "figure" }, { answer: "figcaption" }, { answer: "figure" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Galería de proyectos

Dentro de \`<section id="galeria">\` crea **dos** \`<figure>\`. Cada una tiene, en este orden, un \`<img>\` con \`alt\` descriptivo (no vacío) y un \`<figcaption>\`.

Los pies de foto dicen exactamente, en orden: \`Brazo robótico\` y \`Estación meteorológica\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Galería</title>
</head>
<body>
  <h1>Proyectos de la expo</h1>
  <section id="galeria">
    <!-- TODO: dos figuras -->
  </section>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Galería</title>
</head>
<body>
  <h1>Proyectos de la expo</h1>
  <section id="galeria">
    <figure>
      <img src="brazo.jpg" alt="Brazo robótico de cuatro ejes armado con servomotores">
      <figcaption>Brazo robótico</figcaption>
    </figure>
    <figure>
      <img src="estacion.jpg" alt="Estación meteorológica con anemómetro en la azotea">
      <figcaption>Estación meteorológica</figcaption>
    </figure>
  </section>
</body>
</html>`,
        hints: [
          "¿Qué etiqueta agrupa una imagen con su pie?",
          "Dentro de cada `<figure>`: primero `<img ...>`, después `<figcaption>`.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          {
            stdin: `print(cuenta("#galeria figure"));
print(cuenta("#galeria figure > figcaption"));`,
            expectedStdout: "2\n2\n",
            visible: true,
            description: "Dos figuras, cada una con su pie",
          },
          {
            stdin: `print($$("#galeria figure").map(hijos).join(" | "));
print($$("#galeria img").every(function (i) { return (i.getAttribute("alt") || "").trim() !== ""; }));`,
            expectedStdout: "img figcaption | img figcaption\ntrue\n",
            visible: false,
            description: "Imagen primero, pie después y alt en todas",
          },
          {
            stdin: `print(textos("#galeria figcaption").join(" | "));`,
            expectedStdout: "Brazo robótico | Estación meteorológica\n",
            visible: false,
            description: "Los pies de foto en orden",
          },
        ],
      },
    },
  ],
});
