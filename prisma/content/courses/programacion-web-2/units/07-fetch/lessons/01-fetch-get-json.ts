import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "fetch-get-json",
  title: "Pedir datos con fetch",
  description:
    "Haz una petición GET, convierte la respuesta JSON y pinta los datos en la página.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Datos que vienen del servidor

Una **API** es una dirección que regresa datos (casi siempre JSON) en vez de una página. \`fetch\` la consulta y regresa una **promesa**:

\`\`\`js
async function cargarAvisos() {
  const respuesta = await fetch("/api/avisos");   // 1. petición GET
  const avisos = await respuesta.json();          // 2. texto JSON → arreglo/objeto
  pintar(avisos);                                 // 3. a la pantalla
}
\`\`\`

- \`fetch\` regresa un objeto **Response**: tiene \`status\` (200, 404…), \`ok\` (true si es 2xx) y métodos como \`json()\` y \`text()\`.
- \`json()\` **también** es asíncrono: necesita su propio \`await\`.
- Si no hay red (o el servidor no existe), la promesa de \`fetch\` se **rechaza**: usa \`try/catch\`.

> En Índice Cero no hay servidor real: en la vista previa \`fetch("/api/...")\` falla, y en la calificación la comprobación **simula** las respuestas con \`@fetch\`.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>JSON y fetch</title>
</head>
<body>
  <script>
    // Así se ve el texto que regresa una API de avisos:
    const textoRespuesta = '[{"titulo":"Feria de ciencias","fecha":"12/03"},{"titulo":"Junta de padres","fecha":"20/03"}]';
    const avisos = JSON.parse(textoRespuesta);
    console.log(avisos.length);
    avisos.forEach((a) => console.log(a.fecha + " - " + a.titulo));

    async function cargarAvisos() {
      try {
        const respuesta = await fetch("/api/avisos");
        const datos = await respuesta.json();
        console.log(datos.length + " avisos");
      } catch (error) {
        console.log("Sin servidor en este ejemplo: la petición falló");
      }
    }
    cargarAvisos();
  </script>
</body>
</html>`,
      explanation:
        "`respuesta.json()` hace lo mismo que `JSON.parse` con el cuerpo de la respuesta. Aquí no hay servidor, así que `fetch` se rechaza y el `catch` lo maneja sin romper la página.",
      runnable: true,
      expectedOutput: `2
12/03 - Feria de ciencias
20/03 - Junta de padres
Sin servidor en este ejemplo: la petición falló`,
    },
    {
      type: "quiz",
      question: "¿Qué obtienes con `await respuesta.json()`?",
      options: [
        "El texto JSON tal cual.",
        "El objeto o arreglo de JavaScript que representa ese JSON.",
        "El código de estado HTTP.",
        "Una nueva petición al servidor.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Para el texto crudo usarías `respuesta.text()`.",
        "",
        "El estado está en `respuesta.status`.",
        "`json()` lee el cuerpo de la misma respuesta; no hace otra petición.",
      ],
      explanation: "`json()` lee el cuerpo y lo convierte con `JSON.parse`.",
    },
    {
      type: "fill_blank",
      prompt: "Pide `/api/avisos`, conviértelo a datos e imprime cuántos avisos llegaron.",
      template: `async function cargar() {
  const respuesta = await {{0}}("/api/avisos");
  const avisos = await respuesta.{{1}}();
  console.log(avisos.{{2}});
}`,
      blanks: [{ answer: "fetch" }, { answer: "json" }, { answer: "length" }],
    },
    {
      type: "code_completion",
      prompt: "Ordena la carga de avisos.",
      lines: [
        "async function cargarAvisos() {",
        "  const respuesta = await fetch(\"/api/avisos\");",
        "  const avisos = await respuesta.json();",
        "  pintar(avisos);",
        "}",
        "cargarAvisos();",
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Avisos del plantel

Al **cargar la página**, llama a \`async function cargarAvisos()\`, que:

1. Pide \`GET /api/avisos\`. La API responde un arreglo como:

   \`\`\`json
   [{"titulo":"Feria de ciencias","fecha":"12/03"}]
   \`\`\`

2. Pinta en \`#avisos\` un \`<li>\` por aviso con el texto \`<fecha> - <titulo>\`.
3. Escribe en \`#estado\`: \`Avisos: N\`, o \`Sin avisos por ahora\` si el arreglo viene vacío.
4. Si la petición falla (sin conexión): \`#estado\` = \`No se pudieron cargar los avisos\`.

La comprobación simula la respuesta con \`@fetch /api/avisos [...]\` y usa datos distintos en cada caso.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Avisos</title>
  <style>
    body { font-family: sans-serif; }
    #estado { color: #6b7280; }
  </style>
</head>
<body>
  <h1>Avisos del plantel</h1>
  <p id="estado">Cargando...</p>
  <ul id="avisos"></ul>
  <script>
    async function cargarAvisos() {
      const estado = document.querySelector("#estado");
      try {
        // TODO: fetch, json, pintar y estado
      } catch (error) {
        // TODO
      }
    }

    cargarAvisos();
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
    #estado { color: #6b7280; }
  </style>
</head>
<body>
  <h1>Avisos del plantel</h1>
  <p id="estado">Cargando...</p>
  <ul id="avisos"></ul>
  <script>
    async function cargarAvisos() {
      const estado = document.querySelector("#estado");
      try {
        const respuesta = await fetch("/api/avisos");
        const avisos = await respuesta.json();
        const ul = document.querySelector("#avisos");
        ul.innerHTML = "";
        avisos.forEach((a) => {
          const li = document.createElement("li");
          li.textContent = a.fecha + " - " + a.titulo;
          ul.appendChild(li);
        });
        estado.textContent = avisos.length === 0 ? "Sin avisos por ahora" : "Avisos: " + avisos.length;
      } catch (error) {
        estado.textContent = "No se pudieron cargar los avisos";
      }
    }

    cargarAvisos();
  </script>
</body>
</html>`,
        hints: [
          "¿Cuántos `await` necesitas: uno para `fetch` y otro para…?",
          "Recorre el arreglo con `forEach` y crea un `<li>` por aviso.",
          "El `catch` atrapa el rechazo de `fetch` cuando no hay conexión.",
        ],
        difficulty: "easy",
        xpReward: 26,
        testCases: [
          {
            stdin: `@fetch /api/avisos [{"titulo":"Feria de ciencias","fecha":"12/03"},{"titulo":"Junta de padres","fecha":"20/03"}]
await esperar(0);
print(cuenta("#avisos li"));
print(textos("#avisos li").join(" | "));
print(texto("#estado"));`,
            expectedStdout:
              "2\n12/03 - Feria de ciencias | 20/03 - Junta de padres\nAvisos: 2\n",
            visible: true,
            description: "Dos avisos",
          },
          {
            stdin: `@fetch /api/avisos [{"titulo":"Suspensión de clases","fecha":"01/05"}]
await esperar(0);
print(textos("#avisos li").join(" | "));
print(texto("#estado"));`,
            expectedStdout: "01/05 - Suspensión de clases\nAvisos: 1\n",
            description: "Un aviso",
          },
          {
            stdin: `@fetch /api/avisos []
await esperar(0);
print(cuenta("#avisos li"));
print(texto("#estado"));`,
            expectedStdout: "0\nSin avisos por ahora\n",
            description: "Arreglo vacío",
          },
          {
            stdin: `await esperar(0);
print(cuenta("#avisos li"));
print(texto("#estado"));`,
            expectedStdout: "0\nNo se pudieron cargar los avisos\n",
            description: "Sin conexión",
          },
        ],
      },
    },
  ],
});
