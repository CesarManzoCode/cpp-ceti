import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "aria-orden-logico",
  title: "aria-label, botones reales y orden lógico",
  description:
    "Ponle nombre a los botones con ícono, usa button en vez de div y mantén un orden que tenga sentido con el teclado.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Que todo se pueda usar con teclado y lector

**Usa el elemento correcto.** Un \`<div onclick>\` no recibe foco con Tab ni responde a Enter. Un \`<button type="button">\` sí, sin escribir nada extra.

**Ponle nombre a lo que no tiene texto.** Un botón que sólo muestra 🔍 se anuncia como "botón" a secas. \`aria-label\` le da nombre:

\`\`\`html
<button type="button" aria-label="Buscar">🔍</button>
\`\`\`

Si hay dos \`<nav>\` en la página, distínguelos: \`<nav aria-label="Principal">\` y \`<nav aria-label="Redes sociales">\`.

**Orden lógico.** Tab recorre la página en el orden del **código**. Escribe el HTML en el orden en que se debe leer; no lo "acomodes" desordenado para luego moverlo con CSS.

Primera regla de ARIA: si existe una etiqueta HTML que ya hace lo que necesitas, úsala en vez de ARIA.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Barra</title>
</head>
<body>
  <header>
    <nav aria-label="Principal">
      <a href="#inicio">Inicio</a>
      <a href="#avisos">Avisos</a>
    </nav>
    <button type="button" aria-label="Abrir menú">☰</button>
    <button type="button" aria-label="Cambiar a modo oscuro">🌙</button>
  </header>
</body>
</html>`,
      explanation:
        "En la vista previa recorre con Tab: los enlaces y los botones reciben foco en el orden del código. Un lector anunciaría \"Abrir menú, botón\".",
      runnable: true,
    },
    {
      type: "quiz",
      question: "¿Por qué es mejor `<button>` que `<div onclick=\"...\">`?",
      options: [
        "Porque se ve más bonito",
        "Porque recibe foco con Tab, responde a Enter y espacio y se anuncia como botón",
        "Porque el `div` no puede tener texto",
        "No hay diferencia",
      ],
      correctIndex: 1,
      explanation: "El navegador ya le da a `button` todo el comportamiento de teclado y su rol.",
    },
    {
      type: "fill_blank",
      prompt: "Haz un botón real (que no envíe formularios) con nombre accesible \"Cerrar\".",
      template: `<{{0}} type="{{1}}" {{2}}="Cerrar">✕</button>`,
      blanks: [{ answer: "button" }, { answer: "button" }, { answer: "aria-label" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Botones con sólo íconos

Arregla el encabezado:

1. El \`<nav>\` lleva \`aria-label="Principal"\`.
2. Los dos \`<div onclick>\` se convierten en \`<button type="button">\` (sin \`onclick\`), en el mismo orden:
   - el de 🔍 con \`aria-label="Buscar"\`
   - el de ☰ con \`aria-label="Abrir menú"\`

No debe quedar ningún \`div\` con \`onclick\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Tienda escolar</title>
</head>
<body>
  <header>
    <h1>Tienda escolar</h1>
    <nav>
      <a href="#uniformes">Uniformes</a>
      <a href="#papeleria">Papelería</a>
    </nav>
    <div onclick="buscar()">🔍</div>
    <div onclick="abrirMenu()">☰</div>
  </header>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Tienda escolar</title>
</head>
<body>
  <header>
    <h1>Tienda escolar</h1>
    <nav aria-label="Principal">
      <a href="#uniformes">Uniformes</a>
      <a href="#papeleria">Papelería</a>
    </nav>
    <button type="button" aria-label="Buscar">🔍</button>
    <button type="button" aria-label="Abrir menú">☰</button>
  </header>
</body>
</html>`,
        hints: [
          "¿Qué etiqueta recibe foco con Tab sin hacer nada extra?",
          "`type=\"button\"` evita que el botón intente enviar un formulario.",
          "El nombre del botón va en `aria-label` porque el ícono no es texto que se pueda leer bien.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: `print(attr("nav", "aria-label"));`,
            expectedStdout: "Principal\n",
            visible: true,
            description: "El menú tiene nombre",
          },
          {
            stdin: `print(cuenta("button[aria-label]"));
print($$("button").map(function (b) { return b.getAttribute("aria-label"); }).join(" | "));`,
            expectedStdout: "2\nBuscar | Abrir menú\n",
            visible: false,
            description: "Los botones tienen nombre accesible y están en orden",
          },
          {
            stdin: `print(cuenta("[onclick]"), cuenta('button[type="button"]'));`,
            expectedStdout: "0 2\n",
            visible: false,
            description: "No quedan divs con onclick",
          },
        ],
      },
    },
  ],
});
