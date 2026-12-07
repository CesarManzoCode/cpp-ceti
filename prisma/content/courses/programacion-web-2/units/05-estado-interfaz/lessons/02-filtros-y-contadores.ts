import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "filtros-y-contadores",
  title: "Filtros y contadores derivados",
  description:
    "Guarda el filtro en el estado y calcula lo visible y los contadores en cada render, sin duplicar datos.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Lo que se puede calcular, no se guarda

Un filtro ("todas / pendientes / hechas") es parte del estado. Lo que **se deriva** de él no:

\`\`\`js
const estado = {
  tareas: [ { id: 1, texto: "Estudiar DOM", hecha: false } ],
  filtro: "pendientes"
};

function visibles() {
  if (estado.filtro === "pendientes") return estado.tareas.filter((t) => !t.hecha);
  if (estado.filtro === "hechas") return estado.tareas.filter((t) => t.hecha);
  return estado.tareas;
}
\`\`\`

- Los **contadores** ("2 pendientes de 3") se calculan en \`render()\` con \`filter(...).length\`.
- Si guardaras \`totalPendientes\` aparte, tendrías que acordarte de actualizarlo en cada cambio… y algún día se te olvidaría.
- Para cambiar una tarea, encuéntrala por su \`id\` con \`find\`, modifícala y llama a \`render()\`.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Derivados</title>
</head>
<body>
  <script>
    const estado = {
      tareas: [
        { id: 1, texto: "Estudiar DOM", hecha: false },
        { id: 2, texto: "Entregar práctica", hecha: true },
        { id: 3, texto: "Repasar eventos", hecha: false }
      ],
      filtro: "pendientes"
    };

    function visibles() {
      if (estado.filtro === "pendientes") return estado.tareas.filter((t) => !t.hecha);
      if (estado.filtro === "hechas") return estado.tareas.filter((t) => t.hecha);
      return estado.tareas;
    }

    console.log(visibles().map((t) => t.texto).join(", "));
    estado.filtro = "hechas";
    console.log(visibles().map((t) => t.texto).join(", "));

    const tarea = estado.tareas.find((t) => t.id === 3);
    tarea.hecha = true;
    const pendientes = estado.tareas.filter((t) => !t.hecha).length;
    console.log(pendientes + " pendientes de " + estado.tareas.length);
  </script>
</body>
</html>`,
      explanation:
        "Cambiar `estado.filtro` basta para que `visibles()` regrese otra cosa. El contador se recalcula al vuelo: tras marcar la tarea 3 sólo queda 1 pendiente.",
      runnable: true,
      expectedOutput: `Estudiar DOM, Repasar eventos
Entregar práctica
1 pendientes de 3`,
    },
    {
      type: "quiz",
      question:
        "¿Conviene guardar `estado.totalPendientes` y actualizarlo a mano en cada cambio?",
      options: [
        "Sí, así es más rápido.",
        "No: se calcula en el render con `filter(...).length` y nunca queda desactualizado.",
        "Sí, porque `filter` modifica el arreglo.",
        "Sólo si hay más de 100 tareas.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Con decenas o cientos de tareas, contar es instantáneo; el riesgo es olvidar actualizarlo.",
        "",
        "`filter` no modifica el arreglo original: regresa uno nuevo.",
        "El tamaño no cambia la regla: lo derivado se calcula.",
      ],
      explanation: "Un dato duplicado es un dato que tarde o temprano se contradice.",
    },
    {
      type: "fill_blank",
      prompt:
        "Cuenta las tareas hechas y, para alternar una tarea por su `id`, encuéntrala primero.",
      template: `const hechas = estado.tareas.{{0}}((t) => t.{{1}}).length;
const tarea = estado.tareas.{{2}}((t) => t.id === id);
tarea.hecha = !tarea.hecha;`,
      blanks: [{ answer: "filter" }, { answer: "hecha" }, { answer: "find" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tareas con filtro

El estado inicial es:

\`\`\`js
tareas: [
  { id: 1, texto: "Estudiar DOM", hecha: false },
  { id: 2, texto: "Entregar práctica", hecha: true },
  { id: 3, texto: "Repasar eventos", hecha: false }
],
filtro: "todas"
\`\`\`

\`render()\` debe:

1. Pintar en \`#lista\` un \`<li data-id="ID">\` por cada tarea **visible** según el filtro, con un \`<input type="checkbox">\` (marcado si está hecha) y un \`<span>\` con el texto.
2. Escribir en \`#resumen\`: \`N pendientes de M\` (sobre **todas** las tareas, no sólo las visibles).
3. Dejar la clase \`activo\` sólo en el botón \`.filtro\` cuyo \`data-filtro\` es el filtro actual.

Eventos:

- Clic en un botón \`.filtro\` (\`data-filtro\` = \`todas\`, \`pendientes\` o \`hechas\`): cambia el filtro y llama a \`render()\`.
- Cambio de una casilla dentro de \`#lista\` (usa delegación): alterna \`hecha\` de esa tarea (por su \`data-id\`) y llama a \`render()\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Tareas</title>
  <style>
    body { font-family: sans-serif; }
    .filtro.activo { font-weight: bold; text-decoration: underline; }
    #lista li { list-style: none; margin: 4px 0; }
  </style>
</head>
<body>
  <h1>Tareas</h1>
  <div>
    <button class="filtro activo" data-filtro="todas">Todas</button>
    <button class="filtro" data-filtro="pendientes">Pendientes</button>
    <button class="filtro" data-filtro="hechas">Hechas</button>
  </div>
  <ul id="lista"></ul>
  <p id="resumen"></p>
  <script>
    const estado = {
      tareas: [
        { id: 1, texto: "Estudiar DOM", hecha: false },
        { id: 2, texto: "Entregar práctica", hecha: true },
        { id: 3, texto: "Repasar eventos", hecha: false }
      ],
      filtro: "todas"
    };

    function visibles() {
      // TODO: según estado.filtro
      return estado.tareas;
    }

    function render() {
      // TODO: lista, resumen y botón activo
    }

    // TODO: listeners de los filtros y de #lista (change)

    render();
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
    .filtro.activo { font-weight: bold; text-decoration: underline; }
    #lista li { list-style: none; margin: 4px 0; }
  </style>
</head>
<body>
  <h1>Tareas</h1>
  <div>
    <button class="filtro activo" data-filtro="todas">Todas</button>
    <button class="filtro" data-filtro="pendientes">Pendientes</button>
    <button class="filtro" data-filtro="hechas">Hechas</button>
  </div>
  <ul id="lista"></ul>
  <p id="resumen"></p>
  <script>
    const estado = {
      tareas: [
        { id: 1, texto: "Estudiar DOM", hecha: false },
        { id: 2, texto: "Entregar práctica", hecha: true },
        { id: 3, texto: "Repasar eventos", hecha: false }
      ],
      filtro: "todas"
    };

    function visibles() {
      if (estado.filtro === "pendientes") return estado.tareas.filter((t) => !t.hecha);
      if (estado.filtro === "hechas") return estado.tareas.filter((t) => t.hecha);
      return estado.tareas;
    }

    function render() {
      const ul = document.querySelector("#lista");
      ul.innerHTML = "";
      visibles().forEach((t) => {
        const li = document.createElement("li");
        li.dataset.id = t.id;
        const casilla = document.createElement("input");
        casilla.type = "checkbox";
        casilla.checked = t.hecha;
        const span = document.createElement("span");
        span.textContent = t.texto;
        li.appendChild(casilla);
        li.appendChild(span);
        ul.appendChild(li);
      });
      const pendientes = estado.tareas.filter((t) => !t.hecha).length;
      document.querySelector("#resumen").textContent =
        pendientes + " pendientes de " + estado.tareas.length;
      document.querySelectorAll(".filtro").forEach((b) => {
        b.classList.toggle("activo", b.dataset.filtro === estado.filtro);
      });
    }

    document.querySelectorAll(".filtro").forEach((b) => {
      b.addEventListener("click", () => {
        estado.filtro = b.dataset.filtro;
        render();
      });
    });

    document.querySelector("#lista").addEventListener("change", (e) => {
      const li = e.target.closest("li");
      if (!li) return;
      const id = Number(li.dataset.id);
      const tarea = estado.tareas.find((t) => t.id === id);
      tarea.hecha = !tarea.hecha;
      render();
    });

    render();
  </script>
</body>
</html>`,
        hints: [
          "¿Sobre qué tareas cuentas las pendientes: las visibles o todas?",
          "`data-id` es texto: conviértelo con `Number(li.dataset.id)` antes de compararlo con `t.id`.",
          "`classList.toggle(\"activo\", condicion)` pone o quita la clase según la condición.",
        ],
        difficulty: "hard",
        xpReward: 32,
        testCases: [
          {
            stdin: `click('[data-filtro="pendientes"]');
print(textos("#lista li").join(" | "));
print(texto("#resumen"));`,
            expectedStdout: "Estudiar DOM | Repasar eventos\n2 pendientes de 3\n",
            visible: true,
            description: "Filtrar pendientes",
          },
          {
            stdin: `click('#lista li[data-id="1"] input');
click('[data-filtro="hechas"]');
print(textos("#lista li").join(" | "));
print(texto("#resumen"));
print(cuenta(".filtro.activo"));
print(texto(".filtro.activo"));`,
            expectedStdout:
              "Estudiar DOM | Entregar práctica\n1 pendientes de 3\n1\nHechas\n",
            description: "Marcar una tarea y ver las hechas",
          },
          {
            stdin: `click('#lista li[data-id="2"] input');
print(texto("#resumen"));
click('[data-filtro="hechas"]');
print(cuenta("#lista li"));
click('[data-filtro="todas"]');
print(cuenta("#lista li"));
print(texto(".filtro.activo"));`,
            expectedStdout: "3 pendientes de 3\n0\n3\nTodas\n",
            description: "Desmarcar y cambiar de filtro",
          },
        ],
      },
    },
  ],
});
