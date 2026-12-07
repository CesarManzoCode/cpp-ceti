import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "localstorage-json",
  title: "Persistir con localStorage y JSON",
  description:
    "Guarda el estado en el navegador para que sobreviva a una recarga, y cárgalo de forma segura al iniciar.",
  estimatedMinutes: 15,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Que no se pierda al recargar

\`localStorage\` guarda pares **clave → texto** en el navegador, por sitio, aunque cierres la pestaña:

\`\`\`js
localStorage.setItem("tema", "oscuro");
localStorage.getItem("tema");        // "oscuro"
localStorage.getItem("no-existe");   // null
localStorage.removeItem("tema");
\`\`\`

Sólo guarda **texto**. Para arreglos y objetos usa JSON:

\`\`\`js
localStorage.setItem("notas", JSON.stringify(estado.notas));   // guardar
const texto = localStorage.getItem("notas");                    // leer
estado.notas = texto ? JSON.parse(texto) : [];                  // convertir
\`\`\`

- Si alguien dejó un valor corrupto, \`JSON.parse\` **lanza** un error: envuélvelo en \`try/catch\` y usa un valor por defecto.
- No guardes contraseñas ni datos sensibles: cualquier script de la página puede leerlo.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>localStorage</title>
</head>
<body>
  <script>
    const favoritos = ["Web II", "Bases de datos"];
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
    console.log(localStorage.getItem("favoritos"));

    const leidos = JSON.parse(localStorage.getItem("favoritos"));
    console.log(leidos.length, leidos[1]);

    console.log(localStorage.getItem("no-existe"));
    const seguros = JSON.parse(localStorage.getItem("no-existe")) || [];
    console.log(seguros.length);

    try {
      JSON.parse("{roto");
    } catch (error) {
      console.log("JSON inválido: uso el valor por defecto");
    }
  </script>
</body>
</html>`,
      explanation:
        "Lo guardado es texto en formato JSON. `JSON.parse(null)` da `null`, por eso `|| []` deja un arreglo vacío. Un texto que no es JSON lanza un error que atrapas con `try/catch`.",
      runnable: true,
      expectedOutput: `["Web II","Bases de datos"]
2 Bases de datos
null
0
JSON inválido: uso el valor por defecto`,
    },
    {
      type: "quiz",
      question:
        "¿Qué queda guardado con `localStorage.setItem(\"ids\", [1, 2, 3])` (sin JSON)?",
      options: [
        "El arreglo `[1, 2, 3]`.",
        "El texto `\"1,2,3\"`.",
        "El texto `\"[1,2,3]\"`.",
        "Nada: lanza un error.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "`localStorage` sólo guarda texto.",
        "",
        "Ese sería el resultado con `JSON.stringify`.",
        "No lanza: convierte el arreglo a texto a su manera.",
      ],
      explanation:
        "Sin `JSON.stringify`, el arreglo se convierte con `toString()` y al leerlo ya no es un arreglo. Usa siempre JSON para guardar estructuras.",
    },
    {
      type: "fill_blank",
      prompt: "Completa las funciones para guardar y cargar las tareas.",
      template: `function guardar() {
  localStorage.setItem("tareas", JSON.{{0}}(estado.tareas));
}
function cargar() {
  const texto = localStorage.{{1}}("tareas");
  estado.tareas = texto ? JSON.{{2}}(texto) : [];
}`,
      blanks: [
        { answer: "stringify" },
        { answer: "getItem" },
        { answer: "parse" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Notas rápidas que se guardan

La página tiene el formulario \`#form-nota\` con \`#nota\`, la lista \`#notas\` y el párrafo \`#vacio\`.

1. **Al cargar**: lee la clave \`notas\` de \`localStorage\`. Si existe y es un arreglo JSON válido, ése es el estado; si no existe o está corrupta, empieza con \`[]\` (sin lanzar errores).
2. **render()**: un \`<li>\` por nota en \`#notas\`. \`#vacio\` dice \`Sin notas\` si no hay ninguna, y queda vacío si hay alguna.
3. **Al enviar** (\`submit\`, sin recargar): si la nota (sin espacios a los lados) no está vacía, agrégala al final, **guarda** el arreglo en \`notas\` con \`JSON.stringify\`, vacía el campo y llama a \`render()\`.

La comprobación prepara \`localStorage\` con \`@storage\`. Por ejemplo, con \`@storage notas ["Llevar USB","Pagar credencial"]\` y luego agregar \`Comprar bata\`, lo guardado debe ser:

\`\`\`
["Llevar USB","Pagar credencial","Comprar bata"]
\`\`\``,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Notas</title>
  <style>
    body { font-family: sans-serif; }
    #vacio { color: #6b7280; }
  </style>
</head>
<body>
  <h1>Notas rápidas</h1>
  <form id="form-nota">
    <label for="nota">Nueva nota</label>
    <input id="nota">
    <button>Guardar</button>
  </form>
  <ul id="notas"></ul>
  <p id="vacio"></p>
  <script>
    let notas = [];

    function cargar() {
      // TODO: localStorage + JSON.parse dentro de try/catch
    }

    function guardar() {
      // TODO
    }

    function render() {
      // TODO
    }

    // TODO: submit

    cargar();
    render();
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Notas</title>
  <style>
    body { font-family: sans-serif; }
    #vacio { color: #6b7280; }
  </style>
</head>
<body>
  <h1>Notas rápidas</h1>
  <form id="form-nota">
    <label for="nota">Nueva nota</label>
    <input id="nota">
    <button>Guardar</button>
  </form>
  <ul id="notas"></ul>
  <p id="vacio"></p>
  <script>
    let notas = [];

    function cargar() {
      try {
        const guardadas = JSON.parse(localStorage.getItem("notas"));
        notas = Array.isArray(guardadas) ? guardadas : [];
      } catch (error) {
        notas = [];
      }
    }

    function guardar() {
      localStorage.setItem("notas", JSON.stringify(notas));
    }

    function render() {
      const ul = document.querySelector("#notas");
      ul.innerHTML = "";
      notas.forEach((n) => {
        const li = document.createElement("li");
        li.textContent = n;
        ul.appendChild(li);
      });
      document.querySelector("#vacio").textContent = notas.length === 0 ? "Sin notas" : "";
    }

    document.querySelector("#form-nota").addEventListener("submit", (e) => {
      e.preventDefault();
      const campo = document.querySelector("#nota");
      const texto = campo.value.trim();
      if (texto === "") {
        return;
      }
      notas.push(texto);
      guardar();
      campo.value = "";
      render();
    });

    cargar();
    render();
  </script>
</body>
</html>`,
        hints: [
          "¿Qué regresa `JSON.parse(null)`? ¿Y qué hace `JSON.parse(\"{roto\")`?",
          "Usa `Array.isArray(...)` para aceptar sólo arreglos, dentro de `try/catch`.",
          "Guarda después de cambiar el arreglo y antes (o después) de `render()`; lo importante es no olvidar ninguno de los dos.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: `@storage notas ["Llevar USB","Pagar credencial"]
print(textos("#notas li").join(" | "));
escribir("#nota", "Comprar bata");
enviar("#form-nota");
print(cuenta("#notas li"));
print(almacenado("notas"));`,
            expectedStdout:
              'Llevar USB | Pagar credencial\n3\n["Llevar USB","Pagar credencial","Comprar bata"]\n',
            visible: true,
            description: "Cargar notas guardadas y agregar una",
          },
          {
            stdin: `print(cuenta("#notas li"));
print(texto("#vacio"));
escribir("#nota", "Hola");
enviar("#form-nota");
print(almacenado("notas"));
print("[" + texto("#vacio") + "]");
print(navegaciones().length);`,
            expectedStdout: '0\nSin notas\n["Hola"]\n[]\n0\n',
            description: "Sin nada guardado",
          },
          {
            stdin: `@storage notas {roto
print(cuenta("#notas li"));
print(texto("#vacio"));
print(errores().length);
escribir("#nota", "   ");
enviar("#form-nota");
print(cuenta("#notas li"));
escribir("#nota", "Repasar");
enviar("#form-nota");
print(almacenado("notas"));`,
            expectedStdout: '0\nSin notas\n0\n0\n["Repasar"]\n',
            description: "Valor corrupto y nota vacía",
          },
        ],
      },
    },
  ],
});
