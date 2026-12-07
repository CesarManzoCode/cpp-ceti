import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "pintar-lista",
  title: "Pintar una lista desde un arreglo",
  description:
    "Convierte un arreglo de objetos en elementos del DOM: vaciar el contenedor, recorrer y crear un elemento por dato.",
  estimatedMinutes: 15,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Datos → elementos

Casi toda interfaz web hace lo mismo: tiene un **arreglo de datos** y lo convierte en elementos. El patrón:

\`\`\`js
function pintar(lista) {
  const ul = document.querySelector("#alumnos");
  ul.innerHTML = "";                 // 1. vaciar lo anterior
  lista.forEach((a) => {             // 2. recorrer los datos
    const li = document.createElement("li");
    li.textContent = a.nombre;       // 3. un elemento por dato
    ul.appendChild(li);
  });
}
\`\`\`

- Vaciar con \`innerHTML = ""\` es seguro: no inserta texto del usuario.
- Si los datos cambian, **vuelves a llamar** \`pintar\` con el arreglo nuevo.
- Las reglas de presentación (p. ej. marcar reprobados) se deciden aquí, con clases.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Pintar</title>
  <style>
    .reprobado { color: #b91c1c; }
  </style>
</head>
<body>
  <ul id="alumnos"></ul>
  <script>
    const alumnos = [
      { nombre: "Ana", calif: 92 },
      { nombre: "Beto", calif: 64 },
      { nombre: "Caro", calif: 78 }
    ];

    function pintar(lista) {
      const ul = document.querySelector("#alumnos");
      ul.innerHTML = "";
      lista.forEach((a) => {
        const li = document.createElement("li");
        li.textContent = a.nombre + ": " + a.calif;
        if (a.calif < 70) {
          li.classList.add("reprobado");
        }
        ul.appendChild(li);
      });
    }

    pintar(alumnos);
    console.log(document.querySelectorAll("#alumnos li").length);
    console.log(document.querySelectorAll(".reprobado").length);

    pintar(alumnos.filter((a) => a.calif >= 70));
    console.log(document.querySelectorAll("#alumnos li").length);
  </script>
</body>
</html>`,
      explanation:
        "La segunda llamada pinta sólo a los aprobados. Como `pintar` vacía la lista primero, quedan 2 elementos y no 5.",
      runnable: true,
      expectedOutput: `3
1
2`,
    },
    {
      type: "quiz",
      question:
        "Tu función `pintar` no vacía el `<ul>` antes de recorrer el arreglo. ¿Qué pasa al llamarla dos veces con los mismos 3 datos?",
      options: [
        "Se ven 3 elementos.",
        "Se ven 6 elementos: los anteriores siguen ahí.",
        "Se ven 0 elementos.",
        "El navegador quita los duplicados solo.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Sólo si vaciaras la lista antes.",
        "",
        "No se borra nada: se agregan más.",
        "El DOM no sabe qué es un duplicado; agrega lo que le pidas.",
      ],
      explanation:
        "Por eso el primer paso del patrón es vaciar el contenedor (`innerHTML = \"\"` o `replaceChildren()`).",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: vacía `#lista`, crea un `<li>` por cada nombre y ponle el nombre como texto.",
      template: `function pintar(nombres) {
  const ul = document.querySelector("#lista");
  ul.{{0}} = "";
  for (const nombre of nombres) {
    const li = document.createElement("{{1}}");
    li.textContent = {{2}};
    ul.appendChild(li);
  }
}`,
      blanks: [
        { answer: "innerHTML", pattern: "innerHTML|textContent" },
        { answer: "li" },
        { answer: "nombre" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Menú de la cafetería

Declara \`function pintarProductos(productos)\`. Cada producto es \`{ nombre, precio, stock }\`. La función:

1. Vacía \`#catalogo\`.
2. Por cada producto agrega un \`<li>\` con el texto \`"<nombre>: $<precio>"\` (por ejemplo \`Torta: $45\`). Si \`stock\` es 0, el \`<li>\` lleva la clase \`agotado\`.
3. Escribe en \`#conteo\`: \`"N productos, M agotados"\`.

La comprobación llama \`pintarProductos\` con arreglos distintos, a veces dos veces seguidas. Con

\`\`\`js
[{ nombre: "Torta", precio: 45, stock: 8 },
 { nombre: "Agua", precio: 15, stock: 0 },
 { nombre: "Jugo", precio: 22, stock: 5 }]
\`\`\`

la página debe quedar con 3 \`<li>\`, uno con clase \`agotado\`, y \`#conteo\` = \`3 productos, 1 agotados\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Cafetería</title>
  <style>
    body { font-family: sans-serif; }
    .agotado { color: #9ca3af; text-decoration: line-through; }
  </style>
</head>
<body>
  <h1>Cafetería</h1>
  <ul id="catalogo"></ul>
  <p id="conteo"></p>
  <script>
    function pintarProductos(productos) {
      // TODO: vaciar, recorrer, crear li, marcar agotados y actualizar #conteo
    }

    pintarProductos([
      { nombre: "Torta", precio: 45, stock: 8 },
      { nombre: "Agua", precio: 15, stock: 0 },
      { nombre: "Jugo", precio: 22, stock: 5 }
    ]);
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Cafetería</title>
  <style>
    body { font-family: sans-serif; }
    .agotado { color: #9ca3af; text-decoration: line-through; }
  </style>
</head>
<body>
  <h1>Cafetería</h1>
  <ul id="catalogo"></ul>
  <p id="conteo"></p>
  <script>
    function pintarProductos(productos) {
      const ul = document.querySelector("#catalogo");
      ul.innerHTML = "";
      let agotados = 0;
      productos.forEach((p) => {
        const li = document.createElement("li");
        li.textContent = p.nombre + ": $" + p.precio;
        if (p.stock === 0) {
          li.classList.add("agotado");
          agotados = agotados + 1;
        }
        ul.appendChild(li);
      });
      document.querySelector("#conteo").textContent =
        productos.length + " productos, " + agotados + " agotados";
    }

    pintarProductos([
      { nombre: "Torta", precio: 45, stock: 8 },
      { nombre: "Agua", precio: 15, stock: 0 },
      { nombre: "Jugo", precio: 22, stock: 5 }
    ]);
  </script>
</body>
</html>`,
        hints: [
          "¿Qué tiene que pasar con los `<li>` de una llamada anterior antes de pintar los nuevos?",
          "Lleva un contador `agotados` que aumentas cuando `p.stock === 0`.",
          "El conteo total es `productos.length`; escríbelo al final, fuera del ciclo.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: `pintarProductos([
  { nombre: "Torta", precio: 45, stock: 8 },
  { nombre: "Agua", precio: 15, stock: 0 },
  { nombre: "Jugo", precio: 22, stock: 5 }
]);
print(cuenta("#catalogo li"));
print(textos("#catalogo li").join(" | "));
print(cuenta("#catalogo li.agotado"));
print(texto("#conteo"));`,
            expectedStdout:
              "3\nTorta: $45 | Agua: $15 | Jugo: $22\n1\n3 productos, 1 agotados\n",
            visible: true,
            description: "Menú con un producto agotado",
          },
          {
            stdin: `pintarProductos([
  { nombre: "Torta", precio: 45, stock: 8 },
  { nombre: "Agua", precio: 15, stock: 0 },
  { nombre: "Jugo", precio: 22, stock: 5 }
]);
pintarProductos([
  { nombre: "Café", precio: 30, stock: 0 },
  { nombre: "Té", precio: 25, stock: 0 }
]);
print(cuenta("#catalogo li"));
print(textos("#catalogo li").join(" | "));
print(cuenta("#catalogo li.agotado"));
print(texto("#conteo"));`,
            expectedStdout: "2\nCafé: $30 | Té: $25\n2\n2 productos, 2 agotados\n",
            description: "Repintar con otro arreglo",
          },
          {
            stdin: `pintarProductos([]);
print(cuenta("#catalogo li"));
print(texto("#conteo"));`,
            expectedStdout: "0\n0 productos, 0 agotados\n",
            description: "Sin productos",
          },
        ],
      },
    },
  ],
});
