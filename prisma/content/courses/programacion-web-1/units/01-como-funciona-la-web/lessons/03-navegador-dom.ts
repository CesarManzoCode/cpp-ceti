import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "navegador-dom",
  title: "Qué hace el navegador: el árbol DOM",
  description:
    "Sigue el camino del HTML dentro del navegador y anida elementos como padres, hijos y hermanos.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Del texto a la página

Cuando llega el HTML, el navegador:

1. **Lee** el texto, etiqueta por etiqueta.
2. **Construye el DOM**: un árbol donde cada etiqueta es un nodo.
3. **Aplica el CSS** a cada nodo.
4. **Pinta** la página y **ejecuta** el JavaScript.

\`\`\`html
<main>
  <h1>Taller</h1>
  <p>Hoy: soldadura</p>
</main>
\`\`\`

Aquí \`main\` es el **padre**; \`h1\` y \`p\` son sus **hijos** y son **hermanos** entre sí. Una etiqueta se cierra **antes** que la que la contiene: lo último que abres es lo primero que cierras.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Árbol</title>
</head>
<body>
  <main>
    <h1>Taller de Electrónica</h1>
    <section>
      <p>Práctica 1: el multímetro</p>
      <p>Práctica 2: soldadura</p>
    </section>
  </main>
</body>
</html>`,
      explanation:
        "La sangría no la necesita el navegador, pero a ti te deja ver el árbol: `section` es hija de `main` y madre de los dos `p`.",
      runnable: true,
    },
    {
      type: "quiz",
      question:
        "En `<main><h1>Taller</h1><p>Hoy</p></main>`, ¿qué relación tienen `h1` y `p`?",
      options: [
        "`h1` es padre de `p`",
        "Son hermanos: los dos son hijos de `main`",
        "`p` es padre de `h1`",
        "No tienen relación",
      ],
      correctIndex: 1,
      explanation:
        "Comparten el mismo padre (`main`) y ninguno está dentro del otro: son hermanos.",
    },
    {
      type: "code_completion",
      prompt:
        "Ordena las líneas para que `section` quede dentro de `main` y cada etiqueta cierre en el orden correcto.",
      lines: [
        "<main>",
        "  <h1>Laboratorio</h1>",
        "  <section>",
        "    <p>Equipo disponible</p>",
        "  </section>",
        "</main>",
      ],
      explanation:
        "Lo último que abriste (`section`) se cierra primero; `main` cierra al final porque lo contiene todo.",
    },
    {
      type: "fill_blank",
      prompt: "Cierra las etiquetas en el orden correcto.",
      template: `<main>
  <section>
    <p>Texto</p>
  </{{0}}>
</{{1}}>`,
      blanks: [{ answer: "section" }, { answer: "main" }],
      explanation: "Primero se cierra la etiqueta de adentro (`section`), luego la de afuera (`main`).",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Arma el árbol

Dentro de \`<body>\` construye este árbol:

- Un \`<main>\` cuyos **hijos directos** sean, en orden, un \`<h1>\` y un \`<section>\`.
- El \`<h1>\` dice exactamente \`Taller de Electrónica\`.
- El \`<section>\` contiene **dos** \`<p>\` (el texto es libre).`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Taller</title>
</head>
<body>
  <!-- TODO: main > h1 + section > p, p -->
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Taller</title>
</head>
<body>
  <main>
    <h1>Taller de Electrónica</h1>
    <section>
      <p>Práctica 1: el multímetro</p>
      <p>Práctica 2: soldadura</p>
    </section>
  </main>
</body>
</html>`,
        hints: [
          "¿Qué etiqueta tiene que abrir primero y cerrar al último?",
          "El `<h1>` y el `<section>` van dentro de `<main>`, uno después del otro.",
          "Los dos `<p>` van dentro de `<section>`, antes de `</section>`.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: `print(hijos("main"));`,
            expectedStdout: "h1 section\n",
            visible: true,
            description: "main tiene como hijos un h1 y un section",
          },
          {
            stdin: `print(hijos("main section"));
print(cuenta("main section p"));`,
            expectedStdout: "p p\n2\n",
            visible: false,
            description: "section contiene exactamente dos párrafos",
          },
          {
            stdin: `print(existe("h1") ? etiqueta($("h1").parentElement) : "(no existe)");
print(texto("h1"));`,
            expectedStdout: "main\nTaller de Electrónica\n",
            visible: false,
            description: "El h1 vive dentro de main con su texto",
          },
        ],
      },
    },
  ],
});
