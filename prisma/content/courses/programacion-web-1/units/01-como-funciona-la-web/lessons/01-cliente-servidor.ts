import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "cliente-servidor",
  title: "Cliente, servidor y HTTP",
  description:
    "Entiende quién pide y quién responde cuando abres una página, y escribe la primera respuesta HTML de un servidor.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# Pedir y responder

Cuando escribes una dirección en el navegador pasan dos cosas:

1. Tu navegador (el **cliente**) manda una **petición** a otra computadora.
2. Esa computadora (el **servidor**) contesta con una **respuesta**: casi siempre, un documento **HTML**.

El idioma en que se hablan es **HTTP**. Una petición mínima se ve así:

\`\`\`
GET /horario.html HTTP/1.1
Host: www.ceti.mx
\`\`\`

Y la respuesta empieza con un **código de estado**:

\`\`\`
HTTP/1.1 200 OK
Content-Type: text/html
\`\`\`

\`200\` significa "aquí está". Después viene el HTML que el navegador va a dibujar.`,
    },
    {
      type: "matching",
      prompt: "Relaciona cada código de estado HTTP con lo que significa.",
      pairs: [
        { left: "200", right: "La página llegó bien" },
        { left: "404", right: "No existe ese recurso" },
        { left: "500", right: "El servidor falló al responder" },
        { left: "301", right: "El recurso se movió a otra dirección" },
      ],
      explanation:
        "Los 2xx son éxito, los 3xx redirección, los 4xx errores del cliente (pediste algo que no existe) y los 5xx errores del servidor.",
    },
    {
      type: "quiz",
      question:
        "Abres `www.ceti.mx/avisos.html` y aparece un error 404. ¿Qué pasó?",
      options: [
        "Tu navegador no sabe dibujar HTML.",
        "El servidor respondió, pero no tiene un recurso con esa ruta.",
        "No hay internet en tu computadora.",
        "El servidor se descompuso mientras respondía.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "El navegador sí sabe dibujar HTML; el problema es lo que pediste.",
        "",
        "Sin internet no llegaría ninguna respuesta, ni siquiera un 404.",
        "Una falla interna del servidor se reporta con un 5xx, no con 404.",
      ],
      explanation:
        "Un 404 es una respuesta real del servidor: llegó la petición, pero esa ruta no existe.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la conversación: el cliente **pide** la página con el método más común, el servidor responde con el código de éxito y avisa que manda un documento HTML.",
      template: `{{0}} /calificaciones.html HTTP/1.1
Host: www.ceti.mx

HTTP/1.1 {{1}} OK
Content-Type: {{2}}`,
      blanks: [
        { answer: "GET", hint: "Tres letras: el método para obtener algo." },
        { answer: "200", hint: "El código de éxito." },
        { answer: "text/html", hint: "Tipo/subtipo del documento." },
      ],
      explanation:
        "`GET` pide un recurso, `200` dice que todo salió bien y `text/html` le avisa al navegador que lo que sigue es HTML.",
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Avisos</title>
</head>
<body>
  <h1>Avisos del plantel</h1>
  <p>Mañana no hay clases por junta de academia.</p>
</body>
</html>`,
      explanation:
        "Esto es lo que viaja después del `200 OK`. El navegador lo recibe como texto y lo convierte en una página: `<h1>` es el título grande y `<p>` un párrafo. Mira la vista previa.",
      runnable: true,
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tu primera respuesta del servidor

El servidor de Control Escolar debe responder con esta página:

- En la pestaña, el título \`Control Escolar\` (dentro de \`<title>\`).
- Un único \`<h1>\` con el texto exacto \`Control Escolar CETI\`.
- Un \`<p>\` con el texto exacto \`Estado: servidor en línea\`.

Todo lo visible va dentro de \`<body>\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Documento</title>
</head>
<body>
  <!-- TODO: escribe aquí el h1 y el párrafo -->
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Control Escolar</title>
</head>
<body>
  <h1>Control Escolar CETI</h1>
  <p>Estado: servidor en línea</p>
</body>
</html>`,
        hints: [
          "¿Qué etiqueta se usa para el título principal visible de la página?",
          "El texto de la pestaña no es el `<h1>`: se cambia dentro de `<title>`, en el `<head>`.",
          "Queda `<h1>Control Escolar CETI</h1>` y debajo `<p>Estado: servidor en línea</p>`.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          {
            stdin: `print(cuenta("h1"));
print(texto("h1"));`,
            expectedStdout: "1\nControl Escolar CETI\n",
            visible: true,
            description: "Hay un solo h1 con el texto pedido",
          },
          {
            stdin: `print(texto("body p"));`,
            expectedStdout: "Estado: servidor en línea\n",
            visible: false,
            description: "El párrafo de estado",
          },
          {
            stdin: `print(texto("title"));`,
            expectedStdout: "Control Escolar\n",
            visible: false,
            description: "El título de la pestaña",
          },
        ],
      },
    },
  ],
});
