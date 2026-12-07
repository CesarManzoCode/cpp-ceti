import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "objeto-evento",
  title: "El objeto evento y su target",
  description:
    "Usa el evento que recibe tu función para saber qué elemento se tocó y leer sus atributos data-*.",
  estimatedMinutes: 13,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Tu función recibe información

Cada listener recibe un **objeto evento** con los detalles de lo que pasó:

\`\`\`js
boton.addEventListener("click", (evento) => {
  evento.type;            // "click"
  evento.target;          // el elemento donde ocurrió
  evento.currentTarget;   // el elemento que tiene el listener
});
\`\`\`

Para guardar datos propios en el HTML usa atributos \`data-*\`, y léelos con \`dataset\`:

\`\`\`html
<button data-talla="M" data-precio="199">M</button>
\`\`\`

\`\`\`js
evento.target.dataset.talla;   // "M"
evento.target.dataset.precio;  // "199" (siempre texto)
\`\`\`

Así una sola función sirve para muchos botones: cada uno dice quién es.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Evento</title>
</head>
<body>
  <button class="talla" data-talla="CH">CH</button>
  <button class="talla" data-talla="M">M</button>
  <script>
    document.querySelectorAll(".talla").forEach((boton) => {
      boton.addEventListener("click", (evento) => {
        console.log(evento.type, evento.target.dataset.talla);
      });
    });

    document.querySelectorAll(".talla")[1].click();
    document.querySelectorAll(".talla")[0].click();
  </script>
</body>
</html>`,
      explanation:
        "La misma función atiende a los dos botones; `evento.target.dataset.talla` dice cuál se tocó.",
      runnable: true,
      expectedOutput: `click M
click CH`,
    },
    {
      type: "quiz",
      question:
        "Pones un listener de clic en un `<ul>` y el usuario hace clic en un `<li>` de adentro. ¿Qué vale `evento.target`?",
      options: [
        "El `<ul>`.",
        "El `<li>` donde se hizo clic.",
        "`document`.",
        "`null`.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "El `<ul>` es `evento.currentTarget`: quien tiene el listener.",
        "",
        "`document` sólo sería el target si el clic ocurriera en él.",
        "Siempre hay un target: el elemento donde ocurrió el evento.",
      ],
      explanation:
        "`target` es dónde ocurrió; `currentTarget`, quién lo está escuchando. Esta diferencia es la base de la delegación (siguiente lección).",
    },
    {
      type: "fill_blank",
      prompt:
        "El botón es `<button data-color=\"rojo\">`. Imprime su color usando el evento.",
      template: `boton.addEventListener("click", ({{0}}) => {
  const color = evento.{{1}}.dataset.{{2}};
  console.log(color);
});`,
      blanks: [{ answer: "evento" }, { answer: "target" }, { answer: "color" }],
    },
    {
      type: "matching",
      prompt: "Relaciona cada propiedad con su significado.",
      pairs: [
        { left: "evento.type", right: "El tipo: \"click\", \"input\"…" },
        { left: "evento.target", right: "El elemento donde ocurrió" },
        { left: "evento.currentTarget", right: "El elemento que tiene el listener" },
        { left: "elemento.dataset.precio", right: "El atributo data-precio" },
        { left: "evento.key", right: "La tecla presionada (eventos de teclado)" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Elige tu talla

La página tiene cuatro botones \`.talla\` con \`data-talla\` = \`CH\`, \`M\`, \`G\` y \`EG\` (todos con \`aria-pressed="false"\`) y un párrafo \`#seleccion\`.

Con **una sola función** de clic registrada en los cuatro botones:

1. Escribe en \`#seleccion\`: \`"Talla: X"\` (X sale del \`data-talla\` del botón tocado).
2. Deja la clase \`activa\` **sólo** en el botón tocado.
3. Pon \`aria-pressed="true"\` en el botón tocado y \`"false"\` en los demás.

Ejemplo: tras un clic en M, \`#seleccion\` dice \`Talla: M\`, hay exactamente un elemento \`.activa\` y es el de \`data-talla="M"\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Tallas</title>
  <style>
    body { font-family: sans-serif; }
    .talla { padding: 8px 14px; border: 2px solid #9ca3af; background-color: #ffffff; }
    .talla.activa { border-color: #2563eb; background-color: #dbeafe; }
  </style>
</head>
<body>
  <h1>Playera del CETI</h1>
  <div id="tallas">
    <button class="talla" data-talla="CH" aria-pressed="false">CH</button>
    <button class="talla" data-talla="M" aria-pressed="false">M</button>
    <button class="talla" data-talla="G" aria-pressed="false">G</button>
    <button class="talla" data-talla="EG" aria-pressed="false">EG</button>
  </div>
  <p id="seleccion">Elige una talla</p>
  <script>
    const botones = document.querySelectorAll(".talla");

    function elegir(evento) {
      // TODO: usa evento.target
    }

    // TODO: registra elegir en cada botón
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Tallas</title>
  <style>
    body { font-family: sans-serif; }
    .talla { padding: 8px 14px; border: 2px solid #9ca3af; background-color: #ffffff; }
    .talla.activa { border-color: #2563eb; background-color: #dbeafe; }
  </style>
</head>
<body>
  <h1>Playera del CETI</h1>
  <div id="tallas">
    <button class="talla" data-talla="CH" aria-pressed="false">CH</button>
    <button class="talla" data-talla="M" aria-pressed="false">M</button>
    <button class="talla" data-talla="G" aria-pressed="false">G</button>
    <button class="talla" data-talla="EG" aria-pressed="false">EG</button>
  </div>
  <p id="seleccion">Elige una talla</p>
  <script>
    const botones = document.querySelectorAll(".talla");

    function elegir(evento) {
      const tocado = evento.target;
      botones.forEach((b) => {
        b.classList.remove("activa");
        b.setAttribute("aria-pressed", "false");
      });
      tocado.classList.add("activa");
      tocado.setAttribute("aria-pressed", "true");
      document.querySelector("#seleccion").textContent = "Talla: " + tocado.dataset.talla;
    }

    botones.forEach((b) => b.addEventListener("click", elegir));
  </script>
</body>
</html>`,
        hints: [
          "¿Cómo sabe la función cuál de los cuatro botones se tocó?",
          "Primero quita `activa` y pon `aria-pressed=\"false\"` en todos; luego marca sólo `evento.target`.",
          "Registra la misma función en cada botón con `botones.forEach(...)`.",
        ],
        difficulty: "easy",
        xpReward: 24,
        testCases: [
          {
            stdin: `click('[data-talla="M"]');
print(texto("#seleccion"));
print(cuenta(".activa"));
print(attr(".activa", "data-talla"));`,
            expectedStdout: "Talla: M\n1\nM\n",
            visible: true,
            description: "Un clic en M",
          },
          {
            stdin: `click('[data-talla="CH"]');
click('[data-talla="G"]');
print(texto("#seleccion"));
print(cuenta(".activa"));
print(attr(".activa", "data-talla"));
print(attr('[data-talla="CH"]', "aria-pressed"));`,
            expectedStdout: "Talla: G\n1\nG\nfalse\n",
            description: "Cambiar de talla limpia la anterior",
          },
          {
            stdin: `click('[data-talla="EG"]');
click('[data-talla="EG"]');
print(texto("#seleccion"));
print(cuenta(".activa"));
print(attr('[data-talla="EG"]', "aria-pressed"));`,
            expectedStdout: "Talla: EG\n1\ntrue\n",
            description: "Dos clics en la misma talla",
          },
        ],
      },
    },
  ],
});
