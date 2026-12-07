import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "serie-y-paralelo",
  title: "En serie o en paralelo",
  description:
    "Decide cuándo esperar una tarea tras otra y cuándo lanzarlas juntas con Promise.all.",
  estimatedMinutes: 15,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# ¿Una tras otra o todas a la vez?

Si las tareas **no dependen** entre sí, esperarlas una por una desperdicia tiempo:

\`\`\`js
// En serie: 300 + 200 + 100 = 600 ms
const horario = await obtenerHorario();
const avisos = await obtenerAvisos();
const menu = await obtenerMenu();

// En paralelo: el tiempo de la más lenta = 300 ms
const [horario, avisos, menu] = await Promise.all([
  obtenerHorario(),
  obtenerAvisos(),
  obtenerMenu()
]);
\`\`\`

- \`Promise.all([...])\` regresa los resultados **en el mismo orden** del arreglo, no en el orden en que terminan.
- Si **una** falla, \`Promise.all\` se rechaza: atrápalo con \`try/catch\`.
- Usa serie cuando una tarea necesita el resultado de la anterior (p. ej. buscar al alumno y luego sus calificaciones).`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Serie y paralelo</title>
</head>
<body>
  <script>
    function tarea(nombre, ms) {
      return new Promise((resolve) => setTimeout(() => resolve(nombre), ms));
    }

    async function enSerie() {
      const a = await tarea("horario", 300);
      const b = await tarea("avisos", 200);
      console.log("Serie: " + a + ", " + b);
    }

    async function enParalelo() {
      const [a, b] = await Promise.all([tarea("horario", 300), tarea("avisos", 200)]);
      console.log("Paralelo: " + a + ", " + b);
    }

    enSerie();
    enParalelo();
  </script>
</body>
</html>`,
      explanation:
        "Ambas empezaron al mismo tiempo, pero la versión en paralelo termina a los 300 ms y la de serie a los 500 ms. Fíjate que `Promise.all` respeta el orden del arreglo: \"horario\" primero aunque \"avisos\" terminó antes.",
      runnable: true,
      expectedOutput: `Paralelo: horario, avisos
