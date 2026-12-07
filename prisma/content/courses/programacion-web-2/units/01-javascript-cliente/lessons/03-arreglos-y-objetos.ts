import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "arreglos-y-objetos",
  title: "Arreglos y objetos",
  description:
    "Guarda listas en arreglos y registros en objetos; recórrelos con for...of y conviértelos a texto con JSON.stringify.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Listas y registros

Un **arreglo** guarda valores en orden; un **objeto** agrupa datos con nombre:

\`\`\`js
const materias = ["Cálculo", "Web II"];   // índice 0, 1
materias.push("Inglés");                   // agrega al final
materias.length;                           // 3

const alumno = { nombre: "Ana", grupo: "5A" };
alumno.nombre;          // "Ana"
alumno.promedio = 93;   // agrega o cambia una propiedad
\`\`\`

Casi todo lo que llega de un servidor es un **arreglo de objetos**: \`[{ nombre: "Ana" }, { nombre: "Luis" }]\`.

Para recorrer un arreglo usa \`for (const x of arreglo)\`. Y para ver un objeto completo en la consola, \`JSON.stringify(objeto)\`.

> \`const\` protege la **variable**, no el contenido: puedes hacer \`push\` a un arreglo declarado con \`const\`.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Arreglos y objetos</title>
</head>
<body>
  <script>
    const materias = ["Cálculo", "Web II", "Inglés"];
    materias.push("Bases de datos");
    console.log(materias.length);
    console.log(materias[0] + " y " + materias[materias.length - 1]);

    const alumno = { nombre: "Ana", grupo: "5A", promedio: 91 };
    alumno.promedio = 93;
    console.log(alumno.nombre + " (" + alumno.grupo + "): " + alumno.promedio);

    for (const materia of materias) {
      console.log("- " + materia);
    }
    console.log(JSON.stringify(alumno));
  </script>
</body>
</html>`,
      explanation:
        "El último elemento está en `length - 1`. `JSON.stringify` convierte el objeto a texto con el mismo formato que usan las APIs.",
      runnable: true,
      expectedOutput: `4
Cálculo y Bases de datos
Ana (5A): 93
- Cálculo
- Web II
- Inglés
- Bases de datos
{"nombre":"Ana","grupo":"5A","promedio":93}`,
    },
    {
      type: "quiz",
      question:
        "Si `const lista = [10, 20, 30];`, ¿qué vale `lista[3]`?",
      options: ["30", "`undefined`", "Lanza un error", "0"],
      correctIndex: 1,
      feedbackPerOption: [
        "30 está en el índice 2: los índices empiezan en 0.",
        "",
        "JavaScript no lanza error al leer fuera del arreglo: regresa `undefined`.",
        "No existe ese elemento; no se rellena con ceros.",
      ],
      explanation:
        "Los índices van de 0 a `length - 1`. Leer fuera de ese rango da `undefined`, un error silencioso que conviene detectar con `console.log`.",
    },
    {
      type: "fill_blank",
      prompt:
        "Agrega el producto al carrito, imprime cuántos elementos tiene (`1`) y el nombre del primero (`USB`).",
      template: `const producto = { nombre: "USB", precio: 120 };
const carrito = [];
carrito.{{0}}(producto);
console.log(carrito.{{1}});
console.log(carrito[0].{{2}});`,
      blanks: [{ answer: "push" }, { answer: "length" }, { answer: "nombre" }],
      explanation:
        "`push` agrega al final, `length` cuenta y `carrito[0].nombre` lee la propiedad del primer objeto.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada expresión con lo que hace.",
      pairs: [
        { left: "arr.length", right: "Número de elementos" },
        { left: "arr[0]", right: "Primer elemento" },
        { left: "obj.clave", right: "Lee una propiedad del objeto" },
        { left: "arr.push(x)", right: "Agrega x al final" },
        { left: "JSON.stringify(obj)", right: "Convierte el objeto a texto" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Resumen de un alumno

Declara la función:

\`\`\`js
function resumenAlumno(alumno)
\`\`\`

\`alumno\` es un objeto como \`{ nombre: "Ana", calificaciones: [80, 95, 70] }\`. Regresa un texto con el nombre, cuántas calificaciones tiene entre paréntesis y la más alta:

\`\`\`
Ana (3) mejor: 95
\`\`\`

Si el arreglo está **vacío**, regresa \`"<nombre> (0) sin calificaciones"\`, por ejemplo \`Iker (0) sin calificaciones\`.

La comprobación llama \`print(resumenAlumno({ ... }))\` con alumnos distintos.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Resumen</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <h1>Control escolar</h1>
  <script>
    function resumenAlumno(alumno) {
      // TODO: usa alumno.nombre y alumno.calificaciones
      return "";
    }

    console.log(resumenAlumno({ nombre: "Ana", calificaciones: [80, 95, 70] }));
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Resumen</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <h1>Control escolar</h1>
  <script>
    function resumenAlumno(alumno) {
      const califs = alumno.calificaciones;
      if (califs.length === 0) {
        return alumno.nombre + " (0) sin calificaciones";
      }
      let mejor = califs[0];
      for (const c of califs) {
        if (c > mejor) {
          mejor = c;
        }
      }
      return alumno.nombre + " (" + califs.length + ") mejor: " + mejor;
    }

    console.log(resumenAlumno({ nombre: "Ana", calificaciones: [80, 95, 70] }));
  </script>
</body>
</html>`,
        hints: [
          "¿Con qué propiedad sabes cuántas calificaciones hay?",
          "Empieza con `let mejor = califs[0];` y recorre con `for...of` quedándote con la mayor.",
          "Revisa primero el caso `califs.length === 0`: si no, `califs[0]` sería `undefined`.",
        ],
        difficulty: "easy",
        xpReward: 24,
        testCases: [
          {
            stdin: `print(resumenAlumno({ nombre: "Ana", calificaciones: [80, 95, 70] }));`,
            expectedStdout: "Ana (3) mejor: 95\n",
            visible: true,
            description: "Tres calificaciones",
          },
          {
            stdin: `print(resumenAlumno({ nombre: "Luis", calificaciones: [100] }));`,
            expectedStdout: "Luis (1) mejor: 100\n",
            description: "Una sola calificación",
          },
          {
            stdin: `print(resumenAlumno({ nombre: "Sofía", calificaciones: [60, 60, 85, 72] }));
print(resumenAlumno({ nombre: "Iker", calificaciones: [] }));`,
            expectedStdout: "Sofía (4) mejor: 85\nIker (0) sin calificaciones\n",
            description: "Repetidas y arreglo vacío",
          },
        ],
      },
    },
  ],
});
