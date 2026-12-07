import { defineLesson } from "../../../../../authoring";

export const leccion05 = defineLesson({
  slug: "integrador-feria-proyectos",
  title: "Integrador: registro a la Feria de Proyectos",
  description:
    "Junta todo el curso en una página: HTML semántico y accesible, CSS con grid responsivo y un botón con JavaScript.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Una página completa, de principio a fin

El proyecto final junta las tres capas que viste en el curso:

| Capa | Qué aporta | Lo que debe tener |
| --- | --- | --- |
| **HTML** | Estructura y significado | \`lang="es"\`, \`viewport\`, \`header\` / \`main\` / \`footer\`, **un solo** \`h1\`, \`label\` para cada campo |
| **CSS** | Presentación | Grid **mobile-first**: 1 columna en celular, 2 desde 768px |
| **JavaScript** | Comportamiento | Un clic lee el campo y escribe una confirmación |

Orden de trabajo recomendado:

1. Escribe el HTML **sin estilos** y revisa que se entienda solo.
2. Agrega el CSS empezando por el celular; luego la media query.
3. Al final, el \`<script>\` (al final del \`<body>\`).

Un detalle de accesibilidad: un párrafo con \`aria-live="polite"\` hace que los lectores de pantalla **anuncien** el texto que JavaScript le pone, sin que la persona tenga que buscarlo.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Boletín</title>
  <style>
    body { font-family: system-ui, sans-serif; margin: 0; }
    header, main, footer { padding: 16px; }
    #aviso { color: #15803d; }
  </style>
</head>
<body>
  <header><h1>Boletín del CETI</h1></header>
  <main>
    <label for="correo">Correo</label>
    <input id="correo" type="email">
    <button type="button" id="suscribir">Suscribirme</button>
    <p id="aviso" aria-live="polite"></p>
  </main>
  <footer>CETI Guadalajara</footer>
  <script>
    const correo = document.querySelector("#correo");
    const aviso = document.querySelector("#aviso");
    document.querySelector("#suscribir").addEventListener("click", function () {
      const valor = correo.value.trim();
      if (valor === "") {
        aviso.textContent = "Escribe tu correo.";
      } else {
        aviso.textContent = "Te escribiremos a " + valor;
      }
    });
  </script>
</body>
</html>`,
      explanation:
        "El patrón del integrador en pequeño: leer un campo con `.value`, decidir con `if` y escribir el resultado con `textContent`. Prueba en la vista previa con el campo vacío y con un correo.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "¿Qué propiedad lee lo que el usuario escribió en un `<input>`?",
      options: ["`textContent`", "`value`", "`innerHTML`", "`placeholder`"],
      correctIndex: 1,
      feedbackPerOption: [
        "Un `<input>` no tiene texto interno: su `textContent` siempre está vacío.",
        "",
        "`innerHTML` es el HTML de adentro; un `<input>` no tiene.",
        "`placeholder` es la pista gris, no lo que escribió el usuario.",
      ],
      explanation: "`input.value` es el texto actual del campo (siempre como texto).",
    },
    {
      type: "matching",
      prompt: "Relaciona cada requisito del integrador con la capa que lo resuelve.",
      pairs: [
        { left: "Un solo h1 y landmarks", right: "HTML semántico" },
        { left: "Dos columnas desde 768px", right: "CSS con media query" },
        { left: "Mensaje al dar clic", right: "JavaScript con addEventListener" },
        { left: "Anunciar el mensaje a lectores de pantalla", right: "aria-live" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Completa la regla mobile-first: una columna por defecto y dos desde 768px.",
      template: `.tarjetas { display: {{0}}; grid-template-columns: 1fr; gap: 16px; }
@media ({{1}}: 768px) {
  .tarjetas { grid-template-columns: repeat(2, 1fr); }
}`,
      blanks: [{ answer: "grid" }, { answer: "min-width" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Registro a la Feria de Proyectos

Completa la página para que cumpla **todo** esto:

**HTML**
- \`header\`, \`main\` y \`footer\` como hijos directos de \`body\`; un solo \`h1\` (en el header).
- Un \`<label for="nombre">\` asociado a \`<input id="nombre" type="text">\`.
- Un \`<button id="apartar" type="button">\` y un \`<p id="confirmacion" aria-live="polite">\`.

**CSS** (mobile-first)
- \`.tarjetas\`: \`display: grid\`, \`grid-template-columns: 1fr\`, \`gap: 16px\`.
- Desde \`768px\` (\`min-width\`): \`grid-template-columns: repeat(2, 1fr)\`.

**JavaScript** — al dar clic en \`#apartar\`:
- Lee el nombre **sin espacios sobrantes**.
- Vacío → \`Escribe tu nombre para apartar tu lugar.\`
- Con nombre → \`¡Listo, Mariana! Tu lugar está apartado.\` (con el nombre escrito).`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Feria de Proyectos</title>
  <style>
    body { font-family: system-ui, sans-serif; margin: 0; }
    header, main, footer { padding: 16px; }
    .tarjetas article { background-color: #e0f2fe; padding: 12px; }
    /* TODO: grid de una columna y media query desde 768px */
  </style>
</head>
<body>
  <header>
    <h1>Feria de Proyectos CETI</h1>
  </header>
  <main>
    <section class="tarjetas">
      <article>
        <h2>Robótica</h2>
        <p>Brazos y carritos programados por alumnos de Mecatrónica.</p>
      </article>
      <article>
        <h2>Software</h2>
        <p>Apps y páginas web de Desarrollo de Software.</p>
      </article>
    </section>
    <section>
      <h2>Aparta tu lugar</h2>
      <!-- TODO: label, input, botón y párrafo de confirmación -->
    </section>
  </main>
  <!-- TODO: footer -->
  <script>
    // TODO: al dar clic en #apartar, escribe la confirmación
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Feria de Proyectos</title>
  <style>
    body { font-family: system-ui, sans-serif; margin: 0; }
    header, main, footer { padding: 16px; }
    .tarjetas article { background-color: #e0f2fe; padding: 12px; }
    .tarjetas {
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
    }
    @media (min-width: 768px) {
      .tarjetas { grid-template-columns: repeat(2, 1fr); }
    }
  </style>
</head>
<body>
  <header>
    <h1>Feria de Proyectos CETI</h1>
  </header>
  <main>
    <section class="tarjetas">
      <article>
        <h2>Robótica</h2>
        <p>Brazos y carritos programados por alumnos de Mecatrónica.</p>
      </article>
      <article>
        <h2>Software</h2>
        <p>Apps y páginas web de Desarrollo de Software.</p>
      </article>
    </section>
    <section>
      <h2>Aparta tu lugar</h2>
      <label for="nombre">Tu nombre</label>
      <input id="nombre" type="text">
      <button id="apartar" type="button">Apartar lugar</button>
      <p id="confirmacion" aria-live="polite"></p>
    </section>
  </main>
  <footer>
    <p>CETI Guadalajara · Feria de Proyectos</p>
  </footer>
  <script>
    const campo = document.querySelector("#nombre");
    const confirmacion = document.querySelector("#confirmacion");
    const boton = document.querySelector("#apartar");

    boton.addEventListener("click", function () {
      const nombre = campo.value.trim();
      if (nombre === "") {
        confirmacion.textContent = "Escribe tu nombre para apartar tu lugar.";
      } else {
        confirmacion.textContent = "¡Listo, " + nombre + "! Tu lugar está apartado.";
      }
    });
  </script>
</body>
</html>`,
        hints: [
          "¿Qué tres landmarks deben ser hijos directos de `body`, y cuál de ellos falta en el código inicial?",
          "El `for` del label debe ser igual al `id` del input; el botón lleva `type=\"button\"`.",
          "En el clic: `const nombre = campo.value.trim();` y luego un `if (nombre === \"\")`.",
          "Mobile-first: la regla sin media query es la de una columna; la de dos va dentro de `@media (min-width: 768px)`.",
        ],
        difficulty: "hard",
        xpReward: 35,
        testCases: [
          {
            stdin: `print(existe("body > header"), existe("body > main"), existe("body > footer"));
print(cuenta("h1"), attr("html", "lang"));`,
            expectedStdout: "true true true\n1 es\n",
            visible: true,
            description: "Estructura semántica de la página",
          },
          {
            stdin: `var f = attr("label[for]", "for");
print(cuenta("label[for]"), etiqueta("#" + f));
print(attr("#confirmacion", "aria-live"));
print(attr("#apartar", "type"));`,
            expectedStdout: "1 input\npolite\nbutton\n",
            visible: false,
            description: "Formulario accesible",
          },
          {
            stdin: `@ancho 375
print(css(".tarjetas", "display"));
print(css(".tarjetas", "grid-template-columns"));`,
            expectedStdout: "grid\n1fr\n",
            visible: false,
            description: "Celular: una columna",
          },
          {
            stdin: `var c = css(".tarjetas", "grid-template-columns").split(" ").join("");
print(c === "repeat(2,1fr)" || c === "1fr1fr" ? "2 columnas" : c);`,
            expectedStdout: "2 columnas\n",
            visible: false,
            description: "Escritorio: dos columnas",
          },
          {
            stdin: `escribir("#nombre", "  Mariana ");
click("#apartar");
print(texto("#confirmacion"));`,
            expectedStdout: "¡Listo, Mariana! Tu lugar está apartado.\n",
            visible: false,
            description: "Confirma con el nombre sin espacios sobrantes",
          },
          {
            stdin: `click("#apartar");
print(texto("#confirmacion"));
escribir("#nombre", "Iván");
click("#apartar");
print(texto("#confirmacion"));`,
            expectedStdout:
              "Escribe tu nombre para apartar tu lugar.\n¡Listo, Iván! Tu lugar está apartado.\n",
            visible: false,
            description: "Campo vacío y luego con nombre",
          },
        ],
      },
    },
  ],
});
