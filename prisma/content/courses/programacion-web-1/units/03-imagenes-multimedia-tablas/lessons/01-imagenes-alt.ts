import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "imagenes-alt",
  title: "Imágenes con texto alternativo",
  description:
    "Inserta imágenes con img, describe su contenido con alt y reserva su tamaño con width y height.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# \`<img>\` no se cierra

\`\`\`html
<img src="cuaderno.jpg" alt="Cuaderno profesional de raya, pasta azul" width="300" height="200">
\`\`\`

- \`src\`: la ruta del archivo (relativa como \`img/logo.png\` o absoluta como \`https://...\`).
- \`alt\`: **qué muestra** la imagen. Lo lee un lector de pantalla y aparece si la imagen no carga. Describe, no digas "imagen de".
- \`width\` y \`height\`: en píxeles, **sin** \`px\`. El navegador aparta el espacio antes de que llegue la imagen y la página no "brinca".

Una imagen que sólo decora (una línea, un fondo) lleva \`alt=""\` vacío: así el lector de pantalla la salta.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Imágenes</title>
</head>
<body>
  <h1>Papelería El Compás</h1>
  <img src="no-existe.png" alt="Logotipo: un compás dorado sobre fondo azul" width="120" height="120">
  <p>Si la imagen no carga, el navegador muestra su texto alternativo.</p>
</body>
</html>`,
      explanation:
        "La ruta no existe a propósito: en la vista previa verás el `alt` en lugar de la imagen. Eso es lo que \"ve\" alguien que usa lector de pantalla.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "¿Cuál es el mejor `alt` para la foto del equipo de fútbol del CETI levantando el trofeo?",
      options: [
        "`alt=\"imagen\"`",
        "`alt=\"foto.jpg\"`",
        "`alt=\"Equipo de fútbol del CETI levantando el trofeo del torneo estatal\"`",
        "Sin `alt`, porque se ve la foto",
      ],
      correctIndex: 2,
      explanation:
        "El `alt` debe transmitir lo mismo que la imagen a quien no la puede ver.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la imagen: archivo `tenis.jpg`, su descripción y un ancho de 300 píxeles.",
      template: `<img {{0}}="tenis.jpg" {{1}}="Tenis blancos de lona" {{2}}="300">`,
      blanks: [{ answer: "src" }, { answer: "alt" }, { answer: "width" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Catálogo de la papelería

Agrega dos imágenes al catálogo:

1. \`<img src="logo.png">\` con \`alt="Logotipo de Papelería El Compás"\` (exacto).
2. \`<img src="cuaderno.jpg">\` con un \`alt\` que describa el producto (no vacío), \`width="300"\` y \`height="200"\`.

No agregues más imágenes.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Catálogo</title>
</head>
<body>
  <header>
    <!-- TODO: logotipo -->
  </header>
  <h1>Cuaderno profesional</h1>
  <!-- TODO: imagen del cuaderno -->
  <p>$45.00 · 100 hojas de raya</p>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Catálogo</title>
</head>
<body>
  <header>
    <img src="logo.png" alt="Logotipo de Papelería El Compás">
  </header>
  <h1>Cuaderno profesional</h1>
  <img src="cuaderno.jpg" alt="Cuaderno profesional de raya con pasta azul" width="300" height="200">
  <p>$45.00 · 100 hojas de raya</p>
</body>
</html>`,
        hints: [
          "¿Qué atributo lee un lector de pantalla en lugar de la imagen?",
          "`width` y `height` llevan sólo el número: `width=\"300\"`.",
          "`<img>` no tiene etiqueta de cierre.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          {
            stdin: `var c = $('img[src="cuaderno.jpg"]');
print(cuenta("img"));
print(c ? (c.getAttribute("alt") || "").trim().length > 0 : false);`,
            expectedStdout: "2\ntrue\n",
            visible: true,
            description: "Dos imágenes y la del cuaderno tiene alt",
          },
          {
            stdin: `var c = 'img[src="cuaderno.jpg"]';
print(attr(c, "width"), attr(c, "height"));`,
            expectedStdout: "300 200\n",
            visible: false,
            description: "La imagen del producto reserva su tamaño",
          },
          {
            stdin: `print(attr('img[src="logo.png"]', "alt"));`,
            expectedStdout: "Logotipo de Papelería El Compás\n",
            visible: false,
            description: "El logotipo tiene su texto alternativo",
          },
        ],
      },
    },
  ],
});
