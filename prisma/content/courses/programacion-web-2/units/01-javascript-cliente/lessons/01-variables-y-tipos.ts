import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "variables-y-tipos",
  title: "Variables y tipos en el navegador",
  description:
    "Escribe JavaScript dentro de tu página, usa let y const, distingue los tipos básicos y depura con console.log.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# JavaScript vive en tu página

En Programación Web I tu página ya tenía **estructura** (HTML) y **estilo** (CSS). Ahora le das **comportamiento**. El JavaScript va en un \`<script>\` al final del \`<body>\`, así el HTML ya existe cuando el código corre:

\`\`\`html
<body>
  <h1>Hola</h1>
  <script>
    console.log("La página cargó");
  </script>
</body>
\`\`\`

- \`console.log(...)\` escribe en la **consola** del navegador (F12 → Consola). Es tu herramienta número uno para depurar.
- \`const\` declara un valor que **no** se reasigna; \`let\`, uno que **sí** cambia. Evita \`var\`.
- Tipos básicos: \`string\` ("CETI"), \`number\` (5, 9.5), \`boolean\` (true/false), \`undefined\` y \`null\`.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Tipos</title>
</head>
<body>
  <h1>Abre la consola</h1>
  <script>
    const escuela = "CETI";
    let semestre = 5;
    semestre = semestre + 1;
    console.log(escuela, semestre);
    console.log(typeof escuela, typeof semestre, typeof true);
    console.log("10" + 5, 10 + 5, "10" * 2);
    console.log(Number("45") + 5);
  </script>
</body>
</html>`,
      explanation:
        "`console.log` acepta varios valores y los separa con un espacio. Ojo con la tercera línea: `+` con un texto **concatena** (\"105\"), pero `*` convierte a número (20). Por eso conviertes con `Number(...)` antes de sumar.",
      runnable: true,
      expectedOutput: `CETI 6
string number boolean
105 15 20
50`,
    },
    {
      type: "quiz",
      question: "¿Qué pasa al ejecutar `const total = 10; total = 20;`?",
      options: [
        "`total` vale 20.",
        "Se lanza un `TypeError`: no puedes reasignar una constante.",
        "`total` vale 30.",
        "No pasa nada: el navegador ignora la segunda línea.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Eso pasaría con `let`, no con `const`.",
        "",
        "La asignación no suma: reemplaza. Y además aquí falla.",
        "El navegador no la ignora: detiene ese script con un error en la consola.",
      ],
      explanation:
        "`const` impide reasignar la variable. Si el valor va a cambiar (un contador, un total), usa `let`.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: `nombre` nunca se reasigna, `edad` sí cambia, y la última línea imprime el **tipo** de `edad` (debe salir `Ana number`).",
      template: `{{0}} nombre = "Ana";
{{1}} edad = 16;
edad = edad + 1;
console.log(nombre, {{2}} edad);`,
      blanks: [
        { answer: "const" },
        { answer: "let" },
        { answer: "typeof" },
      ],
      explanation:
        "`const` para lo que no cambia, `let` para lo que sí, y `typeof` devuelve el tipo como texto.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada expresión con su resultado.",
      pairs: [
        { left: "\"10\" + 5", right: "\"105\" (texto)" },
        { left: "10 + 5", right: "15" },
        { left: "Number(\"7\")", right: "7 (número)" },
        { left: "typeof \"7\"", right: "\"string\"" },
        { left: "Number(\"abc\")", right: "NaN" },
      ],
      explanation:
        "Lo que escribe el usuario en un `<input>` siempre es texto: conviértelo con `Number` antes de hacer cuentas.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Total con envío

Los valores que vienen de un \`<input>\` siempre son **texto**. En tu \`<script>\` declara la función:

\`\`\`js
function totalConEnvio(precioTexto, envioTexto)
\`\`\`

Recibe dos textos con números (por ejemplo \`"250"\` y \`"45"\`) y **regresa** (no imprime) la suma como **número**.

La comprobación llama tu función directamente. Por ejemplo:

\`\`\`js
print(totalConEnvio("250", "45"));
print(typeof totalConEnvio("250", "45"));
\`\`\`

debe imprimir:

\`\`\`
295
number
\`\`\``,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Total con envío</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <h1>Total con envío</h1>
  <script>
    function totalConEnvio(precioTexto, envioTexto) {
      // TODO: convierte ambos textos a número y regresa la suma
      return 0;
    }

    console.log(totalConEnvio("250", "45"));
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Total con envío</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <h1>Total con envío</h1>
  <script>
    function totalConEnvio(precioTexto, envioTexto) {
      const precio = Number(precioTexto);
      const envio = Number(envioTexto);
      return precio + envio;
    }

    console.log(totalConEnvio("250", "45"));
  </script>
</body>
</html>`,
        hints: [
          "¿Qué obtienes si sumas directamente `\"250\" + \"45\"`?",
          "Convierte cada parámetro con `Number(...)` antes de sumar.",
          "`return Number(precioTexto) + Number(envioTexto);`",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          {
            stdin: `print(totalConEnvio("250", "45"));
print(typeof totalConEnvio("250", "45"));`,
            expectedStdout: "295\nnumber\n",
            visible: true,
            description: "Suma dos textos como números",
          },
          {
            stdin: `print(totalConEnvio("1200", "0"));
print(typeof totalConEnvio("1200", "0"));`,
            expectedStdout: "1200\nnumber\n",
            description: "Envío gratis",
          },
          {
            stdin: `print(totalConEnvio("99", "150"));
print(totalConEnvio("12.5", "7.5"));`,
            expectedStdout: "249\n20\n",
            description: "Otros montos, con decimales",
          },
        ],
      },
    },
  ],
});
