import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "burbujeo-delegacion",
  title: "Burbujeo y delegación",
  description:
    "Aprovecha que los eventos suben por el árbol para atender muchos elementos —incluso los que se crean después— con un solo listener.",
  estimatedMinutes: 15,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Los eventos burbujean

Un clic en un \`<button>\` dentro de un \`<li>\` dentro de un \`<ul>\` no se queda en el botón: **sube** (burbujea) por todos sus ancestros: \`button → li → ul → body → html → document\`.

Eso permite la **delegación**: un solo listener en el contenedor atiende a todos sus hijos.

\`\`\`js
lista.addEventListener("click", (e) => {
  const boton = e.target.closest(".borrar");  // ¿el clic fue en un .borrar (o dentro)?
  if (!boton) return;                          // clic en otra parte: ignorar
  boton.closest("li").remove();
});
\`\`\`

- \`closest(selector)\` busca hacia arriba desde el elemento (incluido él mismo).
- Funciona con elementos **creados después**: el listener está en el padre, que ya existía.
- \`e.stopPropagation()\` detiene el burbujeo; úsalo poco.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Delegación</title>
</head>
<body>
  <ul id="lista">
    <li>Uno <button class="borrar">x</button></li>
  </ul>
  <script>
    const lista = document.querySelector("#lista");

    lista.addEventListener("click", (e) => {
      console.log("La lista escuchó un clic en: " + e.target.tagName);
      const boton = e.target.closest(".borrar");
      if (boton) {
        boton.closest("li").remove();
      }
    });
    document.body.addEventListener("click", () => {
      console.log("El body también lo escuchó");
    });

    const nuevo = document.createElement("li");
    nuevo.innerHTML = "Dos <button class='borrar'>x</button>";
    lista.appendChild(nuevo);

    nuevo.querySelector(".borrar").click();
    console.log(lista.children.length);
  </script>
</body>
</html>`,
      explanation:
        "El botón de \"Dos\" se creó DESPUÉS de registrar el listener y aun así funciona: el clic subió hasta `#lista`. Luego siguió subiendo hasta `body`.",
      runnable: true,
      expectedOutput: `La lista escuchó un clic en: BUTTON
El body también lo escuchó
1`,
    },
    {
      type: "quiz",
      question:
        "¿Por qué la delegación funciona con elementos que agregas después de cargar la página?",
      options: [
        "Porque el navegador vuelve a ejecutar todos los scripts al agregar un elemento.",
        "Porque el listener está en el contenedor, que ya existía, y el evento sube hasta él.",
        "Porque `closest` registra listeners nuevos automáticamente.",
        "No funciona: hay que registrar un listener por cada elemento nuevo.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Los scripts corren una sola vez.",
        "",
        "`closest` sólo busca hacia arriba; no registra nada.",
        "Precisamente la delegación evita eso.",
      ],
      explanation:
        "El evento nace en el hijo nuevo y burbujea hasta el padre que tiene el listener.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la delegación: busca el botón `.borrar` más cercano al clic y, si existe, elimina su `<li>`.",
      template: `document.querySelector("#tareas").addEventListener("click", (e) => {
  const boton = e.target.{{0}}(".borrar");
  if ({{1}}) {
    boton.closest("{{2}}").remove();
  }
});`,
      blanks: [{ answer: "closest" }, { answer: "boton" }, { answer: "li" }],
    },
    {
      type: "code_completion",
      prompt: "Ordena el listener delegado que marca como leído un aviso.",
      lines: [
        "avisos.addEventListener(\"click\", (e) => {",
        "  const boton = e.target.closest(\".leido\");",
        "  if (!boton) return;",
        "  boton.closest(\"li\").classList.add(\"visto\");",
        "});",
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Lista de tareas con delegación

\`#tareas\` tiene tres \`<li>\`, cada uno con un \`<span>\` (el texto) y un \`<button class="borrar">\`. Abajo está \`<p id="conteo">\`.

Registra **un solo** listener de clic en \`#tareas\` que:

1. Si el clic fue en un \`.borrar\`, elimina el \`<li>\` de ese botón.
2. Si el clic fue en otra parte (por ejemplo, en el texto), no hace nada.
3. Después de borrar, \`#conteo\` dice \`"N tareas"\` con las que quedan.

Además, al cargar la página \`#conteo\` debe decir \`3 tareas\`.

La comprobación **agrega tareas nuevas** con sus botones y les da clic: sólo funcionará si usas delegación.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Tareas</title>
  <style>
    body { font-family: sans-serif; }
    #tareas li { display: flex; gap: 8px; align-items: center; margin: 4px 0; }
  </style>
</head>
<body>
  <h1>Pendientes</h1>
  <ul id="tareas">
    <li><span>Estudiar DOM</span> <button class="borrar">Borrar</button></li>
    <li><span>Hacer la práctica</span> <button class="borrar">Borrar</button></li>
    <li><span>Repasar eventos</span> <button class="borrar">Borrar</button></li>
  </ul>
  <p id="conteo"></p>
  <script>
    const tareas = document.querySelector("#tareas");

    function actualizarConteo() {
      // TODO: cuenta los li de #tareas y escribe "N tareas"
    }

    // TODO: un solo listener de clic en #tareas

    actualizarConteo();
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Tareas</title>
  <style>
    body { font-family: sans-serif; }
    #tareas li { display: flex; gap: 8px; align-items: center; margin: 4px 0; }
  </style>
</head>
<body>
  <h1>Pendientes</h1>
  <ul id="tareas">
    <li><span>Estudiar DOM</span> <button class="borrar">Borrar</button></li>
    <li><span>Hacer la práctica</span> <button class="borrar">Borrar</button></li>
    <li><span>Repasar eventos</span> <button class="borrar">Borrar</button></li>
  </ul>
  <p id="conteo"></p>
  <script>
    const tareas = document.querySelector("#tareas");

    function actualizarConteo() {
      const n = tareas.querySelectorAll("li").length;
      document.querySelector("#conteo").textContent = n + " tareas";
    }

    tareas.addEventListener("click", (e) => {
      const boton = e.target.closest(".borrar");
      if (!boton) {
        return;
      }
      boton.closest("li").remove();
      actualizarConteo();
    });

    actualizarConteo();
  </script>
</body>
</html>`,
        hints: [
          "¿En qué elemento pones el listener para que también atienda a tareas creadas después?",
          "Usa `e.target.closest(\".borrar\")`; si da `null`, el clic no fue en un botón.",
          "Elimina con `boton.closest(\"li\").remove()` y luego llama a `actualizarConteo()`.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: `click("#tareas li:nth-child(2) .borrar");
print(textos("#tareas li span").join(" | "));
print(texto("#conteo"));`,
            expectedStdout: "Estudiar DOM | Repasar eventos\n2 tareas\n",
            visible: true,
            description: "Borrar la segunda tarea",
          },
          {
            stdin: `$("#tareas").insertAdjacentHTML("beforeend", '<li><span>Tarea nueva</span> <button class="borrar">Borrar</button></li>');
print(cuenta("#tareas li"));
click("#tareas li:last-child .borrar");
print(cuenta("#tareas li"));
print(texto("#conteo"));`,
            expectedStdout: "4\n3\n3 tareas\n",
            description: "Una tarea creada después también se borra",
          },
          {
            stdin: `click("#tareas li:first-child span");
print(cuenta("#tareas li"));
click("#tareas .borrar");
click("#tareas .borrar");
click("#tareas .borrar");
print(cuenta("#tareas li"));
print(texto("#conteo"));`,
            expectedStdout: "3\n0\n0 tareas\n",
            description: "Clic en el texto no borra; borrar todas",
          },
        ],
      },
    },
  ],
});
