import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "web2-js-convertir-calificacion",
    title: "Convertir una calificación",
    description: "Valida un texto antes de tratarlo como número.",
    prompt: `## Convertir una calificación

Declara \`function convertirCalificacion(texto)\`. Recibe lo que el usuario escribió en un campo y regresa:

- \`"Calificación: N"\` si el texto (sin espacios al inicio ni al final) es un número entre 0 y 100, inclusive. \`N\` es el número tal cual (\`"8.5"\` → \`Calificación: 8.5\`).
- \`"Inválida"\` si el texto está vacío, no es número, o está fuera del rango.

Ojo: \`Number("")\` vale \`0\`, pero un texto vacío es **inválido**.

La comprobación imprime varios casos, por ejemplo:

\`\`\`js
print(convertirCalificacion("85"));   // Calificación: 85
print(convertirCalificacion("abc"));  // Inválida
\`\`\``,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Calificación</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <script>
    function convertirCalificacion(texto) {
      // TODO: trim, vacío, Number, NaN y rango 0-100
      return "Inválida";
    }
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Calificación</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <script>
    function convertirCalificacion(texto) {
      const limpio = texto.trim();
      if (limpio === "") {
        return "Inválida";
      }
      const n = Number(limpio);
      if (Number.isNaN(n) || n < 0 || n > 100) {
        return "Inválida";
      }
      return "Calificación: " + n;
    }
  </script>
