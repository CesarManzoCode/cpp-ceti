import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "selectores",
  title: "Selectores: tipo, clase, id y descendiente",
  description:
    "Elige a qué elementos aplica una regla con selectores de tipo, clase, id, descendiente y grupos.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# ¿A quién le aplica?

| Selector | Ejemplo | Elige |
| --- | --- | --- |
| Tipo | \`p\` | Todos los \`<p>\` |
| Clase | \`.precio\` | Todos los que tengan \`class="precio"\` |
| Id | \`#oferta\` | El único con \`id="oferta"\` |
| Descendiente | \`nav a\` | Los \`<a>\` que estén **dentro** de un \`<nav>\` |
| Grupo | \`h1, h2\` | Los \`h1\` **y** los \`h2\` |

Un elemento puede tener varias clases: \`class="precio destacado"\`. Las clases se reutilizan; un \`id\` es único en la página.

\`\`\`css
.precio { color: #15803d; }
#oferta { background-color: #fef3c7; }
nav a   { color: #b91c1c; }
\`\`\``,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Selectores</title>
  <style>
    h1, h2 { color: #1e40af; }
    .precio { color: #15803d; }
    #oferta { background-color: #fef3c7; }
    nav a { color: #b91c1c; }
  </style>
</head>
<body>
  <nav><a href="#menu">Menú</a></nav>
  <h1>Cafetería</h1>
  <h2>Tortas</h2>
  <p>Jamón <span class="precio">$35</span></p>
  <p id="oferta">Oferta: torta + agua <span class="precio">$45</span></p>
  <p><a href="#menu">Este enlace no está en el nav</a></p>
</body>
</html>`,
      explanation:
        "Sólo el enlace del `nav` sale rojo: `nav a` no alcanza al enlace del último párrafo.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "¿Qué elige el selector `.menu li`?",
      options: [
        "Los elementos que tienen las clases `menu` y `li`",
        "Los `<li>` que están dentro de un elemento con clase `menu`",
        "El elemento con id `menu`",
        "Todos los `<li>` y todos los `.menu`",
      ],
      correctIndex: 1,
      explanation: "El espacio significa \"dentro de\": `li` descendientes de `.menu`.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada selector con lo que elige.",
      pairs: [
        { left: "p", right: "Todos los párrafos" },
        { left: ".aviso", right: "Elementos con class=\"aviso\"" },
        { left: "#principal", right: "El elemento con id=\"principal\"" },
        { left: "footer a", right: "Enlaces dentro del pie" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Escribe los selectores: todos los de clase `precio`, el de id `oferta` y los enlaces dentro de `nav`.",
      template: `{{0}} { color: #15803d; }
{{1}} { background-color: #fef3c7; }
{{2}} { color: #b91c1c; }`,
      blanks: [
        { answer: ".precio" },
        { answer: "#oferta" },
        { answer: "nav a", pattern: "nav\\s+a" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Menú de la cafetería

El HTML ya está listo. Escribe en el \`<style>\` **cuatro** reglas, una con cada tipo de selector:

| Selector | Propiedad | Valor |
| --- | --- | --- |
| tipo \`h1\` | \`color\` | \`#1e40af\` |
| clase \`.precio\` | \`color\` | \`#15803d\` |
| id \`#oferta\` | \`background-color\` | \`#fef3c7\` |
| descendiente \`nav a\` | \`color\` | \`#b91c1c\` |

El enlace del \`footer\` **no** debe volverse rojo. No modifiques el HTML.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Cafetería</title>
  <style>
    body { color: #0f172a; }
    /* TODO: cuatro reglas */
  </style>
</head>
<body>
  <nav>
    <a href="#desayunos">Desayunos</a>
    <a href="#comidas">Comidas</a>
  </nav>
  <h1>Cafetería del plantel</h1>
  <p>Chilaquiles <span class="precio">$45</span></p>
  <p>Molletes <span class="precio">$38</span></p>
  <p id="oferta">Combo del día: torta y agua <span class="precio">$50</span></p>
  <footer>
    <a href="#inicio">Volver arriba</a>
  </footer>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Cafetería</title>
  <style>
    body { color: #0f172a; }
    h1 { color: #1e40af; }
    .precio { color: #15803d; }
    #oferta { background-color: #fef3c7; }
    nav a { color: #b91c1c; }
  </style>
</head>
<body>
  <nav>
    <a href="#desayunos">Desayunos</a>
    <a href="#comidas">Comidas</a>
  </nav>
  <h1>Cafetería del plantel</h1>
  <p>Chilaquiles <span class="precio">$45</span></p>
  <p>Molletes <span class="precio">$38</span></p>
  <p id="oferta">Combo del día: torta y agua <span class="precio">$50</span></p>
  <footer>
    <a href="#inicio">Volver arriba</a>
  </footer>
</body>
</html>`,
        hints: [
          "¿Con qué símbolo empieza un selector de clase y con cuál uno de id?",
          "`.precio` para la clase y `#oferta` para el id.",
          "`nav a` (con espacio) sólo elige los enlaces que están dentro del `nav`.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: `print(color("h1"));
print(color(".precio"));`,
            expectedStdout: "rgb(30, 64, 175)\nrgb(21, 128, 61)\n",
            visible: true,
            description: "Selectores de tipo y de clase",
          },
          {
            stdin: `print(color("#oferta", "background-color"));
print(color("#oferta .precio"));`,
            expectedStdout: "rgb(254, 243, 199)\nrgb(21, 128, 61)\n",
            visible: false,
            description: "Selector de id",
          },
          {
            stdin: `print(color("nav a"));
print(color("footer a"));`,
            expectedStdout: "rgb(185, 28, 28)\nrgb(15, 23, 42)\n",
            visible: false,
            description: "El descendiente sólo pinta los enlaces del nav",
          },
        ],
      },
    },
  ],
});
