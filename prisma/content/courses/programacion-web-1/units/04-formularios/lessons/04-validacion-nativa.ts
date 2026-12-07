import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "validacion-nativa",
  title: "Validación nativa del navegador",
  description:
    "Haz que el navegador revise los datos antes de enviarlos con required, min, max, maxlength y pattern.",
  estimatedMinutes: 15,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# El navegador revisa antes de enviar

| Atributo | Ejemplo | Regla |
| --- | --- | --- |
| \`required\` | \`<input required>\` | No puede ir vacío |
| \`min\` / \`max\` | \`<input type="number" min="15" max="20">\` | Rango de números o fechas |
| \`minlength\` / \`maxlength\` | \`<textarea maxlength="200">\` | Largo del texto |
| \`pattern\` | \`<input pattern="[0-9]{8}">\` | El texto completo debe seguir ese patrón |
| \`type="email"\` | | Debe parecer un correo |

\`[0-9]{8}\` significa "exactamente 8 dígitos". Si algo no cumple, el navegador **no envía** y muestra un mensaje.

Ojo: esto ayuda al usuario, pero **no protege** al servidor. Cualquiera puede quitar el \`required\` desde las herramientas del navegador; el servidor siempre debe volver a validar.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Validación</title>
</head>
<body>
  <form>
    <label for="cp">Código postal</label>
    <input type="text" id="cp" name="cp" required pattern="[0-9]{5}" placeholder="45000">
    <label for="cantidad">Cantidad (1 a 10)</label>
    <input type="number" id="cantidad" name="cantidad" min="1" max="10" value="1">
    <button type="submit">Enviar</button>
  </form>
</body>
</html>`,
      explanation:
        "En la vista previa intenta enviar con el código postal vacío o con letras: el navegador te detiene. `placeholder` es sólo un ejemplo gris, no un valor.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "¿Cuál valor pasa `pattern=\"[0-9]{8}\"`?",
      options: ["2130012", "21300123", "21300123A", "2130-0123"],
      correctIndex: 1,
      explanation: "Deben ser exactamente 8 caracteres y todos dígitos.",
    },
    {
      type: "fill_blank",
      prompt: "Haz el campo obligatorio y limita la edad de 15 a 20 años.",
      template: `<input type="number" id="edad" name="edad" {{0}} {{1}}="15" {{2}}="20">`,
      blanks: [{ answer: "required" }, { answer: "min" }, { answer: "max" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Inscripción al taller de verano

Agrega las reglas de validación:

| Campo | Reglas |
| --- | --- |
| \`#matricula\` (text) | obligatorio, \`pattern="[0-9]{8}"\` |
| \`#edad\` (number) | obligatorio, \`min="15"\`, \`max="20"\` |
| \`#correo\` | \`type="email"\`, obligatorio |
| \`#comentarios\` (textarea) | **opcional**, \`maxlength="200"\` |`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Taller de verano</title>
</head>
<body>
  <h1>Taller de verano</h1>
  <form action="/inscripcion" method="post">
    <label for="matricula">Matrícula</label>
    <input type="text" id="matricula" name="matricula">

    <label for="edad">Edad</label>
    <input type="number" id="edad" name="edad">

    <label for="correo">Correo</label>
    <input type="text" id="correo" name="correo">

    <label for="comentarios">Comentarios</label>
    <textarea id="comentarios" name="comentarios"></textarea>

    <button type="submit">Inscribirme</button>
  </form>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Taller de verano</title>
</head>
<body>
  <h1>Taller de verano</h1>
  <form action="/inscripcion" method="post">
    <label for="matricula">Matrícula</label>
    <input type="text" id="matricula" name="matricula" required pattern="[0-9]{8}">

    <label for="edad">Edad</label>
    <input type="number" id="edad" name="edad" required min="15" max="20">

    <label for="correo">Correo</label>
    <input type="email" id="correo" name="correo" required>

    <label for="comentarios">Comentarios</label>
    <textarea id="comentarios" name="comentarios" maxlength="200"></textarea>

    <button type="submit">Inscribirme</button>
  </form>
</body>
</html>`,
        hints: [
          "¿Qué atributo booleano hace que un campo no pueda ir vacío?",
          "El correo necesita dos cambios: el `type` y el `required`.",
          "Los comentarios son opcionales: no lleven `required`.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: `print(existe("#matricula[required]"), attr("#matricula", "pattern"));`,
            expectedStdout: "true [0-9]{8}\n",
            visible: true,
            description: "La matrícula es obligatoria y de 8 dígitos",
          },
          {
            stdin: `print(attr("#edad", "type"), attr("#edad", "min"), attr("#edad", "max"));
print(existe("#edad[required]"));`,
            expectedStdout: "number 15 20\ntrue\n",
            visible: false,
            description: "La edad tiene rango y es obligatoria",
          },
          {
            stdin: `print(attr("#correo", "type"), existe("#correo[required]"));
print(attr("#comentarios", "maxlength"), existe("#comentarios[required]"));`,
            expectedStdout: "email true\n200 false\n",
            visible: false,
            description: "Correo obligatorio y comentarios opcionales con límite",
          },
        ],
      },
    },
  ],
});
