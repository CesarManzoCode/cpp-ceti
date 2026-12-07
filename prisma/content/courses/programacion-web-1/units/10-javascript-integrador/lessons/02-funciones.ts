import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "funciones",
  title: "Funciones y decisiones",
  description:
    "Empaqueta un cálculo en una función con parámetros y return, y decide con if.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Una función es una receta con nombre

\`\`\`js
function areaRectangulo(base, altura) {
  return base * altura;
}

console.log(areaRectangulo(4, 3));   // 12
\`\`\`

- \`base\` y \`altura\` son **parámetros**: los datos que recibe.
- \`return\` **devuelve** el resultado a quien la llamó (y termina la función).
- Se declara una vez y se usa las veces que quieras con otros datos.

Para decidir, \`if\` / \`else\`:

\`\`\`js
function estado(calificacion) {
  if (calificacion >= 6) {
    return "Aprobado";
  } else {
    return "Reprobado";
  }
}
\`\`\`

Comparaciones: \`>=\`, \`<=\`, \`>\`, \`<\`, \`===\` (igual), \`!==\` (distinto). Y \`Math.round(7.6)\` redondea a \`8\`.`,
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
    function saludar(nombre) {
      return "¡Hola, " + nombre + "!";
    }

    function areaRectangulo(base, altura) {
      return base * altura;
    }

    console.log(saludar("Ana"));
    console.log(areaRectangulo(4, 3));
    console.log(saludar("Luis") + " Tu área es " + areaRectangulo(2, 5));
  </script>
</body>
</html>`,
      explanation:
        "La misma función produce resultados distintos con datos distintos. El resultado de una función se puede usar dentro de otra expresión.",
      runnable: true,
      expectedOutput: `¡Hola, Ana!
12
¡Hola, Luis! Tu área es 10`,
    },
    {
      type: "quiz",
      question: "¿Qué imprime `console.log(doble(4))` si `function doble(n) { n * 2; }`?",
      options: ["8", "4", "undefined", "Un error"],
      correctIndex: 2,
      explanation:
        "Sin `return`, la función calcula pero no devuelve nada: el resultado es `undefined`.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la función que devuelve el precio con descuento.",
      template: `{{0}} precioConDescuento(precio, porcentaje) {
  {{1}} precio - precio * porcentaje / 100;
}`,
      blanks: [{ answer: "function" }, { answer: "return" }],
    },
    {
      type: "code_completion",
      prompt: "Ordena la función `estado` para que devuelva \"Aprobado\" con 6 o más.",
      lines: [
        "function estado(calificacion) {",
        "  if (calificacion >= 6) {",
        "    return \"Aprobado\";",
        "  }",
        "  return \"Reprobado\";",
        "}",
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Calificación final

Escribe dos funciones en el \`<script>\` (con esos nombres exactos):

1. \`promedio(a, b, c)\`: devuelve el promedio de tres calificaciones **redondeado** con \`Math.round\`.
2. \`estado(calificacion)\`: devuelve \`"Aprobado"\` si la calificación es 6 o más; si no, \`"Reprobado"\`.

Ejemplos: \`promedio(8, 9, 10)\` → \`9\`; \`promedio(7, 8, 8)\` → \`8\`; \`estado(9)\` → \`"Aprobado"\`.

La calificación llama a tus funciones con otros datos.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Calificación final</title>
</head>
<body>
  <h1>Calificación final</h1>
  <script>
    function promedio(a, b, c) {
      // TODO: suma, divide entre 3 y redondea
      return 0;
    }

    function estado(calificacion) {
      // TODO: "Aprobado" con 6 o más, "Reprobado" con menos
      return "";
    }

    console.log(promedio(8, 9, 10) + " " + estado(promedio(8, 9, 10)));
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Calificación final</title>
</head>
<body>
  <h1>Calificación final</h1>
  <script>
    function promedio(a, b, c) {
      return Math.round((a + b + c) / 3);
    }

    function estado(calificacion) {
      if (calificacion >= 6) {
        return "Aprobado";
      }
      return "Reprobado";
    }

    console.log(promedio(8, 9, 10) + " " + estado(promedio(8, 9, 10)));
  </script>
</body>
</html>`,
        hints: [
          "¿Qué pasa si escribes `a + b + c / 3` sin paréntesis?",
          "Primero suma entre paréntesis, luego divide: `(a + b + c) / 3`, y envuelve todo en `Math.round(...)`.",
          "En `estado`, compara con `>=` para que el 6 también apruebe.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: `print(promedio(8, 9, 10));
print(estado(9));`,
            expectedStdout: "9\nAprobado\n",
            visible: true,
            description: "Promedio exacto y aprobado",
          },
          {
            stdin: `print(promedio(7, 8, 8));
print(promedio(5, 6, 6));`,
            expectedStdout: "8\n6\n",
            visible: false,
            description: "Promedios que se redondean hacia arriba",
          },
          {
            stdin: `print(estado(6));
print(estado(5));
print(estado(promedio(5, 5, 6)));`,
            expectedStdout: "Aprobado\nReprobado\nReprobado\n",
            visible: false,
            description: "El 6 aprueba y el 5 no",
          },
        ],
      },
    },
  ],
});
