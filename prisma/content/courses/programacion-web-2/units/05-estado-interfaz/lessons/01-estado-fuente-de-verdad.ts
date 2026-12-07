import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "estado-fuente-de-verdad",
  title: "El estado como fuente de verdad",
  description:
    "Guarda los datos en JavaScript y pinta la interfaz a partir de ellos con una sola función render.",
  estimatedMinutes: 15,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Datos primero, pantalla después

Cuando una página crece, leer y escribir el DOM por todos lados se vuelve un caos: ¿cuántos artículos hay, los que dice el \`<ul>\` o los que dice el contador?

La solución: el **estado**. Un arreglo u objeto en JavaScript es la **única fuente de verdad**, y una función \`render()\` dibuja la interfaz a partir de él.

\`\`\`text
evento  →  cambia el estado  →  render()
\`\`\`

\`\`\`js
const estado = { articulos: [] };

function render() {
  // vacía y vuelve a pintar TODO a partir de estado.articulos
}

boton.addEventListener("click", () => {
  estado.articulos.push(campo.value.trim());   // 1. cambia el estado
  render();                                     // 2. vuelve a pintar
});
\`\`\`

Nunca leas los datos "de regreso" del DOM: el DOM es sólo un reflejo del estado.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Estado</title>
</head>
<body>
  <ul id="lista"></ul>
  <p id="total"></p>
  <script>
    const estado = { articulos: ["Leche", "Pan"] };

    function render() {
      const ul = document.querySelector("#lista");
      ul.innerHTML = "";
      estado.articulos.forEach((a) => {
        const li = document.createElement("li");
        li.textContent = a;
        ul.appendChild(li);
      });
      document.querySelector("#total").textContent = estado.articulos.length + " artículos";
    }

    function agregar(nombre) {
      estado.articulos.push(nombre);
      render();
    }

    render();
    agregar("Huevo");
    console.log(document.querySelector("#total").textContent);
    console.log(document.querySelectorAll("#lista li").length);
  </script>
</body>
</html>`,
      explanation:
        "`agregar` no toca el DOM directamente: cambia el arreglo y llama a `render`, que pinta la lista y el contador desde la misma fuente. Nunca pueden quedar desincronizados.",
      runnable: true,
      expectedOutput: `3 artículos
3`,
    },
    {
      type: "quiz",
      question:
        "En una app con estado, ¿dónde está la respuesta correcta a \"¿cuántos artículos hay?\"",
      options: [
        "En `document.querySelectorAll(\"li\").length`.",
        "En el texto del contador `#total`.",
        "En `estado.articulos.length`.",
        "En `localStorage`.",
      ],
      correctIndex: 2,
      feedbackPerOption: [
        "El DOM es un reflejo; puede estar a medio pintar o filtrado.",
        "Es sólo lo que se mostró la última vez.",
        "",
        "`localStorage` es una copia guardada, no la fuente de verdad mientras la app corre.",
      ],
      explanation: "El estado manda; la interfaz se deriva de él con `render()`.",
    },
    {
      type: "code_completion",
      prompt: "Ordena el listener que sigue el flujo evento → estado → render.",
      lines: [
        "boton.addEventListener(\"click\", () => {",
        "  const nombre = campo.value.trim();",
        "  if (nombre === \"\") return;",
        "  estado.articulos.push(nombre);",
        "  render();",
        "});",
      ],
    },
    {
      type: "fill_blank",
      prompt:
        "Completa `quitar`: elimina 1 elemento del arreglo en la posición `indice` y vuelve a pintar.",
      template: `function quitar(indice) {
  estado.articulos.{{0}}(indice, 1);
  {{1}}();
}`,
      blanks: [{ answer: "splice" }, { answer: "render" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Lista de compras

La página tiene \`<input id="nuevo">\`, el botón \`#agregar\`, \`<ul id="lista">\`, \`<p id="total">\` y \`<p id="aviso">\`.

Usa un arreglo como estado y una función \`render()\`. Al hacer clic en \`#agregar\`:

1. Toma el texto de \`#nuevo\` sin espacios al inicio y al final.
2. Si está vacío: \`#aviso\` = \`Escribe un artículo\` y no agrega nada.
3. Si ya está en la lista (sin importar mayúsculas): \`#aviso\` = \`Ya está en la lista\` y no agrega nada.
4. Si no: lo agrega al estado, vacía \`#nuevo\`, deja \`#aviso\` vacío y llama a \`render()\`.

\`render()\` pinta un \`<li>\` por artículo (en el orden en que se agregaron) y escribe en \`#total\`: \`Artículos: N\`. Al cargar la página la lista está vacía y \`#total\` dice \`Artículos: 0\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Lista de compras</title>
  <style>
    body { font-family: sans-serif; }
    #aviso { color: #b91c1c; }
  </style>
</head>
<body>
  <h1>Lista de compras</h1>
  <label for="nuevo">Artículo</label>
  <input id="nuevo">
  <button id="agregar" type="button">Agregar</button>
  <p id="aviso" role="status"></p>
  <ul id="lista"></ul>
  <p id="total"></p>
  <script>
    const articulos = [];

    function render() {
      // TODO: pinta #lista y #total desde articulos
    }

    document.querySelector("#agregar").addEventListener("click", () => {
      // TODO: validar, cambiar el estado y render()
    });

    render();
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Lista de compras</title>
  <style>
    body { font-family: sans-serif; }
    #aviso { color: #b91c1c; }
  </style>
</head>
<body>
  <h1>Lista de compras</h1>
  <label for="nuevo">Artículo</label>
  <input id="nuevo">
  <button id="agregar" type="button">Agregar</button>
  <p id="aviso" role="status"></p>
  <ul id="lista"></ul>
  <p id="total"></p>
  <script>
    const articulos = [];

    function render() {
      const ul = document.querySelector("#lista");
      ul.innerHTML = "";
      articulos.forEach((a) => {
        const li = document.createElement("li");
        li.textContent = a;
        ul.appendChild(li);
      });
      document.querySelector("#total").textContent = "Artículos: " + articulos.length;
    }

    document.querySelector("#agregar").addEventListener("click", () => {
      const campo = document.querySelector("#nuevo");
      const aviso = document.querySelector("#aviso");
      const nombre = campo.value.trim();
      if (nombre === "") {
        aviso.textContent = "Escribe un artículo";
        return;
      }
      const repetido = articulos.some((a) => a.toLowerCase() === nombre.toLowerCase());
      if (repetido) {
        aviso.textContent = "Ya está en la lista";
        return;
      }
      articulos.push(nombre);
      campo.value = "";
      aviso.textContent = "";
      render();
    });

    render();
  </script>
</body>
</html>`,
        hints: [
          "¿Qué método de arreglos te dice si **alguno** de los elementos cumple una condición?",
          "`articulos.some((a) => a.toLowerCase() === nombre.toLowerCase())`.",
          "El listener sólo cambia el arreglo; `render()` se encarga de la lista y del total.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: `escribir("#nuevo", "Leche");
click("#agregar");
escribir("#nuevo", "Pan");
click("#agregar");
print(textos("#lista li").join(" | "));
print(texto("#total"));
print("[" + valor("#nuevo") + "]");`,
            expectedStdout: "Leche | Pan\nArtículos: 2\n[]\n",
            visible: true,
            description: "Agregar dos artículos",
          },
          {
            stdin: `print(texto("#total"));
escribir("#nuevo", "   ");
click("#agregar");
print(cuenta("#lista li"));
print(texto("#aviso"));
escribir("#nuevo", "Tortillas");
click("#agregar");
print(texto("#total"));
print("[" + texto("#aviso") + "]");`,
            expectedStdout:
              "Artículos: 0\n0\nEscribe un artículo\nArtículos: 1\n[]\n",
            description: "Vacío y luego uno válido",
          },
          {
            stdin: `escribir("#nuevo", "Leche");
click("#agregar");
escribir("#nuevo", "LECHE");
click("#agregar");
print(texto("#aviso"));
print(texto("#total"));
escribir("#nuevo", "Huevo");
click("#agregar");
print(textos("#lista li").join(" | "));`,
            expectedStdout: "Ya está en la lista\nArtículos: 1\nLeche | Huevo\n",
            description: "Repetido sin importar mayúsculas",
          },
        ],
      },
    },
  ],
});