Serie: horario, avisos`,
    },
    {
      type: "quiz",
      question:
        "Tres consultas independientes tardan 300, 200 y 100 ms. ¿Cuánto tardas en total con `Promise.all`?",
      options: ["600 ms", "300 ms", "100 ms", "200 ms"],
      correctIndex: 1,
      feedbackPerOption: [
        "Ése es el tiempo en serie (sumando).",
        "",
        "Es lo que tarda la más rápida; `Promise.all` espera a todas.",
        "Tienes que esperar también a la de 300 ms.",
      ],
      explanation: "En paralelo esperas lo que tarde la más lenta.",
    },
    {
      type: "fill_blank",
      prompt:
        "Lanza las tres consultas juntas, espera a todas y muestra cuántos resultados llegaron (3).",
      template: `const resultados = await {{0}}.{{1}}([
  obtenerHorario(),
  obtenerAvisos(),
  obtenerMenu()
]);
console.log(resultados.{{2}});`,
      blanks: [{ answer: "Promise" }, { answer: "all" }, { answer: "length" }],
    },
    {
      type: "matching",
      prompt: "Relaciona cada forma de esperar con su comportamiento.",
      pairs: [
        { left: "await uno tras otro", right: "Suma los tiempos; útil si hay dependencia" },
        { left: "Promise.all", right: "Espera todas; falla si una falla" },
        { left: "Promise.allSettled", right: "Espera todas y reporta cuáles fallaron" },
        { left: "Promise.race", right: "Se queda con la primera que termine" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tablero del día

El script ya trae tres funciones que regresan promesas: \`obtenerHorario()\` (300 ms), \`obtenerAvisos()\` (200 ms) y \`obtenerMenu()\` (100 ms); cada una se cumple con un **arreglo de textos**.

Declara \`async function cargarTablero()\` que:

1. Escriba \`Cargando...\` en \`#estado\`.
2. Lance las **tres consultas en paralelo** con \`Promise.all\`.
3. Pinte cada arreglo como \`<li>\` en \`#horario\`, \`#avisos\` y \`#menu\` (vaciándolos antes) y escriba \`3 secciones listas\` en \`#estado\`.
4. Si alguna falla: \`#estado\` = \`No se pudo cargar el tablero\`.

La comprobación revisa que a los **300 ms** ya esté listo (en serie tardaría 600) y puede **reemplazar** las tres funciones por otras con datos distintos, así que llámalas por su nombre.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Tablero</title>
  <style>
    body { font-family: sans-serif; }
    section { display: inline-block; vertical-align: top; margin-right: 24px; }
  </style>
</head>
<body>
  <button id="cargar">Cargar tablero</button>
  <p id="estado"></p>
  <section><h2>Horario</h2><ul id="horario"></ul></section>
  <section><h2>Avisos</h2><ul id="avisos"></ul></section>
  <section><h2>Cafetería</h2><ul id="menu"></ul></section>
  <script>
    function despues(datos, ms) {
      return new Promise((resolve) => setTimeout(() => resolve(datos), ms));
    }
    function obtenerHorario() {
      return despues(["Web II 7:00", "Bases de datos 9:00"], 300);
    }
    function obtenerAvisos() {
      return despues(["Junta el viernes"], 200);
    }
    function obtenerMenu() {
      return despues(["Torta de jamón", "Agua de horchata"], 100);
    }

    function pintar(selector, elementos) {
      // TODO: vacía la lista y crea un li por elemento
    }

    async function cargarTablero() {
      // TODO: Promise.all + try/catch
    }

    document.querySelector("#cargar").addEventListener("click", cargarTablero);
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Tablero</title>
  <style>
    body { font-family: sans-serif; }
    section { display: inline-block; vertical-align: top; margin-right: 24px; }
  </style>
</head>
<body>
  <button id="cargar">Cargar tablero</button>
  <p id="estado"></p>
  <section><h2>Horario</h2><ul id="horario"></ul></section>
  <section><h2>Avisos</h2><ul id="avisos"></ul></section>
  <section><h2>Cafetería</h2><ul id="menu"></ul></section>
  <script>
    function despues(datos, ms) {
      return new Promise((resolve) => setTimeout(() => resolve(datos), ms));
    }
    function obtenerHorario() {
      return despues(["Web II 7:00", "Bases de datos 9:00"], 300);
    }
    function obtenerAvisos() {
      return despues(["Junta el viernes"], 200);
    }
    function obtenerMenu() {
      return despues(["Torta de jamón", "Agua de horchata"], 100);
    }

    function pintar(selector, elementos) {
      const ul = document.querySelector(selector);
      ul.innerHTML = "";
      elementos.forEach((texto) => {
        const li = document.createElement("li");
        li.textContent = texto;
        ul.appendChild(li);
      });
    }

    async function cargarTablero() {
      const estado = document.querySelector("#estado");
      estado.textContent = "Cargando...";
      try {
        const [horario, avisos, menu] = await Promise.all([
          obtenerHorario(),
          obtenerAvisos(),
          obtenerMenu()
        ]);
        pintar("#horario", horario);
        pintar("#avisos", avisos);
        pintar("#menu", menu);
        estado.textContent = "3 secciones listas";
      } catch (error) {
        estado.textContent = "No se pudo cargar el tablero";
      }
    }

    document.querySelector("#cargar").addEventListener("click", cargarTablero);
  </script>
</body>
</html>`,
        hints: [
          "¿Cuánto tardaría si escribes tres `await` seguidos? ¿Y la comprobación a qué hora revisa?",
          "`const [horario, avisos, menu] = await Promise.all([obtenerHorario(), obtenerAvisos(), obtenerMenu()]);`",
          "Envuelve el `await` en `try/catch` para el mensaje de error.",
        ],
        difficulty: "hard",
        xpReward: 32,
        testCases: [
          {
            stdin: `cargarTablero();
print(texto("#estado"));
await esperar(299);
print(texto("#estado"));
await esperar(1);
print(texto("#estado"));
print(textos("#horario li").join(" | "));
print(textos("#menu li").join(" | "));`,
            expectedStdout:
              "Cargando...\nCargando...\n3 secciones listas\nWeb II 7:00 | Bases de datos 9:00\nTorta de jamón | Agua de horchata\n",
            visible: true,
            description: "Listo a los 300 ms",
          },
          {
            stdin: `window.obtenerHorario = function () {
  return new Promise(function (r) { setTimeout(function () { r(["Inglés 11:00"]); }, 50); });
};
window.obtenerAvisos = function () {
  return new Promise(function (r) { setTimeout(function () { r([]); }, 80); });
};
window.obtenerMenu = function () {
  return new Promise(function (r) { setTimeout(function () { r(["Molletes"]); }, 30); });
};
cargarTablero();
await esperar(80);
print(texto("#estado"));
print(textos("#horario li").join(" | "));
print(cuenta("#avisos li"));
print(textos("#menu li").join(" | "));`,
            expectedStdout: "3 secciones listas\nInglés 11:00\n0\nMolletes\n",
            description: "Otros datos y otros tiempos",
          },
          {
            stdin: `window.obtenerAvisos = function () {
  return Promise.reject(new Error("sin red"));
};
cargarTablero();
await esperar(300);
print(texto("#estado"));`,
            expectedStdout: "No se pudo cargar el tablero\n",
            description: "Una consulta falla",
          },
        ],
      },
    },
  ],
});
