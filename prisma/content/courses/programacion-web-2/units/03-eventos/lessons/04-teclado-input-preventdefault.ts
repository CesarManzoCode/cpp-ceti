import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "teclado-input-preventdefault",
  title: "Teclado, input y preventDefault",
  description:
    "Reacciona mientras el usuario escribe, detecta teclas como Enter y Escape, y cancela acciones por defecto del navegador.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Escribir, teclas y acciones por defecto

| Evento | Cuándo ocurre |
| --- | --- |
| \`input\` | Cada vez que cambia el valor de un campo (cada letra). |
| \`change\` | Cuando el campo pierde el foco con un valor distinto (o al marcar una casilla). |
| \`keydown\` | Al presionar una tecla; \`e.key\` dice cuál: \`"Enter"\`, \`"Escape"\`, \`"a"\`… |

Algunos elementos tienen una **acción por defecto**: un enlace navega, un formulario se envía y recarga la página. \`e.preventDefault()\` la cancela para que tu JavaScript decida qué hacer:

\`\`\`js
enlace.addEventListener("click", (e) => {
  e.preventDefault();   // no navega
});
\`\`\``,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Teclado</title>
</head>
<body>
  <input id="nombre">
  <a id="enlace" href="/salir">Salir</a>
  <script>
    const campo = document.querySelector("#nombre");

    campo.addEventListener("input", () => {
      console.log("Escribiste: " + campo.value);
    });
    campo.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        console.log("Enter con: " + campo.value);
      }
    });
    document.querySelector("#enlace").addEventListener("click", (e) => {
      e.preventDefault();
      console.log("Navegación cancelada");
    });

    campo.value = "Ana";
    campo.dispatchEvent(new Event("input"));
    campo.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
    document.querySelector("#enlace").click();
  </script>
</body>
</html>`,
      explanation:
        "`dispatchEvent` simula los eventos desde código para probar. En la página real los dispara el usuario al escribir y presionar Enter.",
      runnable: true,
      expectedOutput: `Escribiste: Ana
Enter con: Ana
Navegación cancelada`,
    },
    {
      type: "quiz",
      question:
        "Quieres mostrar cuántos caracteres lleva un comentario **mientras** se escribe. ¿Qué evento escuchas?",
      options: ["`change`", "`input`", "`submit`", "`load`"],
      correctIndex: 1,
      feedbackPerOption: [
        "`change` en un campo de texto sólo se dispara al salir del campo.",
        "",
        "`submit` es del formulario, al enviarlo.",
        "`load` ocurre una vez, al cargar la página.",
      ],
      explanation: "`input` se dispara con cada cambio del valor: cada letra, borrado o pegado.",
    },
    {
      type: "fill_blank",
      prompt:
        "Al presionar Escape en el campo, bórralo; y evita que el enlace navegue.",
      template: `campo.addEventListener("{{0}}", (e) => {
  if (e.{{1}} === "Escape") {
    campo.value = "";
  }
});
enlace.addEventListener("click", (e) => {
  e.{{2}}();
});`,
      blanks: [
        { answer: "keydown" },
        { answer: "key" },
        { answer: "preventDefault" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Buscador con eco

La página tiene \`<input id="buscar" maxlength="40">\`, \`<p id="eco">\` y \`<p id="contador">\`.

1. En cada \`input\`:
   - \`#eco\` muestra \`"Buscando: "\` + el texto **sin espacios al inicio ni al final**; si queda vacío, muestra \`"Sin búsqueda"\`.
   - \`#contador\` muestra \`"N/40"\`, donde N es la longitud del valor **tal cual** (con espacios).
2. Al presionar **Escape** en el campo (\`keydown\`): vacía el campo, \`#eco\` = \`"Sin búsqueda"\` y \`#contador\` = \`"0/40"\`.

La comprobación escribe en el campo y presiona teclas. Por ejemplo, tras escribir \`tenis\`:

\`\`\`
Buscando: tenis
5/40
\`\`\``,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Buscador</title>
  <style>
    body { font-family: sans-serif; }
    #contador { color: #6b7280; font-size: 14px; }
  </style>
</head>
<body>
  <label for="buscar">Buscar en la tienda</label>
  <input id="buscar" maxlength="40">
  <p id="eco">Sin búsqueda</p>
  <p id="contador">0/40</p>
  <script>
    const campo = document.querySelector("#buscar");

    // TODO: listener de input

    // TODO: listener de keydown para Escape
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Buscador</title>
  <style>
    body { font-family: sans-serif; }
    #contador { color: #6b7280; font-size: 14px; }
  </style>
</head>
<body>
  <label for="buscar">Buscar en la tienda</label>
  <input id="buscar" maxlength="40">
  <p id="eco">Sin búsqueda</p>
  <p id="contador">0/40</p>
  <script>
    const campo = document.querySelector("#buscar");
    const eco = document.querySelector("#eco");
    const contador = document.querySelector("#contador");

    function actualizar() {
      const texto = campo.value.trim();
      eco.textContent = texto === "" ? "Sin búsqueda" : "Buscando: " + texto;
      contador.textContent = campo.value.length + "/40";
    }

    campo.addEventListener("input", actualizar);

    campo.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        campo.value = "";
        actualizar();
      }
    });
  </script>
</body>
</html>`,
        hints: [
          "¿Qué evento te avisa con cada letra que se escribe?",
          "Haz una función `actualizar()` que lea `campo.value` y pinte ambos párrafos; úsala en los dos listeners.",
          "En `keydown`, compara `e.key === \"Escape\"`.",
        ],
        difficulty: "medium",
        xpReward: 26,
        testCases: [
          {
            stdin: `escribir("#buscar", "tenis");
print(texto("#eco"));
print(texto("#contador"));`,
            expectedStdout: "Buscando: tenis\n5/40\n",
            visible: true,
            description: "Escribir una palabra",
          },
          {
            stdin: `escribir("#buscar", "  mochila azul ");
print(texto("#eco"));
print(texto("#contador"));
tecla("#buscar", "Escape");
print("[" + valor("#buscar") + "]");
print(texto("#eco"));
print(texto("#contador"));`,
            expectedStdout:
              "Buscando: mochila azul\n15/40\n[]\nSin búsqueda\n0/40\n",
            description: "Espacios y Escape",
          },
          {
            stdin: `escribir("#buscar", "   ");
print(texto("#eco"));
print(texto("#contador"));
tecla("#buscar", "Enter");
print(texto("#eco"));`,
            expectedStdout: "Sin búsqueda\n3/40\nSin búsqueda\n",
            description: "Sólo espacios; otra tecla no borra",
          },
        ],
      },
    },
  ],
});
