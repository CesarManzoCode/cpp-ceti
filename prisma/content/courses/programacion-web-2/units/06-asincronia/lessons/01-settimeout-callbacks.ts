import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "settimeout-callbacks",
  title: "setTimeout y callbacks",
  description:
    "Programa código para más tarde, cancélalo con clearTimeout y entiende por qué el resto del script no espera.",
  estimatedMinutes: 13,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Más tarde, no ahora

JavaScript en el navegador ejecuta **una cosa a la vez**. Para hacer algo después sin congelar la página, le pasas una función (un **callback**) a \`setTimeout\`:

\`\`\`js
const id = setTimeout(() => {
  aviso.hidden = true;     // se ejecuta dentro de 3 segundos
}, 3000);

console.log("Esto sale primero");   // el script NO se detiene a esperar
clearTimeout(id);                   // cancela lo programado
\`\`\`

- \`setTimeout(fn, ms)\` regresa un **id**; guárdalo si quizá tengas que cancelar.
- \`setInterval(fn, ms)\` repite cada \`ms\`; se detiene con \`clearInterval(id)\`.
- Un **callback** es una función que le das a otro código para que él la llame cuando toque (como en \`addEventListener\`).

> En Índice Cero la comprobación usa un reloj simulado: \`await esperar(3000)\` avanza 3 segundos al instante, así que la calificación no tarda.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>setTimeout</title>
</head>
<body>
  <script>
    console.log("Pido la torta y el agua");
    setTimeout(() => console.log("Torta lista (2 s después)"), 2000);
    setTimeout(() => console.log("Agua lista (500 ms después)"), 500);
    console.log("Mientras tanto, sigo atendiendo");

    const id = setTimeout(() => console.log("Esto nunca sale"), 1000);
    clearTimeout(id);
  </script>
</body>
</html>`,
      explanation:
        "Las dos primeras líneas síncronas salen de inmediato. Después llegan los temporizadores **por tiempo**, no por orden de escritura. El tercero se canceló antes de cumplirse.",
      runnable: true,
      expectedOutput: `Pido la torta y el agua
Mientras tanto, sigo atendiendo
Agua lista (500 ms después)
Torta lista (2 s después)`,
    },
    {
      type: "quiz",
      question:
        "¿En qué orden sale esto?\n\n```js\nsetTimeout(() => console.log(\"A\"), 0);\nconsole.log(\"B\");\n```",
      options: ["A y luego B", "B y luego A", "Sólo B", "Depende del navegador"],
      correctIndex: 1,
      feedbackPerOption: [
        "Aunque sea 0 ms, el callback espera a que termine el código actual.",
        "",
        "A sí sale, sólo que después.",
        "El orden está garantizado: primero termina el código síncrono.",
      ],
      explanation:
        "`setTimeout(fn, 0)` significa \"lo antes posible, pero después de lo que está corriendo ahora\".",
    },
    {
      type: "fill_blank",
      prompt:
        "Oculta el aviso dentro de 3 segundos, pero cancélalo si el usuario lo cierra antes.",
      template: `const id = {{0}}(() => {
  aviso.hidden = true;
}, {{1}});
// si el usuario cierra antes:
{{2}}(id);`,
      blanks: [
        { answer: "setTimeout" },
        { answer: "3000" },
        { answer: "clearTimeout" },
      ],
    },
    {
      type: "matching",
      prompt: "Relaciona cada función con lo que hace.",
      pairs: [
        { left: "setTimeout(fn, ms)", right: "Ejecuta fn una vez, después de ms" },
        { left: "setInterval(fn, ms)", right: "Ejecuta fn cada ms" },
        { left: "clearTimeout(id)", right: "Cancela un temporizador pendiente" },
        { left: "callback", right: "Función que otro código llamará después" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Aviso temporal

La página tiene el botón \`#guardar\` y un aviso \`<div id="toast" hidden>Cambios guardados</div>\`.

Al hacer clic en \`#guardar\`:

1. Muestra el aviso (quítale \`hidden\`).
2. Ocúltalo de nuevo **3000 ms** después.
3. Si se hace clic otra vez antes de que se oculte, el conteo **vuelve a empezar**: cancela el temporizador anterior con \`clearTimeout\` y programa uno nuevo.

La comprobación avanza el reloj con \`await esperar(ms)\` y revisa si \`#toast\` tiene el atributo \`hidden\`. Por ejemplo, tras un clic: a los 2999 ms sigue visible y a los 3000 ms ya está oculto.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Aviso temporal</title>
  <style>
    body { font-family: sans-serif; }
    #toast { background-color: #111827; color: #ffffff; padding: 8px 12px; display: inline-block; }
    #toast[hidden] { display: none; }
  </style>
</head>
<body>
  <button id="guardar">Guardar</button>
  <div id="toast" role="status" hidden>Cambios guardados</div>
  <script>
    const toast = document.querySelector("#toast");
    let temporizador = null;

    document.querySelector("#guardar").addEventListener("click", () => {
      // TODO: mostrar, cancelar el anterior y programar el nuevo
    });
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Aviso temporal</title>
  <style>
    body { font-family: sans-serif; }
    #toast { background-color: #111827; color: #ffffff; padding: 8px 12px; display: inline-block; }
    #toast[hidden] { display: none; }
  </style>
</head>
<body>
  <button id="guardar">Guardar</button>
  <div id="toast" role="status" hidden>Cambios guardados</div>
  <script>
    const toast = document.querySelector("#toast");
    let temporizador = null;

    document.querySelector("#guardar").addEventListener("click", () => {
      toast.hidden = false;
      clearTimeout(temporizador);
      temporizador = setTimeout(() => {
        toast.hidden = true;
      }, 3000);
    });
  </script>
</body>
</html>`,
        hints: [
          "¿Qué pasa con el primer temporizador si haces clic dos veces y no lo cancelas?",
          "Guarda el id: `temporizador = setTimeout(...)` y antes llama `clearTimeout(temporizador)`.",
          "`toast.hidden = false` lo muestra; `toast.hidden = true` lo oculta.",
        ],
        difficulty: "medium",
        xpReward: 26,
        testCases: [
          {
            stdin: `print(existe("#toast[hidden]"));
click("#guardar");
print(existe("#toast[hidden]"));
await esperar(2999);
print(existe("#toast[hidden]"));
await esperar(1);
print(existe("#toast[hidden]"));`,
            expectedStdout: "true\nfalse\nfalse\ntrue\n",
            visible: true,
            description: "Se oculta a los 3 s",
          },
          {
            stdin: `click("#guardar");
await esperar(2000);
click("#guardar");
await esperar(2000);
print(existe("#toast[hidden]"));
await esperar(1000);
print(existe("#toast[hidden]"));`,
            expectedStdout: "false\ntrue\n",
            description: "Un segundo clic reinicia el conteo",
          },
          {
            stdin: `print(texto("#toast"));
await esperar(5000);
print(existe("#toast[hidden]"));
click("#guardar");
print(existe("#toast:not([hidden])"));`,
            expectedStdout: "Cambios guardados\ntrue\ntrue\n",
            description: "Sin clics sigue oculto",
          },
        ],
      },
    },
  ],
});
