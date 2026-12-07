import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "texto-atributos-clases",
  title: "Cambiar texto, atributos, clases y estilos",
  description:
    "Modifica lo que ya existe en la página: textContent, setAttribute, classList y style.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Modificar un elemento

Una vez que tienes un elemento, puedes cambiar casi todo:

\`\`\`js
const aviso = document.querySelector("#aviso");
aviso.textContent = "Guardado";            // texto (seguro)
aviso.setAttribute("role", "status");      // cualquier atributo
aviso.getAttribute("role");                // "status"
aviso.classList.add("exito");              // agrega una clase
aviso.classList.remove("error");           // quita una clase
aviso.classList.toggle("oculto");          // pone o quita
aviso.classList.contains("exito");         // true / false
aviso.style.color = "green";               // estilo en línea
\`\`\`

**Prefiere clases** sobre \`style\`: el diseño se queda en el CSS y JavaScript sólo decide qué clase aplica.

**Usa \`textContent\`**, no \`innerHTML\`, para mostrar texto que escribió un usuario: \`innerHTML\` interpretaría \`<script>\` o \`<img onerror=...>\` como HTML real (ataque XSS).`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Modificar</title>
  <style>
    .activo { font-weight: bold; }
  </style>
</head>
<body>
  <p id="estado">Sin conexión</p>
  <a id="enlace" href="#">Portal</a>
  <script>
    const estado = document.querySelector("#estado");
    estado.textContent = "Conectado";
    estado.classList.add("activo");
    console.log(estado.textContent, estado.classList.contains("activo"));

    const enlace = document.querySelector("#enlace");
    enlace.setAttribute("href", "https://www.ceti.mx");
    console.log(enlace.getAttribute("href"));

    estado.classList.toggle("activo");
    console.log(estado.className === "");

    estado.style.color = "green";
    console.log(estado.style.color);
  </script>
</body>
</html>`,
      explanation:
        "`toggle` quitó la clase porque ya estaba, así que `className` quedó vacío. `style.color` sólo lee estilos **en línea**, los que tú pusiste con JavaScript.",
      runnable: true,
      expectedOutput: `Conectado true
https://www.ceti.mx
true
green`,
    },
    {
      type: "quiz",
      question:
        "Vas a mostrar el comentario que escribió un usuario. ¿Qué línea es la segura?",
      options: [
        "`caja.innerHTML = comentario;`",
        "`caja.textContent = comentario;`",
        "`caja.outerHTML = comentario;`",
        "`document.write(comentario);`",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "`innerHTML` interpreta etiquetas: un comentario con `<img src=x onerror=...>` ejecutaría código.",
        "",
        "`outerHTML` también interpreta HTML y además reemplaza el elemento completo.",
        "`document.write` interpreta HTML y en una página ya cargada la borra.",
      ],
      explanation:
        "`textContent` trata todo como texto: si el usuario escribe `<b>hola</b>`, se ve literal y no se ejecuta nada.",
    },
    {
      type: "fill_blank",
      prompt:
        "Cambia el texto del botón a `Guardando...`, ponle el atributo `disabled` y agrégale la clase `cargando`.",
      template: `const boton = document.querySelector("#guardar");
boton.{{0}} = "Guardando...";
boton.{{1}}("disabled", "");
boton.classList.{{2}}("cargando");`,
      blanks: [
        { answer: "textContent" },
        { answer: "setAttribute" },
        { answer: "add" },
      ],
    },
    {
      type: "matching",
      prompt: "Relaciona cada método de `classList` con lo que hace.",
      pairs: [
        { left: "add(\"x\")", right: "Agrega la clase x" },
        { left: "remove(\"x\")", right: "Quita la clase x" },
        { left: "toggle(\"x\")", right: "La pone si no está; la quita si está" },
        { left: "contains(\"x\")", right: "Regresa true o false" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Aviso de estado

La página tiene \`<p id="aviso" class="aviso">\` y ya trae el CSS de las clases \`aviso-exito\` (verde) y \`aviso-error\` (rojo).

Declara \`function mostrarAviso(mensaje, tipo)\`, donde \`tipo\` es \`"exito"\` o \`"error"\`:

1. Pone \`mensaje\` como **texto** de \`#aviso\`.
2. Deja en \`#aviso\` exactamente las clases \`aviso\` y \`aviso-<tipo>\` (quita la del tipo anterior si la había).
3. Pone el atributo \`role\`: \`"alert"\` si es error, \`"status"\` si es éxito.

La comprobación llama tu función y revisa el texto, las clases (en orden alfabético), el \`role\` y el color calculado. Por ejemplo, tras \`mostrarAviso("Guardado", "exito")\`:

\`\`\`
Guardado
aviso aviso-exito
status
rgb(21, 128, 61)
\`\`\``,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Aviso</title>
  <style>
    body { font-family: sans-serif; }
    .aviso { padding: 8px; border-radius: 6px; }
    .aviso-exito { color: #15803d; background-color: #dcfce7; }
    .aviso-error { color: #b91c1c; background-color: #fee2e2; }
  </style>
</head>
<body>
  <p id="aviso" class="aviso">Sin cambios</p>
  <script>
    function mostrarAviso(mensaje, tipo) {
      const aviso = document.querySelector("#aviso");
      // TODO: texto, clases y role
    }
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Aviso</title>
  <style>
    body { font-family: sans-serif; }
    .aviso { padding: 8px; border-radius: 6px; }
    .aviso-exito { color: #15803d; background-color: #dcfce7; }
    .aviso-error { color: #b91c1c; background-color: #fee2e2; }
  </style>
</head>
<body>
  <p id="aviso" class="aviso">Sin cambios</p>
  <script>
    function mostrarAviso(mensaje, tipo) {
      const aviso = document.querySelector("#aviso");
      aviso.textContent = mensaje;
      aviso.classList.remove("aviso-exito", "aviso-error");
      aviso.classList.add("aviso-" + tipo);
      aviso.setAttribute("role", tipo === "error" ? "alert" : "status");
    }

    mostrarAviso("Guardado", "exito");
  </script>
</body>
</html>`,
        hints: [
          "¿Qué pasa con la clase `aviso-error` si después muestras un aviso de éxito y no la quitas?",
          "`classList.remove` acepta varias clases: `remove(\"aviso-exito\", \"aviso-error\")`.",
          "El `role` sale de una condición: `tipo === \"error\" ? \"alert\" : \"status\"`.",
        ],
        difficulty: "easy",
        xpReward: 24,
        testCases: [
          {
            stdin: `mostrarAviso("Guardado", "exito");
print(texto("#aviso"));
print(clases("#aviso"));
print(attr("#aviso", "role"));
print(color("#aviso"));`,
            expectedStdout: "Guardado\naviso aviso-exito\nstatus\nrgb(21, 128, 61)\n",
            visible: true,
            description: "Aviso de éxito",
          },
          {
            stdin: `mostrarAviso("Falta el correo", "error");
print(texto("#aviso"));
print(clases("#aviso"));
print(attr("#aviso", "role"));
print(color("#aviso"));`,
            expectedStdout:
              "Falta el correo\naviso aviso-error\nalert\nrgb(185, 28, 28)\n",
            description: "Aviso de error",
          },
          {
            stdin: `mostrarAviso("Revisa los datos", "error");
mostrarAviso("Listo, enviado", "exito");
print(texto("#aviso"));
print(clases("#aviso"));
print(attr("#aviso", "role"));`,
            expectedStdout: "Listo, enviado\naviso aviso-exito\nstatus\n",
            description: "Cambiar de error a éxito quita la clase anterior",
          },
        ],
      },
    },
  ],
});
