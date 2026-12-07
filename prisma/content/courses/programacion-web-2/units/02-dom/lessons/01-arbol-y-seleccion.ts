import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "arbol-y-seleccion",
  title: "El árbol y cómo seleccionar",
  description:
    "Entiende el documento como un árbol de nodos y encuentra elementos con querySelector y querySelectorAll.",
  estimatedMinutes: 13,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# El DOM es un árbol

Cuando el navegador lee tu HTML construye el **DOM** (*Document Object Model*): un árbol donde cada etiqueta es un nodo con padre e hijos. JavaScript lo recorre a través del objeto \`document\`.

Para encontrar elementos usas **los mismos selectores de CSS**:

\`\`\`js
document.querySelector("#titulo");        // el PRIMERO que coincide (o null)
document.querySelectorAll(".materia");    // TODOS los que coinciden (lista)
document.querySelector("#menu a.activo"); // cualquier selector de CSS sirve
\`\`\`

- \`querySelectorAll\` regresa una lista: tiene \`length\` y \`forEach\`.
- Para leer el texto de un elemento: \`elemento.textContent\`.
- Si nada coincide, \`querySelector\` regresa \`null\`: leer \`.textContent\` de \`null\` lanza un error.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Horario</title>
</head>
<body>
  <h1 id="titulo">Horario 5A</h1>
  <ul id="materias">
    <li class="materia">Programación Web II</li>
    <li class="materia">Bases de datos</li>
    <li class="materia extra">Inglés</li>
  </ul>
  <script>
    const titulo = document.querySelector("#titulo");
    console.log(titulo.textContent);

    const materias = document.querySelectorAll(".materia");
    console.log(materias.length);
    materias.forEach((li) => console.log("* " + li.textContent));

    console.log(document.querySelector(".extra").textContent);
    console.log(document.querySelector(".no-existe"));
  </script>
</body>
</html>`,
      explanation:
        "`querySelectorAll` encontró los tres `<li>`; `forEach` los recorre en orden de documento. El último `console.log` muestra `null`: no hay ningún elemento con esa clase.",
      runnable: true,
      expectedOutput: `Horario 5A
3
* Programación Web II
* Bases de datos
* Inglés
Inglés
null`,
    },
    {
      type: "quiz",
      question:
        "En una página con cinco `<li>`, ¿qué regresa `document.querySelector(\"li\")`?",
      options: [
        "Una lista con los cinco `<li>`.",
        "Sólo el primer `<li>` del documento.",
        "El último `<li>`.",
        "`null`, porque hay más de uno.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Eso hace `querySelectorAll`.",
        "",
        "Busca en orden de documento y se detiene en el primero.",
        "Sólo regresa `null` cuando NO hay coincidencias.",
      ],
      explanation:
        "`querySelector` regresa el primer elemento que coincide; `querySelectorAll`, todos.",
    },
    {
      type: "fill_blank",
      prompt:
        "Guarda el primer `<li>` de `#lista` y todos los `<li>` de `#lista`; imprime el texto del primero y cuántos hay.",
      template: `const primero = document.{{0}}("#lista li");
const todos = document.{{1}}("#lista li");
console.log(primero.{{2}});
console.log(todos.{{3}});`,
      blanks: [
        { answer: "querySelector" },
        { answer: "querySelectorAll" },
        { answer: "textContent" },
        { answer: "length" },
      ],
    },
    {
      type: "matching",
      prompt: "Relaciona cada selector con lo que encuentra.",
      pairs: [
        { left: "#menu", right: "El elemento con id=\"menu\"" },
        { left: ".activo", right: "Elementos con la clase activo" },
        { left: "ul li", right: "Los li que están dentro de un ul" },
        { left: "button[disabled]", right: "Botones con el atributo disabled" },
        { left: "li:first-child", right: "Cada li que es el primer hijo de su padre" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Resumen del horario

La página tiene una lista \`#materias\` y tres párrafos: \`#total\`, \`#primera\` y \`#ultima\`.

Declara \`function actualizarResumen()\` que **lea el DOM** y escriba:

- en \`#total\`: \`"N materias"\`, donde N es el número de \`<li>\` **dentro de \`#materias\`** (todos, tengan o no clase);
- en \`#primera\`: \`"Primera: "\` + el texto del primer \`<li>\`;
- en \`#ultima\`: \`"Última: "\` + el texto del último \`<li>\`.

Si la lista está vacía escribe \`0 materias\`, \`Primera: ninguna\` y \`Última: ninguna\`.

Llama a \`actualizarResumen()\` al cargar la página. La comprobación además **agrega o quita** materias de la lista y vuelve a llamar tu función, así que no escribas los textos a mano.

Con la lista del editor la página debe mostrar:

\`\`\`
3 materias
Primera: Programación Web II
Última: Inglés
\`\`\``,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Resumen del horario</title>
  <style>
    body { font-family: sans-serif; }
    #total { font-weight: bold; }
  </style>
</head>
<body>
  <h1>Mi horario</h1>
  <ul id="materias">
    <li class="materia">Programación Web II</li>
    <li class="materia">Bases de datos</li>
    <li class="materia">Inglés</li>
  </ul>
  <p id="total"></p>
  <p id="primera"></p>
  <p id="ultima"></p>
  <script>
    function actualizarResumen() {
      // TODO: selecciona los li de #materias y escribe los tres textos
    }

    actualizarResumen();
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Resumen del horario</title>
  <style>
    body { font-family: sans-serif; }
    #total { font-weight: bold; }
  </style>
</head>
<body>
  <h1>Mi horario</h1>
  <ul id="materias">
    <li class="materia">Programación Web II</li>
    <li class="materia">Bases de datos</li>
    <li class="materia">Inglés</li>
  </ul>
  <p id="total"></p>
  <p id="primera"></p>
  <p id="ultima"></p>
  <script>
    function actualizarResumen() {
      const items = document.querySelectorAll("#materias li");
      document.querySelector("#total").textContent = items.length + " materias";
      if (items.length === 0) {
        document.querySelector("#primera").textContent = "Primera: ninguna";
        document.querySelector("#ultima").textContent = "Última: ninguna";
        return;
      }
      const primera = items[0].textContent.trim();
      const ultima = items[items.length - 1].textContent.trim();
      document.querySelector("#primera").textContent = "Primera: " + primera;
      document.querySelector("#ultima").textContent = "Última: " + ultima;
    }

    actualizarResumen();
  </script>
</body>
</html>`,
        hints: [
          "¿Qué selector encuentra todos los `<li>` dentro de `#materias`, sin depender de su clase?",
          "`querySelectorAll` regresa una lista: el primero es `items[0]` y el último `items[items.length - 1]`.",
          "Revisa `items.length === 0` antes de leer `items[0].textContent`.",
        ],
        difficulty: "easy",
        xpReward: 24,
        testCases: [
          {
            stdin: `print(texto("#total"));
print(texto("#primera"));
print(texto("#ultima"));`,
            expectedStdout:
              "3 materias\nPrimera: Programación Web II\nÚltima: Inglés\n",
            visible: true,
            description: "Resumen al cargar",
          },
          {
            stdin: `var li = document.createElement("li");
li.textContent = "Cálculo";
$("#materias").appendChild(li);
actualizarResumen();
print(texto("#total"));
print(texto("#ultima"));`,
            expectedStdout: "4 materias\nÚltima: Cálculo\n",
            description: "La comprobación agrega un li sin clase",
          },
          {
            stdin: `$("#materias").innerHTML = "";
actualizarResumen();
print(texto("#total"));
print(texto("#primera"));
print(texto("#ultima"));`,
            expectedStdout: "0 materias\nPrimera: ninguna\nÚltima: ninguna\n",
            description: "Lista vacía",
          },
        ],
      },
    },
  ],
});
