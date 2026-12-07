import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "variables-consola",
  title: "Variables, tipos y console.log",
  description:
    "Guarda datos en variables con let y const, convierte texto a número y muestra resultados en la consola.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# JavaScript: la página ya puede pensar

El JavaScript va en una etiqueta \`<script>\` al final del \`<body>\` (así, cuando corre, el HTML ya existe).

\`\`\`js
const escuela = "CETI";   // const: no se vuelve a asignar
let semestre = 4;         // let: puede cambiar
semestre = semestre + 1;
console.log("Semestre: " + semestre);   // Semestre: 5
\`\`\`

- **Tipos básicos**: texto (\`"CETI"\`), número (\`4\`, \`12.5\`), booleano (\`true\` / \`false\`).
- \`+\` con un texto **concatena**: \`"5" + 3\` da \`"53"\`. Con dos números, suma.
- \`console.log(...)\` escribe en la **consola** del navegador (F12). Es tu herramienta para revisar valores.
- \`prompt("Pregunta")\` le pide un dato al usuario y **siempre devuelve texto** (o \`null\` si cancela). Para hacer cuentas, conviértelo: \`Number(prompt("Precio"))\`.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Variables</title>
</head>
<body>
  <h1>Abre la consola</h1>
  <script>
    const escuela = "CETI";
    let semestre = 4;
    semestre = semestre + 1;
    console.log("Escuela: " + escuela);
    console.log("Semestre: " + semestre);
    console.log(typeof semestre);
    console.log("5" + 3);
    console.log(5 + 3);
  </script>
</body>
</html>`,
      explanation:
        "Ejecuta y mira la salida: `typeof` dice el tipo de un valor, y las dos últimas líneas muestran la diferencia entre concatenar y sumar.",
      runnable: true,
      expectedOutput: `Escuela: CETI
Semestre: 5
number
53
8`,
    },
    {
      type: "quiz",
      question: "Si el usuario escribe `20` en `let piezas = prompt(\"Piezas\");`, ¿qué imprime `console.log(piezas + 5)`?",
      options: ["25", "205", "NaN", "Un error"],
      correctIndex: 1,
      feedbackPerOption: [
        "Sólo si conviertes primero: `Number(piezas) + 5`.",
        "",
        "`NaN` aparece al convertir algo que no es número, no aquí.",
        "No hay error: JavaScript concatena sin quejarse.",
      ],
      explanation: "`prompt` devuelve el texto `\"20\"`, y texto + número concatena: `\"205\"`.",
    },
    {
      type: "quiz",
      question: "¿Qué pasa con `const total = 10;` seguido de `total = 20;`?",
      options: [
        "`total` vale 20",
        "Error: una constante no se puede volver a asignar",
        "`total` vale 30",
        "Se crea una segunda variable",
      ],
      correctIndex: 1,
      explanation: "Usa `const` para lo que no cambia y `let` para lo que sí.",
    },
    {
      type: "fill_blank",
      prompt: "Declara una constante, convierte la respuesta de `prompt` a número e imprime en la consola.",
      template: `{{0}} precio = 120;
let cantidad = {{1}}(prompt("Cantidad"));
console.{{2}}("Total: " + precio * cantidad);`,
      blanks: [{ answer: "const" }, { answer: "Number" }, { answer: "log" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Total de la papelería

En el \`<script>\`:

1. Pide el **precio unitario** con \`prompt\` y luego la **cantidad** con otro \`prompt\` (en ese orden).
2. Conviértelos a número y calcula el total.
3. Imprime **exactamente una línea** en la consola con el formato:

\`\`\`
Total: $60
\`\`\`

(para precio 15 y cantidad 4). La calificación usa otros precios y cantidades.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Papelería</title>
</head>
<body>
  <h1>Caja de la papelería</h1>
  <script>
    // TODO: lee el precio y la cantidad con prompt (en ese orden)
    // TODO: conviértelos a número, calcula el total e imprímelo
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Papelería</title>
</head>
<body>
  <h1>Caja de la papelería</h1>
  <script>
    const precio = Number(prompt("Precio unitario"));
    const cantidad = Number(prompt("Cantidad"));
    const total = precio * cantidad;
    console.log("Total: $" + total);
  </script>
</body>
</html>`,
        hints: [
          "¿Qué devuelve `prompt`: texto o número?",
          "`Number(prompt(\"Precio unitario\"))` te da un número listo para multiplicar.",
          "Concatena: `\"Total: $\" + total`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: `@prompt 15
@prompt 4
print(consola().join(" | "));`,
            expectedStdout: "Total: $60\n",
            visible: true,
            description: "Precio 15, cantidad 4",
          },
          {
            stdin: `@prompt 85
@prompt 3
print(consola().join(" | "));`,
            expectedStdout: "Total: $255\n",
            visible: false,
            description: "Otro precio y otra cantidad",
          },
          {
            stdin: `@prompt 12.5
@prompt 2
print(consola().join(" | "));`,
            expectedStdout: "Total: $25\n",
            visible: false,
            description: "Precio con decimales",
          },
        ],
      },
    },
  ],
});
