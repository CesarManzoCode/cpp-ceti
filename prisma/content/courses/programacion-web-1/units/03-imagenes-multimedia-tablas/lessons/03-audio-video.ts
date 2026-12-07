import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "audio-video",
  title: "Audio y video",
  description:
    "Inserta audio y video con controles, varios formatos con source y un texto de respaldo.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# Multimedia sin complementos

\`\`\`html
<video controls width="640" poster="portada.jpg">
  <source src="multimetro.mp4" type="video/mp4">
  <source src="multimetro.webm" type="video/webm">
  Tu navegador no puede reproducir este video.
</video>
\`\`\`

- \`controls\`: muestra play, volumen y barra. Sin él, el usuario no puede pausar. Es un atributo **booleano**: basta con escribirlo.
- \`<source>\`: varios formatos; el navegador usa el **primero** que entienda. \`type\` le ahorra descargar uno que no puede reproducir.
- El texto de adentro sólo aparece si el navegador no soporta \`<video>\`.
- \`<audio controls>\` funciona igual, con \`type="audio/mpeg"\` para mp3.

Evita \`autoplay\` con sonido: molesta y es un problema de accesibilidad.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Podcast</title>
</head>
<body>
  <h1>Podcast de la academia de electrónica</h1>
  <audio controls>
    <source src="episodio-1.mp3" type="audio/mpeg">
    Tu navegador no puede reproducir audio.
  </audio>
</body>
</html>`,
      explanation:
        "Aunque el archivo no exista, la vista previa dibuja el reproductor porque tiene `controls`.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "Un `<video>` tiene dos `<source>`: primero `.webm` y luego `.mp4`. El navegador entiende ambos. ¿Cuál reproduce?",
      options: ["El `.mp4`, porque es más común", "El `.webm`, porque es el primero que entiende", "Los dos al mismo tiempo", "Ninguno"],
      correctIndex: 1,
      explanation: "Recorre los `<source>` en orden y se queda con el primero que puede reproducir.",
    },
    {
      type: "fill_blank",
      prompt: "Completa un video con controles y su fuente MP4.",
      template: `<video {{0}} width="480">
  <{{1}} src="practica.mp4" type="{{2}}">
</video>`,
      blanks: [{ answer: "controls" }, { answer: "source" }, { answer: "video/mp4" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tutorial de multímetro

1. Un \`<video>\` con \`controls\` y \`width="640"\` que tenga, en este orden, dos \`<source>\`:
   - \`multimetro.mp4\` con \`type="video/mp4"\`
   - \`multimetro.webm\` con \`type="video/webm"\`

   y el texto de respaldo \`Tu navegador no puede reproducir este video.\`
2. Un \`<audio>\` con \`controls\` y un \`<source src="explicacion.mp3" type="audio/mpeg">\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Multímetro</title>
</head>
<body>
  <h1>Cómo medir voltaje con el multímetro</h1>
  <!-- TODO: video -->
  <h2>Explicación en audio</h2>
  <!-- TODO: audio -->
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Multímetro</title>
</head>
<body>
  <h1>Cómo medir voltaje con el multímetro</h1>
  <video controls width="640">
    <source src="multimetro.mp4" type="video/mp4">
    <source src="multimetro.webm" type="video/webm">
    Tu navegador no puede reproducir este video.
  </video>
  <h2>Explicación en audio</h2>
  <audio controls>
    <source src="explicacion.mp3" type="audio/mpeg">
  </audio>
</body>
</html>`,
        hints: [
          "¿Qué atributo hace que aparezcan los botones de reproducir y pausar?",
          "Los `<source>` van dentro del `<video>`, uno por formato.",
          "El mp3 se declara con `type=\"audio/mpeg\"`.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: `print(existe("video[controls]"), existe("audio[controls]"));`,
            expectedStdout: "true true\n",
            visible: true,
            description: "Video y audio con controles",
          },
          {
            stdin: `print(cuenta("video > source"));
print($$("video > source").map(function (s) { return s.getAttribute("type"); }).join(" "));`,
            expectedStdout: "2\nvideo/mp4 video/webm\n",
            visible: false,
            description: "Dos formatos de video en orden",
          },
          {
            stdin: `print(attr("video", "width"));
print(attr("audio > source", "src"), attr("audio > source", "type"));`,
            expectedStdout: "640\nexplicacion.mp3 audio/mpeg\n",
            visible: false,
            description: "Ancho del video y fuente del audio",
          },
        ],
      },
    },
  ],
});
