import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "tipos-input",
  title: "Tipos de input",
  description:
    "Elige el type correcto: email, tel, number, date, checkbox y grupos de radio.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# El \`type\` cambia el teclado y la validación

| \`type\` | Para | Ventaja |
| --- | --- | --- |
| \`text\` | Texto libre | — |
| \`email\` | Correos | Teclado con @; valida el formato |
| \`tel\` | Teléfonos | Teclado numérico en el celular |
| \`number\` | Cantidades | Flechas y sólo números |
| \`date\` | Fechas | Calendario |
| \`password\` | Contraseñas | Oculta lo escrito |
| \`checkbox\` | Sí/no independiente | Se marca y desmarca |
| \`radio\` | Elegir **una** de varias | Se agrupan por \`name\` |

Los \`radio\` con el **mismo** \`name\` forman un grupo: marcar uno desmarca los otros. Cada uno lleva su \`value\`, que es lo que se envía:

\`\`\`html
<input type="radio" id="turno-m" name="turno" value="matutino">
<label for="turno-m">Matutino</label>
<input type="radio" id="turno-v" name="turno" value="vespertino">
<label for="turno-v">Vespertino</label>
\`\`\``,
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
  <form>
    <p><label for="correo">Correo</label> <input type="email" id="correo" name="correo"></p>
    <p><label for="cel">Celular</label> <input type="tel" id="cel" name="cel"></p>
    <p><label for="piezas">Piezas</label> <input type="number" id="piezas" name="piezas"></p>
    <p><label for="fecha">Fecha</label> <input type="date" id="fecha" name="fecha"></p>
    <p>
      <input type="checkbox" id="avisos" name="avisos">
      <label for="avisos">Quiero recibir avisos</label>
    </p>
  </form>
</body>
</html>`,
      explanation:
        "Prueba cada campo en la vista previa (y en tu celular): el navegador ofrece un control distinto según el `type`.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "Tienes tres `radio` para elegir taller: robótica, ajedrez y danza. ¿Qué deben compartir?",
      options: ["El mismo `id`", "El mismo `name`", "El mismo `value`", "El mismo `label`"],
      correctIndex: 1,
      feedbackPerOption: [
        "Un `id` debe ser único en la página.",
        "",
        "Si comparten `value`, el servidor no sabría cuál elegiste.",
        "Cada opción necesita su propia etiqueta.",
      ],
      explanation: "El `name` común los agrupa; el `value` distingue cuál se eligió.",
    },
    {
      type: "matching",
      prompt: "Elige el `type` adecuado para cada dato.",
      pairs: [
        { left: "Correo institucional", right: "email" },
        { left: "Número de celular", right: "tel" },
        { left: "Fecha de nacimiento", right: "date" },
        { left: "Acepto el reglamento", right: "checkbox" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Completa dos opciones del **mismo grupo** `nivel`.",
      template: `<input type="{{0}}" id="basico" name="{{1}}" value="basico">
<input type="radio" id="avanzado" name="nivel" {{2}}="avanzado">`,
      blanks: [{ answer: "radio" }, { answer: "nivel" }, { answer: "value" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Registro al torneo de ajedrez

Completa el formulario con estos campos (cada uno con su \`<label for>\`):

| id | type | name |
| --- | --- | --- |
| \`nombre\` | \`text\` | \`nombre\` |
| \`correo\` | \`email\` | \`correo\` |
| \`telefono\` | \`tel\` | \`telefono\` |
| \`nacimiento\` | \`date\` | \`nacimiento\` |

Después, **tres** \`radio\` con \`name="nivel"\` y \`value\` en este orden: \`principiante\`, \`intermedio\`, \`avanzado\`.

Al final, un \`checkbox\` con \`id="reglamento"\` y \`name="reglamento"\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Torneo de ajedrez</title>
</head>
<body>
  <h1>Torneo de ajedrez</h1>
  <form action="/torneo" method="post">
    <p>
      <label for="nombre">Nombre</label>
      <input type="text" id="nombre" name="nombre">
    </p>
    <!-- TODO: correo, teléfono y fecha de nacimiento -->

    <fieldset>
      <legend>Nivel</legend>
      <!-- TODO: tres radio del grupo "nivel" -->
    </fieldset>

    <!-- TODO: checkbox del reglamento -->
    <button type="submit">Inscribirme</button>
  </form>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Torneo de ajedrez</title>
</head>
<body>
  <h1>Torneo de ajedrez</h1>
  <form action="/torneo" method="post">
    <p>
      <label for="nombre">Nombre</label>
      <input type="text" id="nombre" name="nombre">
    </p>
    <p>
      <label for="correo">Correo</label>
      <input type="email" id="correo" name="correo">
    </p>
    <p>
      <label for="telefono">Teléfono</label>
      <input type="tel" id="telefono" name="telefono">
    </p>
    <p>
      <label for="nacimiento">Fecha de nacimiento</label>
      <input type="date" id="nacimiento" name="nacimiento">
    </p>

    <fieldset>
      <legend>Nivel</legend>
      <input type="radio" id="nivel-p" name="nivel" value="principiante">
      <label for="nivel-p">Principiante</label>
      <input type="radio" id="nivel-i" name="nivel" value="intermedio">
      <label for="nivel-i">Intermedio</label>
      <input type="radio" id="nivel-a" name="nivel" value="avanzado">
      <label for="nivel-a">Avanzado</label>
    </fieldset>

    <p>
      <input type="checkbox" id="reglamento" name="reglamento">
      <label for="reglamento">Acepto el reglamento del torneo</label>
    </p>
    <button type="submit">Inscribirme</button>
  </form>
</body>
</html>`,
        hints: [
          "¿Qué atributo hace que los tres radio sean un solo grupo?",
          "Cada radio necesita su propio `id` (para su label) y su propio `value`.",
          "El reglamento es independiente de lo demás: `type=\"checkbox\"`.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: `print(attr("#correo", "type"), attr("#telefono", "type"), attr("#nacimiento", "type"));`,
            expectedStdout: "email tel date\n",
            visible: true,
            description: "Los tipos de los campos de datos",
          },
          {
            stdin: `print(cuenta('input[type="radio"][name="nivel"]'));
print($$('input[name="nivel"]').map(function (r) { return r.value; }).join(" "));
print($$('input[name="nivel"]').every(function (r) { return cuenta('label[for="' + r.id + '"]') === 1; }));`,
            expectedStdout: "3\nprincipiante intermedio avanzado\ntrue\n",
            visible: false,
            description: "Un grupo de tres radio, cada uno con su etiqueta",
          },
          {
            stdin: `print(attr("#reglamento", "type"));
click("#reglamento");
print(existe("#reglamento") ? $("#reglamento").checked : false);
print(cuenta('label[for="correo"]'), cuenta('label[for="telefono"]'), cuenta('label[for="nacimiento"]'));`,
            expectedStdout: "checkbox\ntrue\n1 1 1\n",
            visible: false,
            description: "La casilla se marca y los campos tienen etiqueta",
          },
        ],
      },
    },
  ],
});
