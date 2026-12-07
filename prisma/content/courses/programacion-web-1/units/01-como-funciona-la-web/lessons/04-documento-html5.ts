import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "documento-html5",
  title: "Estructura de un documento HTML5: head y body",
  description:
    "Escribe el esqueleto completo de una página y decide qué va en el head y qué va en el body.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# El esqueleto de toda página

\`\`\`html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Inscripciones</title>
</head>
<body>
  <h1>Inscripciones abiertas</h1>
</body>
</html>
\`\`\`

- \`<!DOCTYPE html>\`: avisa que es HTML5.
- \`<html lang="es">\`: la raíz; \`lang\` dice el idioma (lo usan lectores de pantalla y traductores).
- \`<head>\`: **información sobre** la página (codificación, título de la pestaña, estilos). No se ve en la página.
- \`<body>\`: **todo lo visible**.`,
    },
    {
      type: "matching",
      prompt: "Relaciona cada elemento con su trabajo.",
      pairs: [
        { left: '<meta charset="UTF-8">', right: "Que se vean bien los acentos y la ñ" },
        { left: "<title>", right: "El texto de la pestaña" },
        { left: '<meta name="viewport">', right: "Cómo se ajusta la página en un celular" },
        { left: "<body>", right: "Todo el contenido visible" },
      ],
      explanation:
        "Los tres primeros viven en el `<head>`: describen la página. El contenido visible va en el `<body>`.",
    },
    {
      type: "quiz",
      question: "¿Dónde debe ir `<title>Inscripciones CETI</title>`?",
      options: [
        "Dentro de `<body>`, antes del `<h1>`",
        "Dentro de `<head>`",
        "Antes de `<!DOCTYPE html>`",
        "Después de `</html>`",
      ],
      correctIndex: 1,
      explanation:
        "`<title>` es información sobre la página (el nombre de la pestaña y del marcador): va en el `<head>`.",
    },
    {
      type: "code_completion",
      prompt: "Ordena las líneas del documento mínimo.",
      lines: [
        "<!DOCTYPE html>",
        '<html lang="es">',
        "<head>",
        '  <meta charset="UTF-8">',
        "  <title>Mi página</title>",
        "</head>",
        "<body>",
        "  <h1>Hola</h1>",
        "</body>",
        "</html>",
      ],
      explanation: "DOCTYPE primero, luego `html`, que contiene `head` y después `body`.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el esqueleto: la declaración de HTML5, el atributo de idioma, la codificación y la etiqueta del título de la pestaña.",
      template: `<!{{0}} html>
<html {{1}}="es">
<head>
  <meta {{2}}="UTF-8">
  <{{3}}>Inscripciones</title>
</head>`,
      blanks: [
        { answer: "DOCTYPE" },
        { answer: "lang" },
        { answer: "charset" },
        { answer: "title" },
      ],
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Cafetería</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <h1>Menú de hoy</h1>
  <p>Torta de jamón, agua de horchata.</p>
</body>
</html>`,
      explanation:
        "`<style>` también va en el `<head>`: describe cómo se ve la página, pero no es contenido. En la vista previa sólo aparece lo del `<body>`.",
      runnable: true,
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Completa el documento

La página de inscripciones está incompleta. Arréglala para que:

1. \`<html>\` declare el idioma español (\`lang="es"\`).
2. El \`<head>\` tenga \`<meta charset="UTF-8">\`, el \`<meta name="viewport" ...>\` y el título \`Inscripciones CETI\`.
3. El \`<body>\` tenga un \`<h1>\` con el texto exacto \`Inscripciones abiertas\`.

Nada visible va en el \`<head>\`.`,
        starterCode: `<!DOCTYPE html>
<html>
<head>
  <!-- TODO: codificación, viewport y título -->
</head>
<body>
  <!-- TODO: encabezado principal -->
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Inscripciones CETI</title>
</head>
<body>
  <h1>Inscripciones abiertas</h1>
</body>
</html>`,
        hints: [
          "¿Qué atributo de `<html>` indica el idioma?",
          'Las dos etiquetas `<meta>` no se cierran: `<meta charset="UTF-8">` y `<meta name="viewport" content="width=device-width, initial-scale=1.0">`.',
          "El `<title>` va en el `<head>`; el `<h1>`, en el `<body>`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: `print(attr("html", "lang"));
print(texto("title"));`,
            expectedStdout: "es\nInscripciones CETI\n",
            visible: true,
            description: "Idioma y título de la pestaña",
          },
          {
            stdin: `print(attr("head > meta[charset]", "charset").toUpperCase());
print(existe("head > meta[name=viewport]"));`,
            expectedStdout: "UTF-8\ntrue\n",
            visible: false,
            description: "Las etiquetas meta están en el head",
          },
          {
            stdin: `print(texto("body > h1"));
print(cuenta("head h1"));`,
            expectedStdout: "Inscripciones abiertas\n0\n",
            visible: false,
            description: "El h1 está en el body, no en el head",
          },
        ],
      },
    },
  ],
});
