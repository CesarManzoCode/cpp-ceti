import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "form-label",
  title: "form, label e input",
  description:
    "Arma un formulario que envía datos a una ruta, con cada campo unido a su etiqueta.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Un formulario manda datos al servidor

\`\`\`html
<form action="/entrar" method="post">
  <label for="usuario">Número de control</label>
  <input type="text" id="usuario" name="usuario">

  <button type="submit">Entrar</button>
</form>
\`\`\`

- \`action\`: la ruta a la que se envía; \`method\`: \`get\` (datos en la URL, para búsquedas) o \`post\` (datos en el cuerpo de la petición, para registrar o iniciar sesión).
- \`name\`: el nombre con el que **viaja** el dato (\`usuario=21300123\`). Sin \`name\`, el campo no se envía.
- \`<label for="usuario">\` se une al campo con \`id="usuario"\`: al tocar la etiqueta se activa el campo, y el lector de pantalla anuncia "Número de control" al entrar.
- \`<button type="submit">\` envía el formulario.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Buscar libro</title>
</head>
<body>
  <form action="/buscar" method="get">
    <label for="titulo">Título del libro</label>
    <input type="text" id="titulo" name="titulo">
    <button type="submit">Buscar</button>
  </form>
</body>
</html>`,
      explanation:
        "Con `method=\"get\"`, buscar \"Cálculo\" mandaría al navegador a `/buscar?titulo=Cálculo`: la consulta de la URL que viste en la unidad 1. En la vista previa da clic en la etiqueta: el cursor salta al campo.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "Un campo tiene `id=\"correo\"` pero ningún `name`. ¿Qué pasa al enviar el formulario?",
      options: [
        "Se envía como `correo=...`",
        "No se envía: sin `name` el dato no viaja",
        "El navegador marca error",
        "Se envía con el texto del label",
      ],
      correctIndex: 1,
      explanation: "`id` sirve para el `label` y el CSS/JS; `name` es lo que se manda al servidor.",
    },
    {
      type: "fill_blank",
      prompt:
        "Une la etiqueta con su campo (usa el mismo identificador en los dos huecos) y haz que el botón envíe el formulario.",
      template: `<label for="{{0}}">Contraseña</label>
<input type="password" id="{{1}}" name="clave">
<button type="{{2}}">Entrar</button>`,
      blanks: [
        { answer: "clave", pattern: "[a-zA-Z_][a-zA-Z0-9_-]*" },
        { answer: "clave", matchBlank: 0 },
        { answer: "submit" },
      ],
      explanation: "El `for` del label y el `id` del input deben ser idénticos.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Acceso a la plataforma

Completa el formulario \`<form id="acceso">\`:

1. Que envíe a \`/entrar\` con \`method="post"\`.
2. Campo de usuario: \`<input type="text" id="usuario" name="usuario">\` con su \`<label for="usuario">\`.
3. Campo de contraseña: \`<input type="password" id="clave" name="clave">\` con su \`<label for="clave">\`.
4. Un \`<button type="submit">\` con el texto \`Entrar\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Acceso</title>
</head>
<body>
  <h1>Plataforma escolar</h1>
  <form id="acceso">
    <!-- TODO: action y method en el form; campos con label; botón -->
  </form>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Acceso</title>
</head>
<body>
  <h1>Plataforma escolar</h1>
  <form id="acceso" action="/entrar" method="post">
    <label for="usuario">Número de control</label>
    <input type="text" id="usuario" name="usuario">

    <label for="clave">Contraseña</label>
    <input type="password" id="clave" name="clave">

    <button type="submit">Entrar</button>
  </form>
</body>
</html>`,
        hints: [
          "¿Qué dos atributos del `<form>` dicen a dónde y cómo se envía?",
          "El `for` de cada label es igual al `id` de su input.",
          "Una contraseña usa `type=\"password\"` para ocultar lo que escribes.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: `print(attr("#acceso", "action"), attr("#acceso", "method"));`,
            expectedStdout: "/entrar post\n",
            visible: true,
            description: "El formulario envía a /entrar con POST",
          },
          {
            stdin: `print(cuenta('label[for="usuario"]'), cuenta('label[for="clave"]'));
print(etiqueta("#usuario"), etiqueta("#clave"));
print(attr("#usuario", "name"), attr("#clave", "type"));`,
            expectedStdout: "1 1\ninput input\nusuario password\n",
            visible: false,
            description: "Cada campo tiene su etiqueta, nombre y tipo",
          },
          {
            stdin: `print(attr("#acceso button", "type"));
click("#acceso button");
print(navegaciones().join(","));`,
            expectedStdout: "submit\nsubmit:/entrar\n",
            visible: false,
            description: "El botón envía el formulario",
          },
        ],
      },
    },
  ],
});
