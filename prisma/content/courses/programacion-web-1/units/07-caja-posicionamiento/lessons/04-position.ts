import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "position",
  title: "position: relative, absolute, fixed y sticky",
  description:
    "Saca elementos del flujo normal: etiquetas sobre una tarjeta, botones fijos y encabezados que se quedan pegados.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Mover cajas fuera de su lugar

| \`position\` | Se mueve respecto a… | ¿Deja su hueco? |
| --- | --- | --- |
| \`static\` | (no se mueve; valor por defecto) | Sí |
| \`relative\` | Su propia posición normal | Sí |
| \`absolute\` | El ancestro más cercano con \`position\` distinta de \`static\` | No |
| \`fixed\` | La ventana: no se mueve al hacer scroll | No |
| \`sticky\` | Fluye normal hasta tocar el borde indicado y ahí se pega | Sí |

Con \`top\`, \`right\`, \`bottom\` y \`left\` dices dónde.

El patrón más usado: **padre \`relative\` + hijo \`absolute\`**.

\`\`\`css
.tarjeta  { position: relative; }
.insignia { position: absolute; top: 8px; right: 8px; }
\`\`\`

Así la insignia se coloca en la esquina **de la tarjeta**, no de la página.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>position</title>
  <style>
    header { position: sticky; top: 0; background-color: #1e40af; color: #ffffff; padding: 12px; }
    .tarjeta { position: relative; width: 240px; padding: 24px; border: 1px solid #94a3b8; margin: 16px; }
    .insignia { position: absolute; top: 8px; right: 8px; background-color: #f97316; color: #ffffff; padding: 2px 6px; }
    .ayuda { position: fixed; bottom: 16px; right: 16px; }
    .relleno { height: 800px; }
  </style>
</head>
<body>
  <header>Tienda escolar</header>
  <article class="tarjeta">
    <span class="insignia">Oferta</span>
    <h2>Bata de laboratorio</h2>
  </article>
  <div class="relleno">Haz scroll: el encabezado se pega arriba y el botón no se mueve.</div>
  <button type="button" class="ayuda">¿Ayuda?</button>
</body>
</html>`,
      explanation:
        "Quita `position: relative` de `.tarjeta` en el editor: la insignia se irá a la esquina de la página, porque ya no tiene un ancestro posicionado.",
      runnable: true,
    },
    {
      type: "quiz",
      question:
        "Pones `.insignia { position: absolute; top: 0; right: 0; }` y aparece en la esquina de la página, no de la tarjeta. ¿Qué falta?",
      options: [
        "`position: relative` en la tarjeta",
        "`position: fixed` en la insignia",
        "`display: block` en la tarjeta",
        "`z-index` en la insignia",
      ],
      correctIndex: 0,
      explanation:
        "`absolute` se ubica respecto al ancestro posicionado más cercano; si no hay ninguno, usa la página.",
    },
    {
      type: "matching",
      prompt: "Elige el `position` para cada caso.",
      pairs: [
        { left: "Botón de WhatsApp que siempre está en la esquina", right: "fixed" },
        { left: "Encabezado que se pega arriba al hacer scroll", right: "sticky" },
        { left: "Etiqueta \"Nuevo\" en la esquina de una tarjeta", right: "absolute" },
        { left: "La tarjeta que sirve de referencia para su etiqueta", right: "relative" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Coloca la insignia a 8px de la esquina superior derecha de su tarjeta.",
      template: `.tarjeta { position: {{0}}; }
.insignia {
  position: {{1}};
  top: 8px;
  {{2}}: 8px;
}`,
      blanks: [{ answer: "relative" }, { answer: "absolute" }, { answer: "right" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tarjeta con insignia de oferta

Escribe el CSS:

| Selector | Propiedades |
| --- | --- |
| \`.tarjeta\` | \`position: relative\` |
| \`.insignia\` | \`position: absolute\`, \`top: 8px\`, \`right: 8px\` |
| \`header\` | \`position: sticky\`, \`top: 0\` |
| \`.boton-ayuda\` | \`position: fixed\`, \`bottom: 16px\`, \`right: 16px\` |`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Tienda escolar</title>
  <style>
    header { background-color: #1e40af; color: #ffffff; padding: 12px; }
    .tarjeta { width: 240px; padding: 24px; border: 1px solid #94a3b8; }
    .insignia { background-color: #f97316; color: #ffffff; padding: 2px 6px; }
    /* TODO: posiciones */
  </style>
</head>
<body>
  <header>Tienda escolar</header>
  <main>
    <article class="tarjeta">
      <span class="insignia">Oferta</span>
      <h2>Bata de laboratorio</h2>
      <p>$320</p>
    </article>
  </main>
  <button type="button" class="boton-ayuda">¿Ayuda?</button>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Tienda escolar</title>
  <style>
    header { background-color: #1e40af; color: #ffffff; padding: 12px; }
    .tarjeta { width: 240px; padding: 24px; border: 1px solid #94a3b8; }
    .insignia { background-color: #f97316; color: #ffffff; padding: 2px 6px; }
    .tarjeta { position: relative; }
    .insignia {
      position: absolute;
      top: 8px;
      right: 8px;
    }
    header {
      position: sticky;
      top: 0;
    }
    .boton-ayuda {
      position: fixed;
      bottom: 16px;
      right: 16px;
    }
  </style>
</head>
<body>
  <header>Tienda escolar</header>
  <main>
    <article class="tarjeta">
      <span class="insignia">Oferta</span>
      <h2>Bata de laboratorio</h2>
      <p>$320</p>
    </article>
  </main>
  <button type="button" class="boton-ayuda">¿Ayuda?</button>
</body>
</html>`,
        hints: [
          "¿Respecto a quién se coloca un elemento `absolute`?",
          "La tarjeta necesita `position: relative` para que la insignia se acomode en su esquina.",
          "`sticky` necesita un `top` para saber dónde pegarse.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: `print(css(".tarjeta", "position"), css(".insignia", "position"));`,
            expectedStdout: "relative absolute\n",
            visible: true,
            description: "Padre relativo e hijo absoluto",
          },
          {
            stdin: `print(css(".insignia", "top"), css(".insignia", "right"));`,
            expectedStdout: "8px 8px\n",
            visible: false,
            description: "La insignia va en la esquina superior derecha",
          },
          {
            stdin: `print(css("header", "position"));
print(css(".boton-ayuda", "position"), css(".boton-ayuda", "bottom"), css(".boton-ayuda", "right"));`,
            expectedStdout: "sticky\nfixed 16px 16px\n",
            visible: false,
            description: "Encabezado pegajoso y botón fijo",
          },
        ],
      },
    },
  ],
});
