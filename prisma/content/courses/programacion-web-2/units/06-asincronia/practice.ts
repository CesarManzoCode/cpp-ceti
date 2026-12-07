import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "web2-async-cuenta-regresiva",
    title: "Cuenta regresiva",
    description: "Usa setInterval y clearInterval para un temporizador que se puede reiniciar.",
    prompt: `## Cuenta regresiva

La página tiene \`#segundos\`, el botón \`#iniciar\` y \`<p id="reloj">\`.

Al hacer clic en \`#iniciar\`:

1. Lee \`#segundos\` como número. Si no es número o es menor a 1: \`#reloj\` = \`Escribe un número mayor que 0\` y no arranca nada.
2. Si es válido: detén cualquier cuenta anterior (\`clearInterval\`), muestra el número en \`#reloj\` y cada **1000 ms** réstale 1.
3. Cuando llegue a 0, \`#reloj\` muestra \`¡Tiempo!\` (no muestra \`0\`) y la cuenta se detiene.

Ejemplo con 3: \`3\` → (1 s) \`2\` → (2 s) \`1\` → (3 s) \`¡Tiempo!\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Cuenta regresiva</title>
  <style>
    body { font-family: sans-serif; }
    #reloj { font-size: 40px; }
  </style>
</head>
<body>
  <label for="segundos">Segundos</label>
  <input id="segundos" value="10">
  <button id="iniciar">Iniciar</button>
  <p id="reloj" aria-live="polite"></p>
  <script>
    let intervalo = null;

    // TODO: clic en #iniciar
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Cuenta regresiva</title>
  <style>
    body { font-family: sans-serif; }
    #reloj { font-size: 40px; }
  </style>
</head>
<body>
  <label for="segundos">Segundos</label>
  <input id="segundos" value="10">
  <button id="iniciar">Iniciar</button>
  <p id="reloj" aria-live="polite"></p>
  <script>
    let intervalo = null;
    let restante = 0;

    document.querySelector("#iniciar").addEventListener("click", () => {
      const reloj = document.querySelector("#reloj");
      const n = Number(document.querySelector("#segundos").value);
      if (Number.isNaN(n) || n < 1) {
        reloj.textContent = "Escribe un número mayor que 0";
        return;
      }
      clearInterval(intervalo);
      restante = n;
      reloj.textContent = restante;
      intervalo = setInterval(() => {
        restante = restante - 1;
        if (restante <= 0) {
          clearInterval(intervalo);
          reloj.textContent = "¡Tiempo!";
        } else {
          reloj.textContent = restante;
        }
      }, 1000);
    });
  </script>
</body>
</html>`,
    hints: [
      "¿Qué pasa si se presiona Iniciar dos veces y no detienes el intervalo anterior?",
      "Guarda el id: `intervalo = setInterval(...)`, y llama `clearInterval(intervalo)` antes de crear otro.",
      "Dentro del intervalo, resta 1 y, si llegaste a 0, muestra `¡Tiempo!` y detén el intervalo.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: `escribir("#segundos", "3");
click("#iniciar");
print(texto("#reloj"));
await esperar(1500);
print(texto("#reloj"));
await esperar(2000);
print(texto("#reloj"));`,
        expectedStdout: "3\n2\n¡Tiempo!\n",
        visible: true,
        description: "Cuenta de 3",
      },
      {
        stdin: `escribir("#segundos", "abc");
click("#iniciar");
print(texto("#reloj"));
escribir("#segundos", "0");
click("#iniciar");
print(texto("#reloj"));`,
        expectedStdout: "Escribe un número mayor que 0\nEscribe un número mayor que 0\n",
        description: "Valores inválidos",
      },
      {
        stdin: `escribir("#segundos", "5");
click("#iniciar");
await esperar(2500);
print(texto("#reloj"));
escribir("#segundos", "4");
click("#iniciar");
print(texto("#reloj"));
await esperar(700);
print(texto("#reloj"));
await esperar(3500);
print(texto("#reloj"));`,
        expectedStdout: "3\n4\n4\n¡Tiempo!\n",
        description: "Reiniciar a mitad de la cuenta",
      },
    ],
  },
  {
    slug: "web2-async-reintentos",
    title: "Reintentar una tarea",
    description: "Repite una operación asíncrona que puede fallar, con un límite de intentos.",
    prompt: `## Reintentar una tarea

Las conexiones a veces fallan una vez y a la siguiente funcionan. Declara:

\`\`\`js
async function conReintentos(tarea, intentos)
\`\`\`

- \`tarea\` es una función que regresa una **promesa**.
- Llama a \`tarea()\` y espera su resultado. Si se cumple, **regresa** ese valor.
- Si se rechaza, vuelve a intentar, hasta \`intentos\` llamadas en total.
- Si todas fallan, **lanza** el error del último intento.

La comprobación te pasa tareas falsas que fallan cierto número de veces y cuenta cuántas veces las llamaste.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Reintentos</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <script>
    async function conReintentos(tarea, intentos) {
      // TODO: ciclo con try/catch y await
    }
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Reintentos</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <script>
    async function conReintentos(tarea, intentos) {
      let ultimoError = null;
      for (let i = 1; i <= intentos; i++) {
        try {
          return await tarea();
        } catch (error) {
          ultimoError = error;
        }
      }
      throw ultimoError;
    }
  </script>
</body>
</html>`,
    hints: [
      "¿Qué estructura de control te deja repetir algo un número fijo de veces?",
      "Dentro de un `for`, pon `return await tarea();` en un `try` y guarda el error en el `catch`.",
      "Después del ciclo, `throw ultimoError;`.",
    ],
    difficulty: "hard",
    xpReward: 30,
    testCases: [
      {
        stdin: `var llamadas = 0;
var inestable = function () {
  llamadas++;
  if (llamadas < 3) return Promise.reject(new Error("falla " + llamadas));
  return Promise.resolve("ok en intento " + llamadas);
};
var r = await conReintentos(inestable, 5);
print(r);
print(llamadas);`,
        expectedStdout: "ok en intento 3\n3\n",
        visible: true,
        description: "Funciona al tercer intento",
      },
      {
        stdin: `var n = 0;
var rota = function () {
  n++;
  return Promise.reject(new Error("sin red " + n));
};
try {
  await conReintentos(rota, 2);
  print("no debió llegar aquí");
} catch (e) {
  print(e.message);
}
print(n);`,
        expectedStdout: "sin red 2\n2\n",
        description: "Falla siempre",
      },
      {
        stdin: `var veces = 0;
var buena = function () {
  veces++;
  return new Promise(function (res) { setTimeout(function () { res("listo"); }, 100); });
};
print(await conReintentos(buena, 3));
print(veces);
var m = 0;
var mala = function () { m++; return Promise.reject(new Error("caída")); };
try { await conReintentos(mala, 1); } catch (e) { print(e.message + " " + m); }`,
        expectedStdout: "listo\n1\ncaída 1\n",
        description: "Éxito al primero y un solo intento",
      },
    ],
  },
  {
    slug: "web2-async-busqueda-diferida",
    title: "Búsqueda diferida",
    description: "Espera a que el usuario deje de escribir antes de buscar (debounce).",
    prompt: `## Búsqueda diferida

Buscar con cada letra satura al servidor. La página tiene \`#busqueda\`, \`<p id="estado">\` y \`<span id="busquedas">0</span>\`.

En cada \`input\` de \`#busqueda\`, cancela la búsqueda programada y programa otra para **300 ms** después. Cuando por fin se ejecute:

- Si el texto (sin espacios a los lados) está vacío: \`#estado\` = \`Escribe algo para buscar\` y **no** cuenta.
- Si no: suma 1 al contador \`#busquedas\` y escribe \`Buscando: <texto>\` en \`#estado\`.

Ejemplo: escribir \`r\`, \`re\` y \`red\` con 100 ms entre cada una y esperar 300 ms → una sola búsqueda: \`Buscando: red\` y \`#busquedas\` = \`1\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Búsqueda</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <input id="busqueda" aria-label="Buscar">
  <p id="estado"></p>
  <p>Búsquedas hechas: <span id="busquedas">0</span></p>
  <script>
    let pendiente = null;
    let total = 0;

    function buscar(texto) {
      // TODO
    }

    // TODO: input con clearTimeout + setTimeout(300)
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Búsqueda</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <input id="busqueda" aria-label="Buscar">
  <p id="estado"></p>
  <p>Búsquedas hechas: <span id="busquedas">0</span></p>
  <script>
    let pendiente = null;
    let total = 0;

    function buscar(texto) {
      const limpio = texto.trim();
      if (limpio === "") {
        document.querySelector("#estado").textContent = "Escribe algo para buscar";
        return;
      }
      total = total + 1;
      document.querySelector("#busquedas").textContent = total;
      document.querySelector("#estado").textContent = "Buscando: " + limpio;
    }

    const campo = document.querySelector("#busqueda");
    campo.addEventListener("input", () => {
      clearTimeout(pendiente);
      pendiente = setTimeout(() => buscar(campo.value), 300);
    });
  </script>
</body>
</html>`,
    hints: [
      "¿Qué tiene que pasar con la búsqueda programada cuando llega otra letra antes de 300 ms?",
      "Guarda el id del `setTimeout` y cancélalo con `clearTimeout` en cada `input`.",
      "Lee `campo.value` dentro del temporizador, no antes: así usas el texto final.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: `escribir("#busqueda", "r");
await esperar(100);
escribir("#busqueda", "re");
await esperar(100);
escribir("#busqueda", "red");
await esperar(300);
print(texto("#estado"));
print(texto("#busquedas"));`,
        expectedStdout: "Buscando: red\n1\n",
        visible: true,
        description: "Una búsqueda tras escribir rápido",
      },
      {
        stdin: `escribir("#busqueda", "html");
await esperar(300);
print(texto("#estado"));
print(texto("#busquedas"));
escribir("#busqueda", "css");
await esperar(299);
print(texto("#estado"));
await esperar(1);
print(texto("#estado"));
print(texto("#busquedas"));`,
        expectedStdout: "Buscando: html\n1\nBuscando: html\nBuscando: css\n2\n",
        description: "Dos búsquedas separadas",
      },
      {
        stdin: `escribir("#busqueda", "  ");
await esperar(300);
print(texto("#estado"));
print(texto("#busquedas"));
escribir("#busqueda", " dom ");
await esperar(500);
print(texto("#estado"));
print(texto("#busquedas"));`,
        expectedStdout: "Escribe algo para buscar\n0\nBuscando: dom\n1\n",
        description: "Texto vacío no cuenta",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
