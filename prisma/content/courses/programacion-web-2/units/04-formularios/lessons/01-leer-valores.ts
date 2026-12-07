import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "leer-valores",
  title: "Leer los valores de un formulario",
  description:
    "Escucha el envío del formulario, evita que recargue la página y lee campos de texto, números, casillas y listas.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Escucha el submit, no el clic

Un formulario se puede enviar con el botón **o** presionando Enter en un campo. Por eso escuchas el evento \`submit\` del **formulario**:

\`\`\`js
form.addEventListener("submit", (e) => {
  e.preventDefault();                 // no recargues la página
  const nombre = document.querySelector("#nombre").value.trim();
});
\`\`\`

| Campo | Qué lees | Tipo |
| --- | --- | --- |
| \`<input>\` / \`<textarea>\` | \`.value\` | **siempre texto** |
| \`<input type="number">\` | \`Number(campo.value)\` | conviértelo tú |
| \`<input type="checkbox">\` | \`.checked\` | \`true\` / \`false\` |
| \`<select>\` | \`.value\` | el \`value\` de la opción elegida |

Usa \`.trim()\` para quitar espacios que el usuario dejó al inicio o al final.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Leer valores</title>
</head>
<body>
  <form id="form">
    <input id="nombre" value="  Ana ">
    <input id="edad" type="number" value="16">
    <input id="acepto" type="checkbox" checked>
    <select id="turno">
      <option value="matutino">Matutino</option>
      <option value="vespertino" selected>Vespertino</option>
    </select>
    <button>Enviar</button>
  </form>
  <script>
    const form = document.querySelector("#form");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.querySelector("#nombre").value.trim();
      const edad = Number(document.querySelector("#edad").value);
      const acepto = document.querySelector("#acepto").checked;
      const turno = document.querySelector("#turno").value;
      console.log(nombre + "|" + (edad + 1) + "|" + acepto + "|" + turno);
    });

    form.requestSubmit();
  </script>
</body>
</html>`,
      explanation:
        "`requestSubmit()` envía el formulario desde código (como si se presionara el botón). Sin `Number`, `edad + 1` daría \"161\".",
      runnable: true,
      expectedOutput: `Ana|17|true|vespertino`,
    },
    {
      type: "quiz",
      question:
        "En un `<input type=\"number\">` el usuario escribe 8. ¿Qué tipo tiene `campo.value`?",
      options: ["`number`", "`string`", "`boolean`", "Depende del navegador"],
      correctIndex: 1,
      feedbackPerOption: [
        "El `type=\"number\"` cambia el teclado y la validación, no el tipo de `value`.",
        "",
        "`value` nunca es booleano; eso es `checked`.",
        "En todos los navegadores `value` es texto.",
      ],
      explanation:
        "`value` siempre es texto. Convierte con `Number(campo.value)` (o usa `campo.valueAsNumber`).",
    },
    {
      type: "fill_blank",
      prompt:
        "Atiende el envío del formulario sin recargar la página; lee el correo sin espacios y si la casilla `#recordar` está marcada.",
      template: `form.addEventListener("{{0}}", (e) => {
  e.{{1}}();
  const correo = document.querySelector("#correo").{{2}}.trim();
  const recordar = document.querySelector("#recordar").{{3}};
});`,
      blanks: [
        { answer: "submit" },
        { answer: "preventDefault" },
        { answer: "value" },
        { answer: "checked" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Inscripción a talleres

El formulario \`#form-taller\` tiene \`#nombre\` (texto), \`#taller\` (un \`<select>\` con \`Robótica\`, \`Electrónica\` y \`Programación\`) y la casilla \`#beca\`. Abajo está \`<p id="resumen">\`.

Al **enviar** el formulario (\`submit\`):

1. Evita que la página se recargue.
2. Escribe en \`#resumen\`:

\`\`\`
<nombre> se inscribió a <taller> (con beca)
\`\`\`

o \`(sin beca)\` si la casilla no está marcada. El nombre va **sin espacios** al inicio ni al final.

La comprobación llena el formulario y lo envía de distintas formas (con \`enviar\` y con clic en el botón). Ejemplo:

\`\`\`
Ana se inscribió a Programación (con beca)
\`\`\``,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Talleres</title>
  <style>
    body { font-family: sans-serif; }
    form { display: grid; gap: 8px; max-width: 320px; }
  </style>
</head>
<body>
  <h1>Talleres extracurriculares</h1>
  <form id="form-taller">
    <label for="nombre">Nombre</label>
    <input id="nombre">
    <label for="taller">Taller</label>
    <select id="taller">
      <option value="Robótica">Robótica</option>
      <option value="Electrónica">Electrónica</option>
      <option value="Programación">Programación</option>
    </select>
    <label><input id="beca" type="checkbox"> Tengo beca</label>
    <button>Inscribirme</button>
  </form>
  <p id="resumen"></p>
  <script>
    const form = document.querySelector("#form-taller");

    // TODO: listener de submit
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Talleres</title>
  <style>
    body { font-family: sans-serif; }
    form { display: grid; gap: 8px; max-width: 320px; }
  </style>
</head>
<body>
  <h1>Talleres extracurriculares</h1>
  <form id="form-taller">
    <label for="nombre">Nombre</label>
    <input id="nombre">
    <label for="taller">Taller</label>
    <select id="taller">
      <option value="Robótica">Robótica</option>
      <option value="Electrónica">Electrónica</option>
      <option value="Programación">Programación</option>
    </select>
    <label><input id="beca" type="checkbox"> Tengo beca</label>
    <button>Inscribirme</button>
  </form>
  <p id="resumen"></p>
  <script>
    const form = document.querySelector("#form-taller");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.querySelector("#nombre").value.trim();
      const taller = document.querySelector("#taller").value;
      const beca = document.querySelector("#beca").checked;
      const textoBeca = beca ? "(con beca)" : "(sin beca)";
      document.querySelector("#resumen").textContent =
        nombre + " se inscribió a " + taller + " " + textoBeca;
    });
  </script>
</body>
</html>`,
        hints: [
          "¿Qué evento cubre tanto el clic en el botón como el Enter en un campo?",
          "Lee `.value` del texto y del select, y `.checked` de la casilla.",
          "Sin `e.preventDefault()` el formulario navegaría y la comprobación lo detecta.",
        ],
        difficulty: "easy",
        xpReward: 24,
        testCases: [
          {
            stdin: `escribir("#nombre", "Ana");
elegir("#taller", "Programación");
click("#beca");
enviar("#form-taller");
print(texto("#resumen"));
print(navegaciones().length);`,
            expectedStdout: "Ana se inscribió a Programación (con beca)\n0\n",
            visible: true,
            description: "Con beca",
          },
          {
            stdin: `escribir("#nombre", "  Luis Pérez  ");
enviar("#form-taller");
print(texto("#resumen"));
print(navegaciones().length);`,
            expectedStdout: "Luis Pérez se inscribió a Robótica (sin beca)\n0\n",
            description: "Taller por defecto y nombre con espacios",
          },
          {
            stdin: `escribir("#nombre", "Sofía");
elegir("#taller", "Electrónica");
click("#beca");
click("#beca");
click("#form-taller button");
print(texto("#resumen"));
print(navegaciones().length);`,
            expectedStdout: "Sofía se inscribió a Electrónica (sin beca)\n0\n",
            description: "Envío con el botón; casilla desmarcada",
          },
        ],
      },
    },
  ],
});
