import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "display",
  title: "display: block, inline, inline-block y none",
  description:
    "Decide si un elemento ocupa su propio renglón, fluye con el texto, se comporta como bloque en línea o desaparece.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Cómo se acomoda cada caja

| \`display\` | Comportamiento | De fábrica en |
| --- | --- | --- |
| \`block\` | Empieza renglón nuevo y ocupa todo el ancho. Acepta \`width\`, \`height\` y márgenes verticales. | \`div\`, \`p\`, \`h1\`, \`section\` |
| \`inline\` | Fluye dentro del texto. **Ignora** \`width\`, \`height\` y márgenes verticales. | \`span\`, \`a\`, \`strong\` |
| \`inline-block\` | Fluye en línea **pero** respeta tamaño, padding y márgenes. | \`button\`, \`input\` |
| \`none\` | No se dibuja ni ocupa espacio. | \`head\`, \`script\` |

\`\`\`css
nav li { display: inline-block; }   /* menú horizontal */
.oculto { display: none; }           /* desaparece */
.etiqueta { display: block; }        /* un span en su propio renglón */
\`\`\``,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>display</title>
  <style>
    span { background-color: #fef3c7; width: 200px; }
    .bloque { display: block; }
    .en-linea { display: inline-block; width: 120px; padding: 8px; background-color: #e0f2fe; }
    .oculto { display: none; }
  </style>
</head>
<body>
  <p>Un <span>span normal ignora el width</span> y sigue el texto.</p>
  <p>Este <span class="bloque">span con display: block</span> rompe el renglón.</p>
  <p><span class="en-linea">inline-block</span><span class="en-linea">sí respeta</span></p>
  <p class="oculto">Este párrafo no se ve.</p>
</body>
</html>`,
      explanation:
        "Compara en la vista previa: el primer `span` ignora su `width`; los `inline-block` lo respetan y quedan lado a lado; el último párrafo ni siquiera ocupa espacio.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "Le pones `width: 150px` a un `<a>` y no cambia nada. ¿Por qué?",
      options: [
        "Los enlaces no aceptan CSS",
        "`<a>` es `inline` de fábrica e ignora `width`; necesita `inline-block` o `block`",
        "Falta `!important`",
        "Hay que usar `max-width`",
      ],
      correctIndex: 1,
      explanation: "Los elementos `inline` toman el tamaño de su texto.",
    },
    {
      type: "fill_blank",
      prompt: "Pon los elementos del menú lado a lado respetando su padding, y esconde el aviso.",
      template: `nav li {
  display: {{0}};
  padding: 8px 12px;
}
.aviso-cerrado {
  display: {{1}};
}`,
      blanks: [{ answer: "inline-block" }, { answer: "none" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Menú horizontal y aviso oculto

Escribe el CSS:

1. \`nav li\`: \`display: inline-block\` y \`margin-right: 8px\`.
2. \`.oculto\`: \`display: none\` (ya está aplicada al aviso \`#aviso\`).
3. \`.etiqueta\`: \`display: block\` (es un \`span\` que debe ir en su propio renglón).

No modifiques el HTML.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Menú</title>
  <style>
    nav ul { padding-left: 0; }
    /* TODO: nav li, .oculto y .etiqueta */
  </style>
</head>
<body>
  <nav>
    <ul>
      <li><a href="#inicio">Inicio</a></li>
      <li><a href="#talleres">Talleres</a></li>
      <li><a href="#contacto">Contacto</a></li>
    </ul>
  </nav>
  <p id="bienvenida"><span class="etiqueta">Nuevo</span> Ya abrieron los talleres de verano.</p>
  <p id="aviso" class="oculto">Las inscripciones están cerradas.</p>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Menú</title>
  <style>
    nav ul { padding-left: 0; }
    nav li {
      display: inline-block;
      margin-right: 8px;
    }
    .oculto {
      display: none;
    }
    .etiqueta {
      display: block;
    }
  </style>
</head>
<body>
  <nav>
    <ul>
      <li><a href="#inicio">Inicio</a></li>
      <li><a href="#talleres">Talleres</a></li>
      <li><a href="#contacto">Contacto</a></li>
    </ul>
  </nav>
  <p id="bienvenida"><span class="etiqueta">Nuevo</span> Ya abrieron los talleres de verano.</p>
  <p id="aviso" class="oculto">Las inscripciones están cerradas.</p>
</body>
</html>`,
        hints: [
          "¿Qué valor de `display` pone elementos lado a lado pero respeta márgenes?",
          "Un elemento con `display: none` no ocupa espacio.",
          "Un `span` es `inline` de fábrica; `display: block` lo manda a su propio renglón.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: `print(css("nav li", "display"));`,
            expectedStdout: "inline-block\n",
            visible: true,
            description: "Los elementos del menú quedan en línea",
          },
          {
            stdin: `print(css("#aviso", "display"));
print(css("#bienvenida", "display"));`,
            expectedStdout: "none\nblock\n",
            visible: false,
            description: "El aviso se oculta y el otro párrafo no",
          },
          {
            stdin: `print(css(".etiqueta", "display"));
print(css("nav li", "margin-right"));`,
            expectedStdout: "block\n8px\n",
            visible: false,
            description: "La etiqueta es bloque y el menú tiene separación",
          },
        ],
      },
    },
  ],
});
