import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "crear-insertar-eliminar",
  title: "Crear, insertar y eliminar elementos",
  description:
    "Construye elementos nuevos con createElement, colócalos con appendChild/prepend y quítalos con remove.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Elementos que no estaban en el HTML

Crear un elemento tiene tres pasos:

\`\`\`js
const li = document.createElement("li");   // 1. crear (todavía no se ve)
li.textContent = "Nueva tarea";             // 2. configurar
document.querySelector("#tareas").appendChild(li);  // 3. insertar
\`\`\`

- \`appendChild(nodo)\` / \`append(nodo)\`: al **final** del padre.
- \`prepend(nodo)\`: al **inicio**.
- \`elemento.remove()\`: lo quita del documento.
- \`padre.children\`: los hijos elemento de un nodo (tiene \`length\`).

Mientras no insertes el elemento, existe sólo en memoria: no aparece en la página.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Crear</title>
</head>
<body>
  <ul id="lista">
    <li>Uno</li>
  </ul>
  <script>
    const lista = document.querySelector("#lista");

    const nuevo = document.createElement("li");
    nuevo.textContent = "Dos";
    nuevo.classList.add("nuevo");
    lista.appendChild(nuevo);

    const inicio = document.createElement("li");
    inicio.textContent = "Cero";
    lista.prepend(inicio);

    console.log(lista.children.length);
    lista.querySelectorAll("li").forEach((li) => console.log(li.textContent));

    lista.querySelector(".nuevo").remove();
    console.log(lista.children.length);
  </script>
</body>
</html>`,
      explanation:
        "`prepend` dejó \"Cero\" antes de \"Uno\" y `appendChild` dejó \"Dos\" al final. Al final se elimina el elemento con clase `nuevo` y quedan dos hijos.",
      runnable: true,
      expectedOutput: `3
Cero
Uno
Dos
2`,
    },
    {
      type: "quiz",
      question:
        "Escribes `const p = document.createElement(\"p\"); p.textContent = \"Hola\";` y nada más. ¿Qué pasa en la página?",
      options: [
        "Aparece \"Hola\" al final del body.",
        "Nada: el párrafo existe en memoria pero nunca se insertó.",
        "Aparece \"Hola\" al inicio del body.",
        "Lanza un error porque el párrafo no tiene padre.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "`createElement` no inserta nada por sí solo.",
        "",
        "Tampoco: falta `appendChild`, `append` o `prepend`.",
        "Es válido tener elementos sueltos; simplemente no se ven.",
      ],
      explanation:
        "Siempre necesitas el paso 3: insertar el elemento en algún padre que ya esté en el documento.",
    },
    {
      type: "code_completion",
      prompt:
        "Ordena la función que agrega una tarea a `#tareas` y la llamada que la usa.",
      lines: [
        "function agregar(texto) {",
        "  const li = document.createElement(\"li\");",
        "  li.textContent = texto;",
        "  document.querySelector(\"#tareas\").appendChild(li);",
        "}",
        "agregar(\"Repasar DOM\");",
      ],
    },
    {
      type: "fill_blank",
      prompt:
        "Crea un párrafo, insértalo al final de `#avisos` y elimina el elemento `#viejo`.",
      template: `const aviso = document.{{0}}("p");
aviso.textContent = "Nuevo aviso";
document.querySelector("#avisos").{{1}}(aviso);
document.querySelector("#viejo").{{2}}();`,
      blanks: [
        { answer: "createElement" },
        { answer: "appendChild", pattern: "appendChild|append" },
        { answer: "remove" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tablero de avisos

La página tiene una lista vacía \`<ul id="avisos">\`. Declara:

1. \`function agregarAviso(texto)\`: crea un \`<li>\` con ese texto y lo agrega **al final** de \`#avisos\`. Usa \`textContent\`: si el texto trae \`<b>\`, debe verse tal cual, sin crear etiquetas.
2. \`function quitarPrimero()\`: elimina el **primer** \`<li>\` de \`#avisos\`. Si la lista está vacía, no hace nada (y no lanza error).

La comprobación llama tus funciones varias veces. Por ejemplo:

\`\`\`js
agregarAviso("Junta de padres");
agregarAviso("Entrega de boletas");
print(cuenta("#avisos li"));                       // 2
quitarPrimero();
print(textos("#avisos li").join(" | "));           // Entrega de boletas
\`\`\``,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Avisos</title>
  <style>
    body { font-family: sans-serif; }
    #avisos li { padding: 4px 0; }
  </style>
</head>
<body>
  <h1>Avisos del plantel</h1>
  <ul id="avisos"></ul>
  <script>
    function agregarAviso(texto) {
      // TODO: createElement, textContent, appendChild
    }

    function quitarPrimero() {
      // TODO: busca el primer li; si existe, remove()
    }
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Avisos</title>
  <style>
    body { font-family: sans-serif; }
    #avisos li { padding: 4px 0; }
  </style>
</head>
<body>
  <h1>Avisos del plantel</h1>
  <ul id="avisos"></ul>
  <script>
    function agregarAviso(texto) {
      const li = document.createElement("li");
      li.textContent = texto;
      document.querySelector("#avisos").appendChild(li);
    }

    function quitarPrimero() {
      const primero = document.querySelector("#avisos li");
      if (primero) {
        primero.remove();
      }
    }

    agregarAviso("Bienvenidos al semestre");
    quitarPrimero();
  </script>
</body>
</html>`,
        hints: [
          "¿Qué regresa `querySelector` cuando la lista está vacía?",
          "Guarda `const primero = document.querySelector(\"#avisos li\");` y sólo llama `remove()` si no es `null`.",
          "Para que `<b>` se vea literal, asigna con `textContent`, nunca con `innerHTML`.",
        ],
        difficulty: "easy",
        xpReward: 24,
        testCases: [
          {
            stdin: `agregarAviso("Junta de padres");
agregarAviso("Entrega de boletas");
print(cuenta("#avisos li"));
quitarPrimero();
print(textos("#avisos li").join(" | "));`,
            expectedStdout: "2\nEntrega de boletas\n",
            visible: true,
            description: "Agregar dos y quitar uno",
          },
          {
            stdin: `agregarAviso("Suspensión de clases");
agregarAviso("Feria de ciencias");
agregarAviso("Torneo de futbol");
quitarPrimero();
quitarPrimero();
print(cuenta("#avisos li"));
print(textos("#avisos li").join(" | "));`,
            expectedStdout: "1\nTorneo de futbol\n",
            description: "Tres avisos, quitar dos",
          },
          {
            stdin: `quitarPrimero();
print(cuenta("#avisos li"));
agregarAviso("<b>Hola</b>");
print(texto("#avisos li"));
print(cuenta("#avisos b"));`,
            expectedStdout: "0\n<b>Hola</b>\n0\n",
            description: "Lista vacía y texto con etiquetas",
          },
        ],
      },
    },
  ],
});