</body>
</html>`,
    hints: [
      "¿Qué regresa `Number(\"abc\")` y cómo lo detectas?",
      "Usa `Number.isNaN(n)` y compara el rango con `n < 0 || n > 100`.",
      "Revisa el texto vacío ANTES de convertir: `texto.trim() === \"\"`.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: `print(convertirCalificacion("85"));
print(convertirCalificacion("abc"));`,
        expectedStdout: "Calificación: 85\nInválida\n",
        visible: true,
        description: "Un número y un texto",
      },
      {
        stdin: `print(convertirCalificacion("100"));
print(convertirCalificacion("-5"));
print(convertirCalificacion("0"));`,
        expectedStdout: "Calificación: 100\nInválida\nCalificación: 0\n",
        description: "Límites del rango",
      },
      {
        stdin: `print(convertirCalificacion(""));
print(convertirCalificacion("101"));
print(convertirCalificacion(" 72 "));`,
        expectedStdout: "Inválida\nInválida\nCalificación: 72\n",
        description: "Vacío, fuera de rango y con espacios",
      },
    ],
  },
  {
    slug: "web2-js-total-carrito",
    title: "Total del carrito",
    description: "Acumula importes y piezas de un arreglo de objetos con reduce.",
    prompt: `## Total del carrito

Cada artículo del carrito es \`{ nombre, precio, cantidad }\`. Declara:

1. \`function totalCarrito(carrito)\` → número: suma de \`precio * cantidad\`.
2. \`function resumenCarrito(carrito)\` → texto con el formato exacto:

\`\`\`
Piezas: 6 | Total: $120.00
\`\`\`

(\`Piezas\` es la suma de las cantidades; el total va con dos decimales.)

Un carrito vacío da \`0\` y \`Piezas: 0 | Total: $0.00\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Carrito</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <script>
    function totalCarrito(carrito) {
      // TODO
      return 0;
    }

    function resumenCarrito(carrito) {
      // TODO
      return "";
    }
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Carrito</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <script>
    function totalCarrito(carrito) {
      return carrito.reduce((total, a) => total + a.precio * a.cantidad, 0);
    }

    function resumenCarrito(carrito) {
      const piezas = carrito.reduce((suma, a) => suma + a.cantidad, 0);
      return "Piezas: " + piezas + " | Total: $" + totalCarrito(carrito).toFixed(2);
    }
  </script>
</body>
</html>`,
    hints: [
      "¿Qué valor inicial necesita `reduce` para que un carrito vacío dé 0?",
      "Puedes reutilizar `totalCarrito` dentro de `resumenCarrito`.",
      "Los dos decimales salen con `.toFixed(2)`.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: `var c = [
  { nombre: "Cuaderno", precio: 35, cantidad: 2 },
  { nombre: "Pluma", precio: 12.5, cantidad: 4 }
];
print(totalCarrito(c));
print(resumenCarrito(c));`,
        expectedStdout: "120\nPiezas: 6 | Total: $120.00\n",
        visible: true,
        description: "Dos artículos",
      },
      {
        stdin: `print(totalCarrito([]));
print(resumenCarrito([]));`,
        expectedStdout: "0\nPiezas: 0 | Total: $0.00\n",
        description: "Carrito vacío",
      },
      {
        stdin: `var c = [{ nombre: "Bata", precio: 289.9, cantidad: 1 }];
print(totalCarrito(c));
print(resumenCarrito(c));`,
        expectedStdout: "289.9\nPiezas: 1 | Total: $289.90\n",
        description: "Un artículo con decimales",
      },
    ],
  },
  {
    slug: "web2-js-aprobados",
    title: "Aprobados y mejor alumno",
    description: "Combina filter, map y un recorrido para obtener reportes de un grupo.",
    prompt: `## Aprobados y mejor alumno

Cada alumno es \`{ nombre, calif }\`. Declara:

1. \`function aprobados(alumnos)\` → **arreglo** con los nombres de quienes tienen 70 o más, en el orden original.
2. \`function mejorAlumno(alumnos)\` → el nombre de quien tiene la calificación más alta (si hay empate, el **primero** de la lista). Si el arreglo está vacío regresa \`"Sin alumnos"\`.

La comprobación imprime, por ejemplo:

\`\`\`js
print("[" + aprobados(grupo).join(", ") + "]");   // [Ana, Caro]
print(mejorAlumno(grupo));                        // Caro
\`\`\``,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Aprobados</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <script>
    function aprobados(alumnos) {
      // TODO
      return [];
    }

    function mejorAlumno(alumnos) {
      // TODO
      return "Sin alumnos";
    }
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Aprobados</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <script>
    function aprobados(alumnos) {
      return alumnos.filter((a) => a.calif >= 70).map((a) => a.nombre);
    }

    function mejorAlumno(alumnos) {
      if (alumnos.length === 0) {
        return "Sin alumnos";
      }
      let mejor = alumnos[0];
      for (const a of alumnos) {
        if (a.calif > mejor.calif) {
          mejor = a;
        }
      }
      return mejor.nombre;
    }
  </script>
</body>
</html>`,
    hints: [
      "¿Qué dos métodos encadenas para pasar de alumnos a nombres de aprobados?",
      "Para el mejor, guarda el primer alumno y reemplázalo sólo si encuentras una calificación **mayor** (no mayor o igual).",
      "Revisa `alumnos.length === 0` antes de leer `alumnos[0]`.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: `var g = [
  { nombre: "Ana", calif: 88 },
  { nombre: "Beto", calif: 65 },
  { nombre: "Caro", calif: 93 }
];
print("[" + aprobados(g).join(", ") + "]");
print(mejorAlumno(g));`,
        expectedStdout: "[Ana, Caro]\nCaro\n",
        visible: true,
        description: "Grupo de tres",
      },
      {
        stdin: `var g = [
  { nombre: "Dani", calif: 70 },
  { nombre: "Eli", calif: 69 },
  { nombre: "Fer", calif: 70 }
];
print("[" + aprobados(g).join(", ") + "]");
print(mejorAlumno(g));`,
        expectedStdout: "[Dani, Fer]\nDani\n",
        description: "Límite de 70 y empate",
      },
      {
        stdin: `print("[" + aprobados([]).join(", ") + "]");
print(mejorAlumno([]));`,
        expectedStdout: "[]\nSin alumnos\n",
        description: "Grupo vacío",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
