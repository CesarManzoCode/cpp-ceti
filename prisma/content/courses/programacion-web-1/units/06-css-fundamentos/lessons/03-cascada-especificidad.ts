import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "cascada-especificidad-herencia",
  title: "Cascada, especificidad y herencia",
  description:
    "Predice qué regla gana cuando dos chocan y qué propiedades pasan de padres a hijos.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Cuando dos reglas chocan

Si dos reglas le dan valores distintos a la misma propiedad del mismo elemento:

1. **Especificidad**: gana el selector más específico. Id (\`#aviso\`) > clase (\`.aviso\`) > tipo (\`p\`).
2. **Orden**: si empatan, gana la que aparece **después** (por eso se llama *cascada*).

\`\`\`css
.aviso { color: #b91c1c; }   /* clase: gana sobre p aunque esté antes */
p      { color: #0f172a; }
\`\`\`

**Herencia**: algunas propiedades pasan de padre a hijos si el hijo no tiene su propia regla: \`color\`, \`font-family\`, \`font-size\`, \`line-height\`, \`text-align\`. Otras **no**: \`background-color\`, \`border\`, \`margin\`, \`padding\`.

Por eso basta con \`body { font-size: 18px; }\` para cambiar el tamaño de casi todo el texto.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Cascada</title>
  <style>
    body { color: #374151; font-size: 18px; }
    .aviso { color: #b91c1c; }
    p { color: #0f172a; }
    #urgente { color: #7c3aed; }
  </style>
</head>
<body>
  <p>Párrafo normal: gana p.</p>
  <p class="aviso">Con clase: gana .aviso aunque p esté después.</p>
  <p class="aviso" id="urgente">Con id: gana #urgente.</p>
  <ul><li>Sin regla propia: hereda color y tamaño del body.</li></ul>
</body>
</html>`,
      explanation:
        "Fíjate en el segundo párrafo: `p` aparece después, pero `.aviso` es más específico. El orden sólo decide cuando hay empate.",
      runnable: true,
    },
    {
      type: "quiz",
      question:
        "`<p class=\"nota\" id=\"final\">` con las reglas `#final { color: red; }`, `.nota { color: blue; }` y `p { color: green; }` (en ese orden). ¿De qué color sale?",
      options: ["Rojo", "Azul", "Verde", "Negro"],
      correctIndex: 0,
      explanation: "El id es lo más específico; el orden no importa aquí porque no hay empate.",
    },
    {
      type: "quiz",
      question: "`body { background-color: #fef3c7; color: #b91c1c; }`. Un `<p>` sin reglas propias…",
      options: [
        "Hereda el color del texto, pero no el fondo (aunque se ve el del body detrás)",
        "Hereda ambos",
        "No hereda nada",
        "Sólo hereda el fondo",
      ],
      correctIndex: 0,
      explanation:
        "`color` se hereda. `background-color` no se hereda: el `p` es transparente y por eso deja ver el fondo del `body`.",
    },
    {
      type: "fill_blank",
      prompt:
        "Los párrafos son `#0f172a`, pero el que tiene `class=\"error\"` debe ser rojo aunque su regla esté **antes**. Completa los selectores.",
      template: `{{0}} { color: #b91c1c; }
{{1}} { color: #0f172a; }`,
      blanks: [{ answer: ".error" }, { answer: "p" }],
      explanation: "La clase es más específica que el tipo, así que gana sin importar el orden.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿Quién gana?

El \`<style>\` ya trae \`p { color: #0f172a; }\`. Agrega reglas para que:

1. Todo el texto de la página mida \`18px\` usando **una sola** regla en \`body\` (la lista y los párrafos lo heredan).
2. Los párrafos con \`class="aviso"\` salgan \`#b91c1c\`.
3. El párrafo con \`id="urgente"\` (que también es \`.aviso\`) salga \`#7c3aed\`.

No modifiques el HTML ni la regla de \`p\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Avisos</title>
  <style>
    p { color: #0f172a; }
    /* TODO: body, .aviso y #urgente */
  </style>
</head>
<body>
  <h1>Avisos de la semana</h1>
  <p>El lunes hay honores a la bandera.</p>
  <p class="aviso">Trae tu credencial para entrar al laboratorio.</p>
  <p class="aviso" id="urgente">El examen de Física se adelantó al miércoles.</p>
  <ul>
    <li>Biblioteca: de 7:00 a 18:00</li>
  </ul>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Avisos</title>
  <style>
    p { color: #0f172a; }
    body { font-size: 18px; }
    .aviso { color: #b91c1c; }
    #urgente { color: #7c3aed; }
  </style>
</head>
<body>
  <h1>Avisos de la semana</h1>
  <p>El lunes hay honores a la bandera.</p>
  <p class="aviso">Trae tu credencial para entrar al laboratorio.</p>
  <p class="aviso" id="urgente">El examen de Física se adelantó al miércoles.</p>
  <ul>
    <li>Biblioteca: de 7:00 a 18:00</li>
  </ul>
</body>
</html>`,
        hints: [
          "¿Qué selector es más específico que `p`: una clase o un tipo?",
          "El tamaño se hereda: una regla en `body` alcanza a `p` y `li`.",
          "El id gana sobre la clase aunque el elemento tenga las dos.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: `print(color("p"));
print(color(".aviso"));`,
            expectedStdout: "rgb(15, 23, 42)\nrgb(185, 28, 28)\n",
            visible: true,
            description: "La clase gana sobre el selector de tipo",
          },
          {
            stdin: `print(color("#urgente"));`,
            expectedStdout: "rgb(124, 58, 237)\n",
            visible: false,
            description: "El id gana sobre la clase",
          },
          {
            stdin: `print(css("body", "font-size"));
print(css("li", "font-size"), css("p", "font-size"));`,
            expectedStdout: "18px\n18px 18px\n",
            visible: false,
            description: "El tamaño se hereda desde el body",
          },
        ],
      },
    },
  ],
});
