import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "validar-en-cliente",
  title: "Validar en el cliente",
  description:
    "Escribe reglas de validación como funciones puras que regresan la lista de errores.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Reglas claras, una función

Validar en el navegador sirve para **ayudar** al usuario: le avisas del error antes de mandar nada. Separa las reglas en una función que recibe los datos y regresa un **arreglo de errores** (vacío si todo está bien):

\`\`\`js
function erroresContacto(nombre, correo) {
  const errores = [];
  if (nombre.trim() === "") errores.push("Falta el nombre");
  if (!correo.includes("@")) errores.push("Correo sin @");
  return errores;
}
\`\`\`

Reglas frecuentes:

- **Obligatorio**: \`valor.trim() === ""\`.
- **Longitud**: \`valor.trim().length < 3\`.
- **Número en rango**: \`const n = Number(texto); Number.isNaN(n) || n < 15\`.
- **Formato**: una expresión regular, p. ej. 5 dígitos: \`/^[0-9]{5}$/.test(cp)\`.

Una función así se puede probar sin formulario: le pasas datos y revisas lo que regresa.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Reglas</title>
</head>
<body>
  <script>
    function erroresContacto(nombre, correo) {
      const errores = [];
      if (nombre.trim() === "") {
        errores.push("Falta el nombre");
      }
      if (!correo.includes("@")) {
        errores.push("Correo sin @");
      }
      return errores;
    }

    console.log(erroresContacto("Ana", "ana@ceti.mx").length);
    console.log(erroresContacto("", "ana.ceti.mx").join(" / "));
    console.log(/^[0-9]{5}$/.test("44100"), /^[0-9]{5}$/.test("441a0"));
  </script>
</body>
</html>`,
      explanation:
        "Cero errores significa datos válidos. `test` de una expresión regular regresa `true` o `false`: `^` y `$` obligan a que TODO el texto sean exactamente 5 dígitos.",
      runnable: true,
      expectedOutput: `0
Falta el nombre / Correo sin @
true false`,
    },
    {
      type: "quiz",
      question: "¿Cuál afirmación sobre la validación en el cliente es correcta?",
      options: [
        "Hace innecesario validar en el servidor.",
        "Mejora la experiencia, pero cualquiera puede saltársela.",
        "Sólo funciona con atributos HTML como `required`.",
        "Hace que el formulario se envíe más rápido al servidor.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Nunca: el servidor recibe lo que sea que le manden.",
        "",
        "También se valida con JavaScript, como en esta lección.",
        "No cambia la velocidad de envío; evita envíos con errores.",
      ],
      explanation:
        "El usuario puede desactivar JavaScript, editar la página con DevTools o mandar la petición directo. El servidor siempre vuelve a validar.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa `validarEdad`: convierte el texto a número, detecta si no es número y exige 15 años o más.",
      template: `function validarEdad(texto) {
  const edad = {{0}}(texto);
  if (Number.{{1}}(edad)) return "Escribe un número";
  if (edad {{2}} 15) return "La edad mínima es 15";
  return "";
}`,
      blanks: [{ answer: "Number" }, { answer: "isNaN" }, { answer: "<" }],
    },
    {
      type: "matching",
      prompt: "Relaciona cada regla con el código que la revisa.",
      pairs: [
        { left: "Campo obligatorio", right: "valor.trim() === \"\"" },
        { left: "Correo con arroba", right: "correo.includes(\"@\")" },
        { left: "Código postal de 5 dígitos", right: "/^[0-9]{5}$/.test(cp)" },
        { left: "Calificación de 0 a 100", right: "n < 0 || n > 100" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Reglas del registro

Declara \`function erroresRegistro(nombre, correo, edadTexto)\`. Regresa un **arreglo** con los mensajes de error, en este orden:

1. Si el nombre (sin espacios al inicio ni al final) tiene **menos de 3** caracteres: \`"El nombre debe tener al menos 3 letras"\`.
2. Si el correo (sin espacios) no es válido: \`"El correo no es válido"\`. Es válido si tiene una \`@\` que **no** está en la primera posición y hay un punto \`.\` **después** de la \`@\`.
3. Si la edad está vacía, no es número o es menor a 15: \`"La edad mínima es 15"\`.

Si todo está bien, regresa un arreglo vacío. La comprobación llama tu función con datos distintos:

\`\`\`js
print(erroresRegistro("Ana", "ana@ceti.mx", "16").length);          // 0
print(erroresRegistro("", "ana", "15").join(" | "));
// El nombre debe tener al menos 3 letras | El correo no es válido
\`\`\``,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Registro</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <script>
    function erroresRegistro(nombre, correo, edadTexto) {
      const lista = [];
      // TODO: regla del nombre

      // TODO: regla del correo (indexOf te ayuda)

      // TODO: regla de la edad

      return lista;
    }

    console.log(erroresRegistro("", "ana", "15"));
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Registro</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <script>
    function erroresRegistro(nombre, correo, edadTexto) {
      const lista = [];
      if (nombre.trim().length < 3) {
        lista.push("El nombre debe tener al menos 3 letras");
      }

      const limpio = correo.trim();
      const arroba = limpio.indexOf("@");
      if (arroba < 1 || limpio.indexOf(".", arroba) === -1) {
        lista.push("El correo no es válido");
      }

      const edad = Number(edadTexto);
      if (edadTexto.trim() === "" || Number.isNaN(edad) || edad < 15) {
        lista.push("La edad mínima es 15");
      }

      return lista;
    }

    console.log(erroresRegistro("", "ana", "15"));
  </script>
</body>
</html>`,
        hints: [
          "¿Qué regresa `\"ana\".indexOf(\"@\")` cuando no hay arroba? ¿Y `\"@ceti.mx\".indexOf(\"@\")`?",
          "`indexOf(\".\", arroba)` busca un punto a partir de la posición de la arroba.",
          "Recuerda que `Number(\"\")` es 0: revisa el texto vacío aparte.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: `print(erroresRegistro("Ana", "ana@ceti.mx", "16").length);
print(erroresRegistro("", "ana", "15").join(" | "));`,
            expectedStdout:
              "0\nEl nombre debe tener al menos 3 letras | El correo no es válido\n",
            visible: true,
            description: "Datos válidos y dos errores",
          },
          {
            stdin: `print(erroresRegistro("Lu", "@ceti.mx", "14").join(" | "));
print(erroresRegistro("  Luis  ", "luis@ceti.mx", "abc").join(" | "));`,
            expectedStdout:
              "El nombre debe tener al menos 3 letras | El correo no es válido | La edad mínima es 15\nLa edad mínima es 15\n",
            description: "Los tres errores; edad no numérica",
          },
          {
            stdin: `print(erroresRegistro("Sofía", "sofia@gmail", "").join(" | "));
print(erroresRegistro("Iker", " iker@ceti.mx ", "30").length);`,
            expectedStdout: "El correo no es válido | La edad mínima es 15\n0\n",
            description: "Correo sin punto, edad vacía y espacios en el correo",
          },
        ],
      },
    },
  ],
});
