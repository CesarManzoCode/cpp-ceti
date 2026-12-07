import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "map-filter-reduce",
  title: "map, filter, reduce y find",
  description:
    "Transforma, filtra, acumula y busca en arreglos de objetos sin ciclos manuales, y depura los pasos intermedios con console.log.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Cuatro métodos que usarás todo el curso

Todos reciben una función flecha y **no modifican** el arreglo original:

| Método | Regresa | Ejemplo |
| --- | --- | --- |
| \`map\` | un arreglo **transformado** (mismo tamaño) | \`precios.map((p) => p * 1.16)\` |
| \`filter\` | los elementos que **cumplen** | \`productos.filter((p) => p.stock > 0)\` |
| \`reduce\` | **un** valor acumulado | \`nums.reduce((suma, n) => suma + n, 0)\` |
| \`find\` | el **primer** elemento que cumple, o \`undefined\` | \`alumnos.find((a) => a.id === 7)\` |

En \`reduce\`, el segundo argumento (\`0\`) es el valor inicial del acumulador: si lo olvidas con un arreglo vacío, obtienes un error.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Cafetería</title>
</head>
<body>
  <script>
    const productos = [
      { nombre: "Torta", precio: 45, stock: 8 },
      { nombre: "Agua", precio: 15, stock: 0 },
      { nombre: "Jugo", precio: 22, stock: 5 }
    ];
    const nombres = productos.map((p) => p.nombre);
    const disponibles = productos.filter((p) => p.stock > 0);
    const valor = productos.reduce((suma, p) => suma + p.precio * p.stock, 0);
    const caro = productos.find((p) => p.precio > 40);

    console.log(nombres.join(", "));
    console.log(disponibles.length);
    console.log(valor);
    console.log(caro.nombre);
    console.log(productos.find((p) => p.precio > 100));
  </script>
</body>
</html>`,
      explanation:
        "El valor del inventario es 45·8 + 15·0 + 22·5 = 470. `join(\", \")` une un arreglo en un texto. `find` regresa `undefined` cuando nada cumple.",
      runnable: true,
      expectedOutput: `Torta, Agua, Jugo
2
470
Torta
undefined`,
    },
    {
      type: "quiz",
      question:
        "Tienes `const ventas = [120, 80, 45]`. ¿Qué método usas para obtener el total vendido?",
      options: ["`map`", "`filter`", "`reduce`", "`find`"],
      correctIndex: 2,
      feedbackPerOption: [
        "`map` regresa otro arreglo del mismo tamaño, no un total.",
        "`filter` se queda con algunos elementos; no los suma.",
        "",
        "`find` regresa un solo elemento que cumple una condición.",
      ],
      explanation:
        "`ventas.reduce((total, v) => total + v, 0)` acumula todo en un solo número: 245.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: `aprobadas` contiene las calificaciones de 70 o más, `conPunto` suma un punto a cada una y `suma` acumula todas empezando en cero.",
      template: `const califs = [90, 65, 78, 50];
const aprobadas = califs.{{0}}((c) => c >= 70);
const conPunto = califs.{{1}}((c) => c + 1);
const suma = califs.{{2}}((acc, c) => acc + c, {{3}});`,
      blanks: [
        { answer: "filter" },
        { answer: "map" },
        { answer: "reduce" },
        { answer: "0" },
      ],
    },
    {
      type: "theory",
      markdown: `# Depura paso a paso con console.log

Cuando una cadena de métodos da un resultado raro, **imprime cada paso**:

\`\`\`js
const disponibles = productos.filter((p) => p.stock > 0);
console.log("disponibles:", disponibles.length);
console.log(JSON.stringify(disponibles[0]));
\`\`\`

- Pon una etiqueta (\`"disponibles:"\`) para saber qué línea imprimió qué.
- Usa \`JSON.stringify\` para ver un objeto completo.
- Cuando el programa funcione, **borra** los \`console.log\` de depuración.`,
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Inventario de la papelería

Cada producto es un objeto \`{ clave, nombre, precio, stock }\`. Declara tres funciones:

1. \`function nombresDisponibles(productos)\` → **arreglo** con los nombres de los productos con \`stock > 0\`, en el mismo orden.
2. \`function valorInventario(productos)\` → número: la suma de \`precio * stock\` (0 si no hay productos).
3. \`function buscarPorClave(productos, clave)\` → el **nombre** del producto con esa clave, o el texto \`"No encontrado"\`.

La comprobación llama tus funciones con listas distintas, por ejemplo:

\`\`\`js
print("[" + nombresDisponibles(lista).join(", ") + "]");
print(valorInventario(lista));
print(buscarPorClave(lista, "P2"));
\`\`\`

Con la lista del ejemplo del editor debe imprimir:

\`\`\`
[Cuaderno, Regla]
410
Lápiz
\`\`\``,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Inventario</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <h1>Inventario</h1>
  <script>
    function nombresDisponibles(productos) {
      // TODO: filter + map
      return [];
    }

    function valorInventario(productos) {
      // TODO: reduce
      return 0;
    }

    function buscarPorClave(productos, clave) {
      // TODO: find
      return "No encontrado";
    }

    const lista = [
      { clave: "P1", nombre: "Cuaderno", precio: 35, stock: 10 },
      { clave: "P2", nombre: "Lápiz", precio: 8, stock: 0 },
      { clave: "P3", nombre: "Regla", precio: 15, stock: 4 }
    ];
    console.log(nombresDisponibles(lista).join(", "));
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Inventario</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <h1>Inventario</h1>
  <script>
    function nombresDisponibles(productos) {
      return productos
        .filter((p) => p.stock > 0)
        .map((p) => p.nombre);
    }

    function valorInventario(productos) {
      return productos.reduce((suma, p) => suma + p.precio * p.stock, 0);
    }

    function buscarPorClave(productos, clave) {
      const encontrado = productos.find((p) => p.clave === clave);
      return encontrado ? encontrado.nombre : "No encontrado";
    }

    const lista = [
      { clave: "P1", nombre: "Cuaderno", precio: 35, stock: 10 },
      { clave: "P2", nombre: "Lápiz", precio: 8, stock: 0 },
      { clave: "P3", nombre: "Regla", precio: 15, stock: 4 }
    ];
    console.log(nombresDisponibles(lista).join(", "));
  </script>
</body>
</html>`,
        hints: [
          "¿Qué método te deja sólo los productos con existencias, y cuál convierte cada producto en su nombre?",
          "Encadena: `productos.filter(...).map(...)`. Para el valor: `reduce((suma, p) => suma + p.precio * p.stock, 0)`.",
          "`find` regresa `undefined` si no hay coincidencia: revisa eso antes de leer `.nombre`.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: `var lista = [
  { clave: "P1", nombre: "Cuaderno", precio: 35, stock: 10 },
  { clave: "P2", nombre: "Lápiz", precio: 8, stock: 0 },
  { clave: "P3", nombre: "Regla", precio: 15, stock: 4 }
];
print("[" + nombresDisponibles(lista).join(", ") + "]");
print(valorInventario(lista));
print(buscarPorClave(lista, "P2"));`,
            expectedStdout: "[Cuaderno, Regla]\n410\nLápiz\n",
            visible: true,
            description: "Lista de la papelería",
          },
          {
            stdin: `var lista = [
  { clave: "A", nombre: "Cable", precio: 120, stock: 2 },
  { clave: "B", nombre: "Mouse", precio: 250, stock: 1 }
];
print("[" + nombresDisponibles(lista).join(", ") + "]");
print(valorInventario(lista));
print(buscarPorClave(lista, "Z"));`,
            expectedStdout: "[Cable, Mouse]\n490\nNo encontrado\n",
            description: "Otra lista y una clave inexistente",
          },
          {
            stdin: `print("[" + nombresDisponibles([]).join(", ") + "]");
print(valorInventario([]));
print(buscarPorClave([], "P1"));`,
            expectedStdout: "[]\n0\nNo encontrado\n",
            description: "Inventario vacío",
          },
        ],
      },
    },
  ],
});
