import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "select-textarea-fieldset",
  title: "select, textarea, fieldset y legend",
  description:
    "Ofrece opciones con select, recibe texto largo con textarea y agrupa campos con fieldset y legend.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Más controles

**Lista desplegable**: el \`value\` de cada opción es lo que se envía; el texto es lo que se ve.

\`\`\`html
<label for="carrera">Carrera</label>
<select id="carrera" name="carrera">
  <option value="software">Desarrollo de Software</option>
  <option value="electronica">Electrónica</option>
</select>
\`\`\`

**Texto largo**: \`<textarea>\` sí se cierra; \`rows\` da su alto en renglones.

\`\`\`html
<textarea id="motivo" name="motivo" rows="4"></textarea>
\`\`\`

**Agrupar**: \`<fieldset>\` encierra campos relacionados y \`<legend>\` es su título (el lector de pantalla lo anuncia al entrar al grupo).`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Préstamo</title>
</head>
<body>
  <form>
    <fieldset>
      <legend>Préstamo de libro</legend>
      <label for="libro">Libro</label>
      <select id="libro" name="libro">
        <option value="calculo">Cálculo diferencial</option>
        <option value="fisica" selected>Física I</option>
      </select>
      <label for="nota">Comentarios</label>
      <textarea id="nota" name="nota" rows="3">Lo necesito para el lunes.</textarea>
    </fieldset>
  </form>
</body>
</html>`,
      explanation:
        "`selected` deja preseleccionada una opción; el texto entre `<textarea>` y `</textarea>` es el valor inicial.",
      runnable: true,
    },
    {
      type: "quiz",
      question:
        "Con `<option value=\"elec\">Electrónica</option>` seleccionado, ¿qué recibe el servidor del `select name=\"carrera\"`?",
      options: ["carrera=Electrónica", "carrera=elec", "elec=Electrónica", "Nada"],
      correctIndex: 1,
      explanation: "Viaja el `name` del select con el `value` de la opción elegida.",
    },
    {
      type: "fill_blank",
      prompt: "Completa el grupo con su título y un campo de texto largo de 5 renglones.",
      template: `<{{0}}>
  <{{1}}>Descripción de la falla</legend>
  <textarea id="falla" name="falla" {{2}}="5"></textarea>
</fieldset>`,
      blanks: [{ answer: "fieldset" }, { answer: "legend" }, { answer: "rows" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Reporte de falla en el taller

El formulario necesita **dos** \`<fieldset>\`:

1. Con \`<legend>Datos del equipo</legend>\`: un \`<label for="equipo">\` y un \`<select id="equipo" name="equipo">\` con 3 opciones, en este orden:

| value | texto |
| --- | --- |
| \`osciloscopio\` | Osciloscopio |
| \`multimetro\` | Multímetro |
| \`fuente\` | Fuente de poder |

2. Con \`<legend>Descripción</legend>\`: un \`<label for="descripcion">\` y un \`<textarea id="descripcion" name="descripcion" rows="4">\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Reporte de falla</title>
</head>
<body>
  <h1>Reporte de falla</h1>
  <form action="/reportes" method="post">
    <!-- TODO: fieldset "Datos del equipo" con el select -->

    <!-- TODO: fieldset "Descripción" con el textarea -->

    <button type="submit">Enviar reporte</button>
  </form>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Reporte de falla</title>
</head>
<body>
  <h1>Reporte de falla</h1>
  <form action="/reportes" method="post">
    <fieldset>
      <legend>Datos del equipo</legend>
      <label for="equipo">Equipo</label>
      <select id="equipo" name="equipo">
        <option value="osciloscopio">Osciloscopio</option>
        <option value="multimetro">Multímetro</option>
        <option value="fuente">Fuente de poder</option>
      </select>
    </fieldset>

    <fieldset>
      <legend>Descripción</legend>
      <label for="descripcion">¿Qué le pasa al equipo?</label>
      <textarea id="descripcion" name="descripcion" rows="4"></textarea>
    </fieldset>

    <button type="submit">Enviar reporte</button>
  </form>
</body>
</html>`,
        hints: [
          "¿Qué etiqueta le pone título a un `<fieldset>`?",
          "El `value` va sin acentos (`multimetro`); el texto visible sí los lleva (`Multímetro`).",
          "`<textarea>` necesita su etiqueta de cierre.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: `print(cuenta("fieldset"));
print(textos("legend").join(" | "));`,
            expectedStdout: "2\nDatos del equipo | Descripción\n",
            visible: true,
            description: "Dos grupos con su título",
          },
          {
            stdin: `print($$("#equipo option").map(function (o) { return o.value; }).join(" "));
print(textos("#equipo option").join(" | "));
elegir("#equipo", "fuente");
print(valor("#equipo"));`,
            expectedStdout:
              "osciloscopio multimetro fuente\nOsciloscopio | Multímetro | Fuente de poder\nfuente\n",
            visible: false,
            description: "Las opciones del select y su valor",
          },
          {
            stdin: `print(etiqueta("#descripcion"), attr("#descripcion", "rows"), attr("#descripcion", "name"));
print(cuenta('label[for="equipo"]'), cuenta('label[for="descripcion"]'));`,
            expectedStdout: "textarea 4 descripcion\n1 1\n",
            visible: false,
            description: "El textarea y las etiquetas",
          },
        ],
      },
    },
  ],
});
