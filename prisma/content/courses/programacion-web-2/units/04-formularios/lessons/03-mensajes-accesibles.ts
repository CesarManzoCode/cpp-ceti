import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "mensajes-accesibles",
  title: "Mensajes de error accesibles",
  description:
    "Muestra cada error junto a su campo, márcalo con aria-invalid, enlázalo con aria-describedby y lleva el foco al primer campo con problemas.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Errores que todos pueden percibir

Un borde rojo no basta: quien usa lector de pantalla no lo ve, y quien no distingue colores tampoco. Un error accesible:

1. Tiene **texto** junto al campo: \`<p id="error-correo">Escribe un correo con @</p>\`.
2. Está **enlazado** al campo: \`<input id="correo" aria-describedby="error-correo">\`. El lector lee el error al entrar al campo.
3. Marca el campo: \`aria-invalid="true"\` (y \`"false"\` cuando se corrige).
4. Se **anuncia**: el contenedor del error lleva \`role="alert"\` (o \`aria-live="polite"\`).
5. Mueve el **foco** al primer campo con error: \`campo.focus()\`.

\`\`\`html
<label for="correo">Correo</label>
<input id="correo" aria-describedby="error-correo">
<p id="error-correo" role="alert"></p>
\`\`\`

\`novalidate\` en el \`<form>\` apaga los globos nativos del navegador cuando quieres mostrar tus propios mensajes.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Errores accesibles</title>
</head>
<body>
  <form id="form" novalidate>
    <label for="correo">Correo</label>
    <input id="correo" aria-describedby="error-correo">
    <p id="error-correo" role="alert"></p>
    <button>Enviar</button>
  </form>
  <script>
    const campo = document.querySelector("#correo");
    const error = document.querySelector("#error-correo");

    document.querySelector("#form").addEventListener("submit", (e) => {
      e.preventDefault();
      if (!campo.value.includes("@")) {
        error.textContent = "Escribe un correo con @";
        campo.setAttribute("aria-invalid", "true");
        campo.focus();
      } else {
        error.textContent = "";
        campo.setAttribute("aria-invalid", "false");
      }
      console.log(campo.getAttribute("aria-invalid") + ": " + error.textContent);
    });

    campo.value = "ana.ceti.mx";
    document.querySelector("#form").requestSubmit();
    console.log(document.activeElement.id);
  </script>
</body>
</html>`,
      explanation:
        "Tras el envío fallido el campo queda marcado, el mensaje está en el párrafo enlazado y el foco quedó en el correo (`document.activeElement`).",
      runnable: true,
      expectedOutput: `true: Escribe un correo con @
correo`,
    },
    {
      type: "quiz",
      question: "¿Para qué sirve `aria-describedby=\"error-correo\"` en el `<input>`?",
      options: [
        "Pinta el borde del campo en rojo.",
        "Hace que el lector de pantalla lea el texto de `#error-correo` al enfocar el campo.",
        "Impide enviar el formulario.",
        "Valida que el correo tenga @.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "ARIA no cambia la apariencia; eso lo haces con CSS.",
        "",
        "ARIA no bloquea nada: sólo describe.",
        "La validación la haces tú en JavaScript.",
      ],
      explanation:
        "`aria-describedby` asocia un texto descriptivo al campo. Junto con `aria-invalid`, el usuario sabe que hay un error y cuál es.",
    },
    {
      type: "fill_blank",
      prompt:
        "Enlaza el campo con su mensaje, márcalo como inválido y haz que el mensaje se anuncie de inmediato.",
      template: `<input id="cp" aria-{{0}}="error-cp" aria-{{1}}="true">
<p id="error-cp" role="{{2}}">El código postal debe tener 5 dígitos</p>`,
      blanks: [
        { answer: "describedby" },
        { answer: "invalid" },
        { answer: "alert" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Registro accesible

El formulario \`#registro\` (con \`novalidate\`) tiene \`#correo\` y \`#clave\`, cada uno con su párrafo de error (\`#error-correo\`, \`#error-clave\`), y un párrafo \`#exito\`.

Al enviar (\`submit\`), **siempre** evita la recarga y revisa:

- **Correo**: debe incluir \`@\`. Error: \`Escribe un correo con @\`.
- **Contraseña**: 8 caracteres o más. Error: \`La contraseña necesita 8 caracteres o más\`.

Para **cada** campo: si tiene error, escribe el mensaje en su párrafo y pon \`aria-invalid="true"\`; si está bien, vacía su párrafo y pon \`aria-invalid="false"\`.

- Si hubo algún error: lleva el **foco** al primer campo con error (correo antes que contraseña) y deja \`#exito\` vacío.
- Si no hubo errores: \`#exito\` dice \`Registro enviado\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Registro</title>
  <style>
    body { font-family: sans-serif; }
    form { display: grid; gap: 6px; max-width: 320px; }
    [aria-invalid="true"] { border: 2px solid #b91c1c; }
    .error { color: #b91c1c; margin: 0; }
  </style>
</head>
<body>
  <h1>Crea tu cuenta</h1>
  <form id="registro" novalidate>
    <label for="correo">Correo</label>
    <input id="correo" aria-describedby="error-correo">
    <p id="error-correo" class="error" role="alert"></p>
    <label for="clave">Contraseña</label>
    <input id="clave" type="password" aria-describedby="error-clave">
    <p id="error-clave" class="error" role="alert"></p>
    <button>Registrarme</button>
  </form>
  <p id="exito" role="status"></p>
  <script>
    const form = document.querySelector("#registro");

    function marcar(campo, error, mensaje) {
      // TODO: si mensaje no está vacío, muéstralo y aria-invalid="true";
      // si está vacío, limpia y aria-invalid="false"
    }

    form.addEventListener("submit", (e) => {
      // TODO
    });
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
    form { display: grid; gap: 6px; max-width: 320px; }
    [aria-invalid="true"] { border: 2px solid #b91c1c; }
    .error { color: #b91c1c; margin: 0; }
  </style>
</head>
<body>
  <h1>Crea tu cuenta</h1>
  <form id="registro" novalidate>
    <label for="correo">Correo</label>
    <input id="correo" aria-describedby="error-correo">
    <p id="error-correo" class="error" role="alert"></p>
    <label for="clave">Contraseña</label>
    <input id="clave" type="password" aria-describedby="error-clave">
    <p id="error-clave" class="error" role="alert"></p>
    <button>Registrarme</button>
  </form>
  <p id="exito" role="status"></p>
  <script>
    const form = document.querySelector("#registro");

    function marcar(campo, error, mensaje) {
      error.textContent = mensaje;
      campo.setAttribute("aria-invalid", mensaje === "" ? "false" : "true");
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const correo = document.querySelector("#correo");
      const clave = document.querySelector("#clave");
      const exito = document.querySelector("#exito");

      const msjCorreo = correo.value.includes("@") ? "" : "Escribe un correo con @";
      const msjClave = clave.value.length >= 8 ? "" : "La contraseña necesita 8 caracteres o más";

      marcar(correo, document.querySelector("#error-correo"), msjCorreo);
      marcar(clave, document.querySelector("#error-clave"), msjClave);

      if (msjCorreo !== "") {
        correo.focus();
        exito.textContent = "";
      } else if (msjClave !== "") {
        clave.focus();
        exito.textContent = "";
      } else {
        exito.textContent = "Registro enviado";
      }
    });
  </script>
</body>
</html>`,
        hints: [
          "¿Qué pasa con el mensaje de error de un campo que el usuario ya corrigió?",
          "Calcula primero los dos mensajes (vacío = sin error) y luego aplícalos con `marcar`.",
          "El foco va al correo si tiene error; si no, a la contraseña si ella tiene error.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: `escribir("#correo", "ana.gmail.com");
escribir("#clave", "secreta123");
enviar("#registro");
print(texto("#error-correo"));
print(attr("#correo", "aria-invalid"));
print(attr("#clave", "aria-invalid"));
print(document.activeElement.id);
print("[" + texto("#exito") + "]");`,
            expectedStdout: "Escribe un correo con @\ntrue\nfalse\ncorreo\n[]\n",
            visible: true,
            description: "Correo inválido",
          },
          {
            stdin: `escribir("#correo", "ana@ceti.mx");
escribir("#clave", "corta");
enviar("#registro");
print(texto("#error-clave"));
print(attr("#correo", "aria-invalid"));
print(attr("#clave", "aria-invalid"));
print(document.activeElement.id);
print("[" + texto("#exito") + "]");`,
            expectedStdout:
              "La contraseña necesita 8 caracteres o más\nfalse\ntrue\nclave\n[]\n",
            description: "Contraseña corta",
          },
          {
            stdin: `escribir("#correo", "x");
escribir("#clave", "1");
enviar("#registro");
print(document.activeElement.id);
escribir("#correo", "luis@ceti.mx");
escribir("#clave", "contraseña1");
enviar("#registro");
print("[" + texto("#error-correo") + "]");
print("[" + texto("#error-clave") + "]");
print(attr("#correo", "aria-invalid") + " " + attr("#clave", "aria-invalid"));
print(texto("#exito"));
print(navegaciones().length);`,
            expectedStdout: "correo\n[]\n[]\nfalse false\nRegistro enviado\n0\n",
            description: "Corregir ambos campos",
          },
        ],
      },
    },
  ],
});
