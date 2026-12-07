import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "deshabilitar-y-servidor",
  title: "Deshabilitar, enviar y validar en el servidor",
  description:
    "Habilita el botón sólo cuando los datos son válidos, evita envíos dobles y recuerda por qué el servidor siempre valida.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# El botón también comunica

Dos usos comunes de \`disabled\`:

\`\`\`js
// 1. Sólo se puede enviar cuando el dato es válido
campo.addEventListener("input", () => {
  boton.disabled = !/^[0-9]{5}$/.test(campo.value);
});

// 2. Evitar envíos dobles mientras se manda
form.addEventListener("submit", (e) => {
  e.preventDefault();
  boton.disabled = true;
  boton.textContent = "Enviando...";
});
\`\`\`

Acompaña el botón deshabilitado con un **texto de ayuda** que diga qué falta: un botón gris sin explicación frustra.

**Y lo más importante:** todo esto vive en el navegador del usuario. Puede quitar el \`disabled\` con DevTools o mandar la petición sin tu página. El **servidor** valida de nuevo, siempre.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Botón deshabilitado</title>
</head>
<body>
  <input id="cp" maxlength="5">
  <button id="enviar" disabled>Enviar</button>
  <script>
    const cp = document.querySelector("#cp");
    const boton = document.querySelector("#enviar");

    cp.addEventListener("input", () => {
      boton.disabled = !/^[0-9]{5}$/.test(cp.value);
      console.log(cp.value + " -> " + (boton.disabled ? "deshabilitado" : "habilitado"));
    });

    cp.value = "441";
    cp.dispatchEvent(new Event("input"));
    cp.value = "44100";
    cp.dispatchEvent(new Event("input"));
  </script>
</body>
</html>`,
      explanation:
        "`disabled` es una propiedad booleana: asignarle `true` o `false` agrega o quita el atributo en el HTML.",
      runnable: true,
      expectedOutput: `441 -> deshabilitado
44100 -> habilitado`,
    },
    {
      type: "quiz",
      question:
        "Tu formulario valida todo en JavaScript y deshabilita el botón. ¿Hace falta validar en el servidor?",
      options: [
        "No: si el botón está deshabilitado, nadie puede enviar datos malos.",
        "Sí: cualquiera puede saltarse el navegador y mandar la petición directamente.",
        "Sólo si el sitio usa HTTPS.",
        "Sólo para formularios de pago.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Basta abrir DevTools y quitar `disabled`, o usar `curl`.",
        "",
        "HTTPS cifra la conexión; no valida datos.",
        "Cualquier dato que llega al servidor puede venir alterado.",
      ],
      explanation:
        "La validación del cliente es comodidad; la del servidor es seguridad.",
    },
    {
      type: "fill_blank",
      prompt:
        "Al enviar: evita la recarga, deshabilita el botón y cambia su texto a `Enviando...`.",
      template: `form.addEventListener("submit", (e) => {
  e.preventDefault();
  boton.{{0}} = true;
  boton.textContent = "{{1}}";
});`,
      blanks: [{ answer: "disabled" }, { answer: "Enviando..." }],
    },
    {
      type: "matching",
      prompt: "Relaciona cada pieza con su propósito.",
      pairs: [
        { left: "Validación en el cliente", right: "Ayuda inmediata al usuario" },
        { left: "Validación en el servidor", right: "La única que garantiza datos correctos" },
        { left: "Botón deshabilitado al enviar", right: "Evita envíos dobles" },
        { left: "Atributo maxlength", right: "Límite que se puede saltar desde DevTools" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Código postal

El formulario \`#form-cp\` tiene \`#codigo\` (\`maxlength="5"\`), un párrafo de ayuda \`#ayuda\`, el botón \`#enviar\` (empieza **deshabilitado**) y \`#estado\`.

En cada \`input\` de \`#codigo\`:

| Valor | \`#ayuda\` | botón |
| --- | --- | --- |
| tiene algo que no es dígito | \`Sólo números\` | deshabilitado |
| menos de 5 dígitos | \`Faltan N dígitos\` (N = 5 − longitud) | deshabilitado |
| exactamente 5 dígitos | \`Código completo\` | habilitado |

Al enviar (\`submit\`): evita la recarga, deshabilita el botón, cambia su texto a \`Enviando...\` y escribe en \`#estado\`: \`Código <valor> enviado\`.

Ejemplo: tras escribir \`445\`, \`#ayuda\` dice \`Faltan 2 dígitos\` y el botón sigue deshabilitado.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Código postal</title>
  <style>
    body { font-family: sans-serif; }
    button:disabled { opacity: 0.5; }
  </style>
</head>
<body>
  <form id="form-cp">
    <label for="codigo">Código postal</label>
    <input id="codigo" maxlength="5" aria-describedby="ayuda">
    <p id="ayuda">Escribe 5 dígitos</p>
    <button id="enviar" disabled>Enviar</button>
  </form>
  <p id="estado"></p>
  <script>
    const codigo = document.querySelector("#codigo");
    const ayuda = document.querySelector("#ayuda");
    const boton = document.querySelector("#enviar");

    codigo.addEventListener("input", () => {
      // TODO: Sólo números / Faltan N dígitos / Código completo
    });

    // TODO: submit
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Código postal</title>
  <style>
    body { font-family: sans-serif; }
    button:disabled { opacity: 0.5; }
  </style>
</head>
<body>
  <form id="form-cp">
    <label for="codigo">Código postal</label>
    <input id="codigo" maxlength="5" aria-describedby="ayuda">
    <p id="ayuda">Escribe 5 dígitos</p>
    <button id="enviar" disabled>Enviar</button>
  </form>
  <p id="estado"></p>
  <script>
    const codigo = document.querySelector("#codigo");
    const ayuda = document.querySelector("#ayuda");
    const boton = document.querySelector("#enviar");

    codigo.addEventListener("input", () => {
      const v = codigo.value;
      if (/[^0-9]/.test(v)) {
        ayuda.textContent = "Sólo números";
        boton.disabled = true;
      } else if (v.length < 5) {
        ayuda.textContent = "Faltan " + (5 - v.length) + " dígitos";
        boton.disabled = true;
      } else {
        ayuda.textContent = "Código completo";
        boton.disabled = false;
      }
    });

    document.querySelector("#form-cp").addEventListener("submit", (e) => {
      e.preventDefault();
      boton.disabled = true;
      boton.textContent = "Enviando...";
      document.querySelector("#estado").textContent = "Código " + codigo.value + " enviado";
    });
  </script>
</body>
</html>`,
        hints: [
          "¿Qué expresión regular detecta un carácter que NO es dígito?",
          "`/[^0-9]/.test(v)` es `true` si hay algo distinto de 0-9. Revisa eso primero, luego la longitud.",
          "`boton.disabled = true` o `false` según el caso.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: `print($("#enviar").disabled);
escribir("#codigo", "445");
print(texto("#ayuda"));
print($("#enviar").disabled);
escribir("#codigo", "44510");
print(texto("#ayuda"));
print($("#enviar").disabled);`,
            expectedStdout: "true\nFaltan 2 dígitos\ntrue\nCódigo completo\nfalse\n",
            visible: true,
            description: "Incompleto y completo",
          },
          {
            stdin: `escribir("#codigo", "44a10");
print(texto("#ayuda"));
print($("#enviar").disabled);
escribir("#codigo", "");
print(texto("#ayuda"));
print($("#enviar").disabled);`,
            expectedStdout: "Sólo números\ntrue\nFaltan 5 dígitos\ntrue\n",
            description: "Letras y campo vacío",
          },
          {
            stdin: `escribir("#codigo", "45079");
enviar("#form-cp");
print(texto("#estado"));
print($("#enviar").disabled);
print(texto("#enviar"));
print(navegaciones().length);`,
            expectedStdout: "Código 45079 enviado\ntrue\nEnviando...\n0\n",
            description: "Enviar un código válido",
          },
        ],
      },
    },
  ],
});
