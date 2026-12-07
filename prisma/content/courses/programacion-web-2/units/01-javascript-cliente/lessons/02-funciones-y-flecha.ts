import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "funciones-y-flecha",
  title: "Funciones y funciones flecha",
  description:
    "Agrupa lógica en funciones que reciben parámetros y regresan valores; escribe funciones flecha y parámetros por defecto.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Funciones: lógica con nombre

Una función recibe **parámetros** y **regresa** un resultado con \`return\`:

\`\`\`js
function areaRectangulo(base, altura) {
  return base * altura;
}
\`\`\`

La **función flecha** es una forma corta, muy usada en JavaScript moderno:

\`\`\`js
const doble = (n) => n * 2;          // regresa n * 2 sin escribir return
const saludo = (nombre = "alumno") => "Hola, " + nombre;  // parámetro por defecto
\`\`\`

- Si el cuerpo de la flecha es una sola expresión, su valor se regresa solo.
- Con llaves \`{ }\` necesitas \`return\`, igual que en una función normal.
- Una función **sin** \`return\` regresa \`undefined\`.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Funciones</title>
</head>
<body>
  <script>
    function promedio(a, b, c) {
      return (a + b + c) / 3;
    }
    const redondear = (n) => Math.round(n);
    const saludar = (nombre = "alumno") => "Hola, " + nombre;

    console.log(promedio(80, 90, 100));
    console.log(redondear(promedio(85, 90, 93)));
    console.log(saludar("Luis"));
    console.log(saludar());
  </script>
</body>
</html>`,
      explanation:
        "`promedio(85, 90, 93)` da 89.33…; `Math.round` lo deja en 89. Cuando llamas `saludar()` sin argumento, el parámetro toma su valor por defecto.",
      runnable: true,
      expectedOutput: `90
89
Hola, Luis
Hola, alumno`,
    },
    {
      type: "quiz",
      question:
        "¿Qué imprime este código?\n\n```js\nfunction doble(n) {\n  n * 2;\n}\nconsole.log(doble(5));\n```",
      options: ["10", "undefined", "5", "Un error de sintaxis"],
      correctIndex: 1,
      feedbackPerOption: [
        "La multiplicación se calcula, pero nadie la regresa.",
        "",
        "El parámetro no se imprime solo: la función no regresa nada.",
        "Es código válido; sólo le falta el `return`.",
      ],
      explanation:
        "Sin `return`, una función con llaves regresa `undefined`. En una flecha de una sola expresión (`(n) => n * 2`) el `return` es implícito.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la función flecha `iva` (recibe `precio`) y haz que `total` **regrese** el precio más su IVA. Debe imprimir `116`.",
      template: `const iva = {{0}} => precio * 0.16;
function total(precio) {
  {{1}} precio + iva(precio);
}
console.log(total(100));`,
      blanks: [
        { answer: "(precio)", pattern: "\\(?\\s*precio\\s*\\)?" },
        { answer: "return" },
      ],
      explanation:
        "Con un solo parámetro los paréntesis de la flecha son opcionales: `precio => …` y `(precio) => …` son lo mismo.",
    },
    {
      type: "code_completion",
      prompt:
        "Ordena las líneas para que la función cobre $10 a menores de 18 y $25 al resto, y luego imprima la tarifa de alguien de 15 años.",
      lines: [
        "function tarifa(edad) {",
        "  if (edad < 18) {",
        "    return 10;",
        "  }",
        "  return 25;",
        "}",
        "console.log(tarifa(15));",
      ],
      explanation:
        "`return` termina la función: si la edad es menor a 18 nunca se llega a `return 25`.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Descuento de la papelería

Declara en tu \`<script>\`:

1. Una **función flecha** guardada en una constante:
   \`\`\`js
   const aplicarDescuento = (precio, porcentaje) => ...
   \`\`\`
   Regresa el precio menos el porcentaje de descuento (número). Ejemplo: \`aplicarDescuento(200, 15)\` → \`170\`.
2. Una función normal:
   \`\`\`js
   function textoPrecio(cantidad)
   \`\`\`
   Regresa el texto \`"$"\` seguido de la cantidad con **dos decimales** (usa \`toFixed(2)\`). Ejemplo: \`textoPrecio(170)\` → \`"$170.00"\`.

La comprobación llama tus funciones, por ejemplo:

\`\`\`js
print(aplicarDescuento(200, 15));
print(textoPrecio(aplicarDescuento(200, 15)));
\`\`\`

\`\`\`
170
$170.00
\`\`\``,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Descuentos</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <h1>Papelería</h1>
  <script>
    // TODO: const aplicarDescuento = (precio, porcentaje) => ...

    function textoPrecio(cantidad) {
      // TODO: regresa "$" + la cantidad con dos decimales
      return "";
    }
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Descuentos</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <h1>Papelería</h1>
  <script>
    const aplicarDescuento = (precio, porcentaje) => precio - precio * porcentaje / 100;

    function textoPrecio(cantidad) {
      return "$" + cantidad.toFixed(2);
    }

    console.log(textoPrecio(aplicarDescuento(200, 15)));
  </script>
</body>
</html>`,
        hints: [
          "¿Cuánto es el 15 % de 200? ¿Cómo lo escribes con `precio` y `porcentaje`?",
          "El descuento es `precio * porcentaje / 100`; réstalo al precio.",
          "`toFixed(2)` es un método de los números: `cantidad.toFixed(2)` regresa un texto como `\"62.50\"`.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: `print(aplicarDescuento(200, 15));
print(textoPrecio(aplicarDescuento(200, 15)));`,
            expectedStdout: "170\n$170.00\n",
            visible: true,
            description: "15 % de descuento",
          },
          {
            stdin: `print(aplicarDescuento(450, 20));
print(textoPrecio(aplicarDescuento(450, 20)));
print(textoPrecio(9.5));`,
            expectedStdout: "360\n$360.00\n$9.50\n",
            description: "Otro precio y un decimal",
          },
          {
            stdin: `print(aplicarDescuento(125, 50));
print(textoPrecio(aplicarDescuento(125, 50)));
print(textoPrecio(aplicarDescuento(80, 0)));`,
            expectedStdout: "62.5\n$62.50\n$80.00\n",
            description: "Mitad de precio y sin descuento",
          },
        ],
      },
    },
  ],
});
