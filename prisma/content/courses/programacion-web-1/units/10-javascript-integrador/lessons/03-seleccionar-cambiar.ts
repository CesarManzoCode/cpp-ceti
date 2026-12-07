import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "seleccionar-cambiar-texto",
  title: "Seleccionar un elemento y cambiar su texto",
  description:
    "Encuentra elementos del DOM con querySelector y cambia lo que muestran con textContent.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# JavaScript toca el DOM

El árbol que construye el navegador (unidad 1) está disponible en \`document\`:

\`\`\`js
const titulo = document.querySelector("#titulo");   // primer elemento que cumple el selector CSS
const avisos = document.querySelectorAll(".aviso"); // todos los que lo cumplen
console.log(titulo.textContent);                    // lee el texto
titulo.textContent = "Bienvenido al CETI";          // lo cambia en la página
\`\`\`

- \`querySelector\` usa **los mismos selectores que CSS**: \`#id\`, \`.clase\`, \`nav a\`…
- Si no encuentra nada, devuelve \`null\` (y \`null.textContent\` es un error: revisa tu selector).
- \`textContent\` es **texto**: si le asignas \`"<b>hola</b>"\`, se ve literal, no en negritas. Eso es bueno: evita que alguien meta HTML en tu página.

Para decidir con un \`prompt\` cancelado, compara con \`null\`: \`if (nombre === null) { … }\`.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>DOM</title>
</head>
<body>
  <h1 id="titulo">Hola</h1>
  <script>
    const titulo = document.querySelector("#titulo");
    console.log("Antes: " + titulo.textContent);
    titulo.textContent = "Bienvenido al CETI";
    console.log("Después: " + titulo.textContent);
  </script>
</body>
</html>`,
      explanation:
        "La consola muestra el antes y el después; la vista previa ya enseña el texto nuevo, porque el script corre en cuanto carga la página.",
      runnable: true,
      expectedOutput: `Antes: Hola
Después: Bienvenido al CETI`,
    },
    {
      type: "quiz",
      question: "¿Qué selecciona `document.querySelector(\".precio\")`?",
      options: [
        "Todos los elementos con clase `precio`",
        "El primer elemento con clase `precio`",
        "El elemento con id `precio`",
        "Los `<precio>`",
      ],
      correctIndex: 1,
      explanation: "`querySelector` devuelve sólo el primero; para todos usa `querySelectorAll`.",
    },
    {
      type: "fill_blank",
      prompt: "Selecciona el párrafo con id `estado` y cambia su texto.",
      template: `const estado = document.{{0}}("#estado");
estado.{{1}} = "Inscripción confirmada";`,
      blanks: [{ answer: "querySelector" }, { answer: "textContent" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Saludo personalizado

En el \`<script>\`:

1. Pregunta el nombre con \`prompt("¿Cómo te llamas?")\`.
2. Selecciona \`<p id="saludo">\` y cambia su texto:
   - Si el usuario escribió un nombre: \`Hola, <nombre>\` (sin espacios sobrantes; usa \`.trim()\`).
   - Si canceló (\`null\`) o lo dejó vacío: \`Hola, visitante\`.

Ejemplo: con \`Daniela\` el párrafo dice \`Hola, Daniela\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Bienvenida</title>
</head>
<body>
  <h1>Plataforma escolar</h1>
  <p id="saludo">Hola</p>
  <script>
    const nombre = prompt("¿Cómo te llamas?");
    // TODO: selecciona #saludo y cambia su texto
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Bienvenida</title>
</head>
<body>
  <h1>Plataforma escolar</h1>
  <p id="saludo">Hola</p>
  <script>
    const nombre = prompt("¿Cómo te llamas?");
    const saludo = document.querySelector("#saludo");
    if (nombre === null || nombre.trim() === "") {
      saludo.textContent = "Hola, visitante";
    } else {
      saludo.textContent = "Hola, " + nombre.trim();
    }
  </script>
</body>
</html>`,
        hints: [
          "¿Qué devuelve `prompt` cuando el usuario da clic en Cancelar?",
          "Revisa primero `nombre === null`; sólo si no es `null` puedes llamar a `nombre.trim()`.",
          "Concatena: `\"Hola, \" + nombre.trim()`.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: `@prompt Daniela
print(texto("#saludo"));`,
            expectedStdout: "Hola, Daniela\n",
            visible: true,
            description: "Saluda por su nombre",
          },
          {
            stdin: `@prompt Luis Ángel
print(texto("#saludo"));`,
            expectedStdout: "Hola, Luis Ángel\n",
            visible: false,
            description: "Otro nombre, con espacio y acento",
          },
          {
            stdin: `@prompt (nulo)
print(texto("#saludo"));`,
            expectedStdout: "Hola, visitante\n",
            visible: false,
            description: "El usuario canceló",
          },
          {
            stdin: `@prompt
print(texto("#saludo"));`,
            expectedStdout: "Hola, visitante\n",
            visible: false,
            description: "El usuario dejó el nombre vacío",
          },
        ],
      },
    },
  ],
});
