import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "web2-estado-votacion",
    title: "Votación del antojo",
    description: "Lleva conteos en un objeto de estado y deriva porcentajes al pintar.",
    prompt: `## Votación del antojo

Tres botones \`.voto\` con \`data-opcion\` = \`pizza\`, \`tacos\` y \`tortas\`. El estado es:

\`\`\`js
const votos = { pizza: 0, tacos: 0, tortas: 0 };
\`\`\`

Cada clic suma un voto a esa opción y llama a \`render()\`, que escribe:

- En \`#res-pizza\`, \`#res-tacos\` y \`#res-tortas\` (son \`<li>\` de \`#resultados\`): \`Pizza: N (P%)\`, \`Tacos: N (P%)\`, \`Tortas: N (P%)\`, donde \`P = Math.round(N * 100 / total)\`, o 0 si no hay votos.
- En \`#total\`: \`Votos: T\`.

Ejemplo: pizza, tacos, tacos → \`Pizza: 1 (33%)\`, \`Tacos: 2 (67%)\`, \`Tortas: 0 (0%)\`, \`Votos: 3\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Votación</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <h1>¿Qué traemos al convivio?</h1>
  <button class="voto" data-opcion="pizza">Pizza</button>
  <button class="voto" data-opcion="tacos">Tacos</button>
  <button class="voto" data-opcion="tortas">Tortas</button>
  <ul id="resultados">
    <li id="res-pizza"></li>
    <li id="res-tacos"></li>
    <li id="res-tortas"></li>
  </ul>
  <p id="total"></p>
  <script>
    const votos = { pizza: 0, tacos: 0, tortas: 0 };

    function render() {
      // TODO
    }

    // TODO: clic en .voto

    render();
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Votación</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <h1>¿Qué traemos al convivio?</h1>
  <button class="voto" data-opcion="pizza">Pizza</button>
  <button class="voto" data-opcion="tacos">Tacos</button>
  <button class="voto" data-opcion="tortas">Tortas</button>
  <ul id="resultados">
    <li id="res-pizza"></li>
    <li id="res-tacos"></li>
    <li id="res-tortas"></li>
  </ul>
  <p id="total"></p>
  <script>
    const votos = { pizza: 0, tacos: 0, tortas: 0 };
    const nombres = { pizza: "Pizza", tacos: "Tacos", tortas: "Tortas" };

    function render() {
      const total = votos.pizza + votos.tacos + votos.tortas;
      ["pizza", "tacos", "tortas"].forEach((op) => {
        const n = votos[op];
        const p = total === 0 ? 0 : Math.round(n * 100 / total);
        document.querySelector("#res-" + op).textContent =
          nombres[op] + ": " + n + " (" + p + "%)";
      });
      document.querySelector("#total").textContent = "Votos: " + total;
    }

    document.querySelectorAll(".voto").forEach((b) => {
      b.addEventListener("click", () => {
        votos[b.dataset.opcion] = votos[b.dataset.opcion] + 1;
        render();
      });
    });

    render();
  </script>
</body>
</html>`,
    hints: [
      "¿Qué pasa si divides entre el total cuando todavía no hay votos?",
      "Accede a la cuenta con corchetes: `votos[b.dataset.opcion]`.",
      "Calcula el total dentro de `render()`; no lo guardes aparte.",
    ],
    difficulty: "easy",
    xpReward: 24,
    testCases: [
      {
        stdin: `click('[data-opcion="pizza"]');
click('[data-opcion="tacos"]');
click('[data-opcion="tacos"]');
print(textos("#resultados li").join(" | "));
print(texto("#total"));`,
        expectedStdout: "Pizza: 1 (33%) | Tacos: 2 (67%) | Tortas: 0 (0%)\nVotos: 3\n",
        visible: true,
        description: "Tres votos",
      },
      {
        stdin: `print(textos("#resultados li").join(" | "));
print(texto("#total"));`,
        expectedStdout: "Pizza: 0 (0%) | Tacos: 0 (0%) | Tortas: 0 (0%)\nVotos: 0\n",
        description: "Sin votos",
      },
      {
        stdin: `click('[data-opcion="tortas"]');
click('[data-opcion="tortas"]');
click('[data-opcion="tortas"]');
click('[data-opcion="pizza"]');
print(textos("#resultados li").join(" | "));
print(texto("#total"));`,
        expectedStdout: "Pizza: 1 (25%) | Tacos: 0 (0%) | Tortas: 3 (75%)\nVotos: 4\n",
        description: "Cuatro votos",
      },
    ],
  },
  {
    slug: "web2-estado-tema-guardado",
    title: "Tema guardado",
    description: "Recuerda la preferencia de tema claro u oscuro entre visitas.",
    prompt: `## Tema guardado

El botón \`#tema\` alterna la clase \`oscuro\` en el \`<body>\`. La preferencia se guarda en \`localStorage\` con la clave \`tema\` y el valor \`"oscuro"\` o \`"claro"\`.

1. **Al cargar**: si \`tema\` vale \`"oscuro"\`, agrega la clase \`oscuro\` al \`body\`. En cualquier otro caso, tema claro.
2. **Clic en \`#tema\`**: alterna la clase, guarda el valor nuevo y actualiza el texto del botón.
3. El botón siempre dice el tema **actual**: \`Tema: oscuro\` o \`Tema: claro\`.

El CSS ya está listo: \`body.oscuro\` tiene fondo \`#111827\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Tema</title>
  <style>
    body { font-family: sans-serif; background-color: #ffffff; color: #111827; }
    body.oscuro { background-color: #111827; color: #f9fafb; }
  </style>
</head>
<body>
  <button id="tema">Tema: claro</button>
  <p>Índice Cero recuerda tu tema.</p>
  <script>
    // TODO: aplicar el tema guardado, render del botón y clic
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Tema</title>
  <style>
    body { font-family: sans-serif; background-color: #ffffff; color: #111827; }
    body.oscuro { background-color: #111827; color: #f9fafb; }
  </style>
</head>
<body>
  <button id="tema">Tema: claro</button>
  <p>Índice Cero recuerda tu tema.</p>
  <script>
    let tema = localStorage.getItem("tema") === "oscuro" ? "oscuro" : "claro";
    const boton = document.querySelector("#tema");

    function render() {
      document.body.classList.toggle("oscuro", tema === "oscuro");
      boton.textContent = "Tema: " + tema;
    }

    boton.addEventListener("click", () => {
      tema = tema === "oscuro" ? "claro" : "oscuro";
      localStorage.setItem("tema", tema);
      render();
    });

    render();
  </script>
</body>
</html>`,
    hints: [
      "¿Cuál es el estado aquí? Basta una variable con `\"claro\"` u `\"oscuro\"`.",
      "`document.body.classList.toggle(\"oscuro\", tema === \"oscuro\")` sincroniza la clase con el estado.",
      "Guarda con `localStorage.setItem(\"tema\", tema)` en cada clic.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: `print(existe("body.oscuro"));
print(texto("#tema"));
click("#tema");
print(existe("body.oscuro"));
print(texto("#tema"));
print(almacenado("tema"));`,
        expectedStdout: "false\nTema: claro\ntrue\nTema: oscuro\noscuro\n",
        visible: true,
        description: "Primera visita y cambio a oscuro",
      },
      {
        stdin: `@storage tema oscuro
print(existe("body.oscuro"));
print(texto("#tema"));
print(color("body", "background-color"));`,
        expectedStdout: "true\nTema: oscuro\nrgb(17, 24, 39)\n",
        description: "Tema oscuro guardado",
      },
      {
        stdin: `@storage tema oscuro
click("#tema");
print(existe("body.oscuro"));
print(texto("#tema"));
print(almacenado("tema"));`,
        expectedStdout: "false\nTema: claro\nclaro\n",
        description: "Regresar a claro",
      },
    ],
  },
  {
    slug: "web2-estado-historial",
    title: "Historial de búsquedas",
    description: "Mantén las últimas búsquedas únicas, persistidas y reutilizables.",
    prompt: `## Historial de búsquedas

La página tiene \`#busqueda\`, el botón \`#buscar\` y la lista \`#historial\`. El estado es un arreglo de textos guardado en \`localStorage\` con la clave \`historial\` (JSON); al cargar, léelo (si no hay o está corrupto, \`[]\`) y píntalo.

Clic en \`#buscar\`:

1. Toma el texto sin espacios a los lados; si está vacío, no hace nada.
2. Si ya estaba en el historial, quítalo de donde estaba.
3. Ponlo **al inicio** del arreglo y deja como máximo **3** elementos.
4. Guarda y pinta: un \`<li>\` por búsqueda, en orden (la más reciente primero).

Clic en un \`<li>\` del historial: copia su texto a \`#busqueda\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Historial</title>
  <style>
    body { font-family: sans-serif; }
    #historial li { cursor: pointer; color: #2563eb; }
  </style>
</head>
<body>
  <input id="busqueda" aria-label="Buscar">
  <button id="buscar">Buscar</button>
  <h2>Recientes</h2>
  <ul id="historial"></ul>
  <script>
    let historial = [];

    // TODO: cargar, guardar, render y listeners
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Historial</title>
  <style>
    body { font-family: sans-serif; }
    #historial li { cursor: pointer; color: #2563eb; }
  </style>
</head>
<body>
  <input id="busqueda" aria-label="Buscar">
  <button id="buscar">Buscar</button>
  <h2>Recientes</h2>
  <ul id="historial"></ul>
  <script>
    let historial = [];

    function cargar() {
      try {
        const guardado = JSON.parse(localStorage.getItem("historial"));
        historial = Array.isArray(guardado) ? guardado : [];
      } catch (error) {
        historial = [];
      }
    }

    function guardar() {
      localStorage.setItem("historial", JSON.stringify(historial));
    }

    function render() {
      const ul = document.querySelector("#historial");
      ul.innerHTML = "";
      historial.forEach((h) => {
        const li = document.createElement("li");
        li.textContent = h;
        ul.appendChild(li);
      });
    }

    document.querySelector("#buscar").addEventListener("click", () => {
      const texto = document.querySelector("#busqueda").value.trim();
      if (texto === "") return;
      historial = historial.filter((h) => h !== texto);
      historial.unshift(texto);
      historial = historial.slice(0, 3);
      guardar();
      render();
    });

    document.querySelector("#historial").addEventListener("click", (e) => {
      const li = e.target.closest("li");
      if (!li) return;
      document.querySelector("#busqueda").value = li.textContent;
    });

    cargar();
    render();
  </script>
</body>
</html>`,
    hints: [
      "¿Qué método agrega al INICIO de un arreglo?",
      "Quita el repetido con `filter`, agrega con `unshift` y recorta con `slice(0, 3)`.",
      "Para el clic en el historial usa delegación sobre `#historial`.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: `escribir("#busqueda", "redes");
click("#buscar");
escribir("#busqueda", "html");
click("#buscar");
print(textos("#historial li").join(" | "));
print(almacenado("historial"));`,
        expectedStdout: 'html | redes\n["html","redes"]\n',
        visible: true,
        description: "Dos búsquedas",
      },
      {
        stdin: `@storage historial ["css","js","dom"]
print(textos("#historial li").join(" | "));
escribir("#busqueda", "api");
click("#buscar");
print(textos("#historial li").join(" | "));
escribir("#busqueda", "js");
click("#buscar");
print(textos("#historial li").join(" | "));`,
        expectedStdout: "css | js | dom\napi | css | js\njs | api | css\n",
        description: "Máximo tres y sin repetidos",
      },
      {
        stdin: `@storage historial ["dom"]
escribir("#busqueda", "   ");
click("#buscar");
print(cuenta("#historial li"));
click("#historial li");
print(valor("#busqueda"));`,
        expectedStdout: "1\ndom\n",
        description: "Búsqueda vacía y reutilizar del historial",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
