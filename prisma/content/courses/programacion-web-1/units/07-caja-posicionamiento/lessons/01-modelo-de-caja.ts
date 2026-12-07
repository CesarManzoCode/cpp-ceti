import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "modelo-de-caja",
  title: "El modelo de caja",
  description:
    "Todo elemento es una caja: contenido, padding, border y margin. Aprende a controlar cada capa.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Cuatro capas, de adentro hacia afuera

1. **Contenido**: el texto o la imagen.
2. **\`padding\`**: relleno *dentro* del borde. Toma el color de fondo de la caja.
3. **\`border\`**: el borde.
4. **\`margin\`**: espacio *fuera* del borde, que separa la caja de las demás. Siempre transparente.

\`\`\`css
.credencial {
  padding: 16px;                  /* los 4 lados */
  border: 2px solid #94a3b8;      /* grosor estilo color */
  border-radius: 8px;             /* esquinas redondeadas */
  margin-bottom: 24px;            /* sólo abajo */
}
\`\`\`

Atajos con varios valores van en sentido de las manecillas del reloj, empezando arriba: \`padding: 8px 16px\` = 8 arriba y abajo, 16 a los lados; \`margin: 1px 2px 3px 4px\` = arriba, derecha, abajo, izquierda.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Caja</title>
  <style>
    .caja {
      background-color: #e0f2fe;
      padding: 16px;
      border: 4px dashed #1e40af;
      margin: 24px;
    }
  </style>
</head>
<body>
  <div class="caja">Contenido</div>
  <div class="caja">Otra caja: el margen las separa</div>
</body>
</html>`,
      explanation:
        "El fondo azul claro llega hasta el borde (incluye el padding) pero no al margen. Cambia los números en el editor y mira la vista previa.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "Quieres más espacio entre el texto de un botón y su borde. ¿Qué propiedad cambias?",
      options: ["margin", "padding", "border-width", "line-height"],
      correctIndex: 1,
      explanation: "El espacio entre el contenido y el borde es el `padding`; el `margin` está afuera del borde.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada declaración con su efecto.",
      pairs: [
        { left: "padding: 8px 16px", right: "8 arriba y abajo, 16 a los lados (dentro)" },
        { left: "margin-bottom: 24px", right: "Separa la caja de la siguiente" },
        { left: "border: 2px solid #94a3b8", right: "Línea gris continua de 2px" },
        { left: "border-radius: 8px", right: "Esquinas redondeadas" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Dale a la tarjeta relleno de 16px, un borde sólido de 2px y 24px de separación abajo.",
      template: `.tarjeta {
  {{0}}: 16px;
  border: 2px {{1}} #94a3b8;
  {{2}}: 24px;
}`,
      blanks: [{ answer: "padding" }, { answer: "solid" }, { answer: "margin-bottom" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tarjeta de credencial

Escribe la regla \`.credencial\` con:

| Propiedad | Valor |
| --- | --- |
| \`padding\` | \`16px\` (los cuatro lados) |
| \`border\` | \`2px solid #94a3b8\` |
| \`border-radius\` | \`8px\` |
| \`margin-bottom\` | \`24px\` |
| \`background-color\` | \`#ffffff\` |`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Credenciales</title>
  <style>
    body { background-color: #f8fafc; font-family: Arial, sans-serif; }
    /* TODO: .credencial */
  </style>
</head>
<body>
  <article class="credencial">
    <h2>Mariana López</h2>
    <p>Desarrollo de Software · 4.º semestre</p>
  </article>
  <article class="credencial">
    <h2>Diego Ramírez</h2>
    <p>Electrónica · 2.º semestre</p>
  </article>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Credenciales</title>
  <style>
    body { background-color: #f8fafc; font-family: Arial, sans-serif; }
    .credencial {
      padding: 16px;
      border: 2px solid #94a3b8;
      border-radius: 8px;
      margin-bottom: 24px;
      background-color: #ffffff;
    }
  </style>
</head>
<body>
  <article class="credencial">
    <h2>Mariana López</h2>
    <p>Desarrollo de Software · 4.º semestre</p>
  </article>
  <article class="credencial">
    <h2>Diego Ramírez</h2>
    <p>Electrónica · 2.º semestre</p>
  </article>
</body>
</html>`,
        hints: [
          "¿Qué capa separa una tarjeta de la siguiente: padding o margin?",
          "El atajo `border` recibe grosor, estilo y color: `2px solid #94a3b8`.",
          "`padding: 16px;` con un solo valor aplica a los cuatro lados.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: `print(css(".credencial", "padding-top"), css(".credencial", "padding-left"));`,
            expectedStdout: "16px 16px\n",
            visible: true,
            description: "Relleno en los cuatro lados",
          },
          {
            stdin: `print(css(".credencial", "border-top-width"), css(".credencial", "border-top-style"));
print(color(".credencial", "border-top-color"));
print(css(".credencial", "border-top-left-radius"));`,
            expectedStdout: "2px solid\nrgb(148, 163, 184)\n8px\n",
            visible: false,
            description: "Borde y esquinas redondeadas",
          },
          {
            stdin: `print(css(".credencial", "margin-bottom"));
print(color(".credencial", "background-color"));`,
            expectedStdout: "24px\nrgb(255, 255, 255)\n",
            visible: false,
            description: "Separación y fondo de la tarjeta",
          },
        ],
      },
    },
  ],
});
