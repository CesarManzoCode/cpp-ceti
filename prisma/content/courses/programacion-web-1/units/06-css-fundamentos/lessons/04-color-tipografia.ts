import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "color-tipografia",
  title: "Colores y tipografía",
  description:
    "Escribe colores en hexadecimal y rgb, y controla familia, tamaño, interlineado, alineación y mayúsculas del texto.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Color

El mismo azul, tres formas: \`#1e40af\`, \`rgb(30, 64, 175)\` y, si existe el nombre, palabras como \`navy\`. En hexadecimal cada par va de \`00\` (nada) a \`ff\` (255): \`#ff0000\` es rojo puro.

# Texto

\`\`\`css
body {
  font-family: Arial, Helvetica, sans-serif;  /* lista de respaldo */
  font-size: 16px;
  line-height: 1.5;          /* 1.5 veces el tamaño de letra */
}
h1 {
  font-size: 2rem;           /* 2 × el tamaño raíz (16px) = 32px */
  text-align: center;
}
.lema { text-transform: uppercase; }
\`\`\`

- \`rem\`: relativo al tamaño de letra de \`<html>\` (16px por defecto). Si el usuario agranda la letra del navegador, todo crece en proporción.
- \`font-weight: 700\` es negrita.
- La última familia (\`sans-serif\`) es genérica: siempre existe.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Tipografía</title>
  <style>
    body {
      font-family: Arial, Helvetica, sans-serif;
      line-height: 1.5;
      color: #374151;
    }
    h1 {
      font-size: 2rem;
      text-align: center;
      color: rgb(30, 64, 175);
    }
    .lema {
      text-transform: uppercase;
      font-weight: 700;
    }
  </style>
</head>
<body>
  <h1>Semana de la ciencia</h1>
  <p class="lema">Ciencia hecha en el CETI</p>
  <p>Del 10 al 14 de noviembre en el auditorio.</p>
</body>
</html>`,
      explanation:
        "El lema está escrito en minúsculas en el HTML; `text-transform` lo muestra en mayúsculas sin cambiar el contenido.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "Con el tamaño raíz en 16px, ¿cuánto mide `font-size: 1.5rem`?",
      options: ["15px", "18px", "24px", "32px"],
      correctIndex: 2,
      explanation: "1.5 × 16px = 24px.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada propiedad con lo que controla.",
      pairs: [
        { left: "font-family", right: "Qué tipo de letra" },
        { left: "line-height", right: "Espacio entre renglones" },
        { left: "text-align", right: "Alineación del texto" },
        { left: "text-transform", right: "Mayúsculas o minúsculas" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Centra el título, ponlo de 32px y dale interlineado de 1.5 a los párrafos.",
      template: `h1 {
  {{0}}: center;
  {{1}}: 32px;
}
p {
  {{2}}: 1.5;
}`,
      blanks: [{ answer: "text-align" }, { answer: "font-size" }, { answer: "line-height" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Cartel de la feria

Escribe el CSS:

| Selector | Propiedades |
| --- | --- |
| \`h1\` | \`font-size: 2rem\` (32px), \`text-align: center\`, \`color: #f97316\` |
| \`p\` | \`font-size: 18px\`, \`line-height: 1.5\` |
| \`.lema\` | \`text-transform: uppercase\` |

Usa exactamente esos valores (el interlineado sin unidades).`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Feria</title>
  <style>
    body { font-family: Arial, Helvetica, sans-serif; }
    /* TODO: h1, p y .lema */
  </style>
</head>
<body>
  <h1>Feria de Proyectos</h1>
  <h2 class="lema">innovación con sentido</h2>
  <p>Ven a conocer los prototipos de los alumnos de 6.º semestre.</p>
  <p>Viernes 21 de noviembre, de 9:00 a 14:00, en la explanada.</p>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Feria</title>
  <style>
    body { font-family: Arial, Helvetica, sans-serif; }
    h1 {
      font-size: 2rem;
      text-align: center;
      color: #f97316;
    }
    p {
      font-size: 18px;
      line-height: 1.5;
    }
    .lema {
      text-transform: uppercase;
    }
  </style>
</head>
<body>
  <h1>Feria de Proyectos</h1>
  <h2 class="lema">innovación con sentido</h2>
  <p>Ven a conocer los prototipos de los alumnos de 6.º semestre.</p>
  <p>Viernes 21 de noviembre, de 9:00 a 14:00, en la explanada.</p>
</body>
</html>`,
        hints: [
          "¿Qué propiedad centra el texto?",
          "`2rem` con la raíz en 16px da 32px; también puedes escribir `32px`.",
          "`line-height: 1.5;` va sin `px`.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: `print(css("h1", "font-size"));
print(css("h1", "text-align"));`,
            expectedStdout: "32px\ncenter\n",
            visible: true,
            description: "Tamaño y alineación del título",
          },
          {
            stdin: `print(color("h1"));`,
            expectedStdout: "rgb(249, 115, 22)\n",
            visible: false,
            description: "Color del título (#f97316)",
          },
          {
            stdin: `print(css("p", "font-size"), css("p", "line-height"));
print(css(".lema", "text-transform"));`,
            expectedStdout: "18px 1.5\nuppercase\n",
            visible: false,
            description: "Texto de los párrafos y lema en mayúsculas",
          },
        ],
      },
    },
  ],
});
