import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "un-solo-h1",
  title: "Un solo h1 y títulos sin saltos",
  description:
    "Corrige la jerarquía de títulos para que un lector de pantalla pueda recorrer la página como un índice.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# Navegar por títulos

Muchas personas con discapacidad visual recorren una página **saltando de título en título**. Para que eso funcione:

- **Un** \`<h1>\`: el tema de la página.
- Los demás niveles **sin saltos**: \`h2\` → \`h3\`, nunca \`h2\` → \`h4\`.
- Si quieres un texto más chico, eso se hace con **CSS**, no bajando el nivel.

❌ Mal:
\`\`\`html
<h1>Guía</h1>
<h1>Requisitos</h1>     <!-- segundo h1 -->
<h4>Documentos</h4>     <!-- salta h2 y h3 -->
\`\`\`

✅ Bien:
\`\`\`html
<h1>Guía</h1>
<h2>Requisitos</h2>
<h3>Documentos</h3>
\`\`\``,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Índice</title>
</head>
<body>
  <h1>Manual del laboratorio</h1>
  <h2>Seguridad</h2>
  <h3>Equipo de protección</h3>
  <h3>Qué hacer en un incendio</h3>
  <h2>Préstamo de equipo</h2>
  <h3>Horarios</h3>
</body>
</html>`,
      explanation:
        "Si lees sólo los títulos, obtienes el índice del manual. Eso es exactamente lo que escucha alguien con lector de pantalla.",
      runnable: true,
    },
    {
      type: "quiz",
      question:
        "Una página tiene `h1`, `h2`, y luego quieres un subtítulo más pequeño dentro de esa sección. ¿Qué haces?",
      options: [
        "Uso `h5` porque se ve más chico",
        "Uso `h3` y, si lo quiero más chico, lo ajusto con CSS",
        "Uso otro `h1` con letra chica",
        "Uso `<p>` en negritas",
      ],
      correctIndex: 1,
      explanation: "El nivel dice la estructura; el tamaño lo decide el CSS.",
    },
    {
      type: "code_completion",
      prompt: "Ordena los títulos para que formen una jerarquía correcta (Requisitos contiene Documentos y Pagos).",
      lines: [
        "<h1>Guía de inscripción</h1>",
        "<h2>Requisitos</h2>",
        "<h3>Documentos</h3>",
        "<h3>Pagos</h3>",
        "<h2>Fechas</h2>",
      ],
    },
    {
      type: "fill_blank",
      prompt: "Corrige los niveles: la página ya tiene su `h1`; \"Becas\" es una sección y \"Requisitos de la beca\" una subsección de ella.",
      template: `<h1>Servicios escolares</h1>
<{{0}}>Becas</h2>
<{{1}}>Requisitos de la beca</h3>`,
      blanks: [{ answer: "h2" }, { answer: "h3" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Corrige los títulos

La guía tiene dos \`h1\` y un salto a \`h4\`. Corrígela para que la secuencia de títulos sea exactamente:

1. \`h1\` → \`Guía de inscripción\`
2. \`h2\` → \`Requisitos\`
3. \`h3\` → \`Documentos\`
4. \`h3\` → \`Pagos\`
5. \`h2\` → \`Fechas\`

No cambies los textos ni los párrafos.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Inscripción</title>
</head>
<body>
  <h1>Guía de inscripción</h1>
  <h1>Requisitos</h1>
  <h4>Documentos</h4>
  <p>Acta de nacimiento, CURP y certificado de secundaria.</p>
  <h4>Pagos</h4>
  <p>Se pagan en ventanilla o en línea.</p>
  <h3>Fechas</h3>
  <p>Del 3 al 14 de agosto.</p>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Inscripción</title>
</head>
<body>
  <h1>Guía de inscripción</h1>
  <h2>Requisitos</h2>
  <h3>Documentos</h3>
  <p>Acta de nacimiento, CURP y certificado de secundaria.</p>
  <h3>Pagos</h3>
  <p>Se pagan en ventanilla o en línea.</p>
  <h2>Fechas</h2>
  <p>Del 3 al 14 de agosto.</p>
</body>
</html>`,
        hints: [
          "¿Cuál de los dos `h1` es realmente el tema de toda la página?",
          "\"Requisitos\" y \"Fechas\" son secciones del mismo nivel.",
          "Documentos y Pagos están dentro de Requisitos: un nivel abajo.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          {
            stdin: `print(cuenta("h1"));
print(texto("h1"));`,
            expectedStdout: "1\nGuía de inscripción\n",
            visible: true,
            description: "Un solo h1",
          },
          {
            stdin: `print($$("h1, h2, h3, h4, h5, h6").map(etiqueta).join(" "));`,
            expectedStdout: "h1 h2 h3 h3 h2\n",
            visible: false,
            description: "La secuencia de niveles no tiene saltos",
          },
          {
            stdin: `print(textos("h2").join(" | "));
print(textos("h3").join(" | "));
print(cuenta("p"));`,
            expectedStdout: "Requisitos | Fechas\nDocumentos | Pagos\n3\n",
            visible: false,
            description: "Cada título quedó en su nivel y los párrafos siguen ahí",
          },
        ],
      },
    },
  ],
});
