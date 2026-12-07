import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "estado-persistente",
  title: "Estado, render y guardado juntos",
  description:
    "Organiza una pantalla completa con un objeto de estado, una función render y una función guardar que se llaman en cada cambio.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Tres funciones, un ciclo

Una pantalla con estado persistente se arma con tres piezas:

| Pieza | Responsabilidad |
| --- | --- |
| \`cargar()\` | Al iniciar: lee \`localStorage\` (o usa valores por defecto). |
| \`render()\` | Pinta TODO a partir del estado. |
| \`guardar()\` | Escribe el estado en \`localStorage\`. |

Y cada evento sigue el mismo orden:

\`\`\`js
boton.addEventListener("click", () => {
  estado.carrito[clave] = (estado.carrito[clave] || 0) + 1;   // 1. cambiar
  guardar();                                                   // 2. persistir
  render();                                                    // 3. pintar
});
\`\`\`

Un objeto \`{ "P1": 2, "P3": 1 }\` es una forma cómoda de guardar cantidades por clave: \`carrito[clave]\` lee o escribe la cantidad de un producto.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Contador persistente</title>
</head>
<body>
  <p id="clics"></p>
  <script>
    let estado = { clics: 0 };

    function cargar() {
      const guardado = localStorage.getItem("contador");
      if (guardado) {
        estado = JSON.parse(guardado);
      }
    }
    function guardar() {
      localStorage.setItem("contador", JSON.stringify(estado));
    }
    function render() {
      document.querySelector("#clics").textContent = estado.clics;
    }
    function actualizar(cambio) {
      cambio(estado);
      guardar();
      render();
    }

    cargar();
    render();
    actualizar((e) => { e.clics = e.clics + 1; });
    actualizar((e) => { e.clics = e.clics + 1; });
    console.log(document.querySelector("#clics").textContent);
    console.log(localStorage.getItem("contador"));
  </script>
</body>
</html>`,
      explanation:
        "`actualizar` recibe una función que cambia el estado y se encarga de guardar y pintar: ningún cambio puede olvidar alguno de los dos pasos.",
      runnable: true,
      expectedOutput: `2
{"clics":2}`,
    },
    {
      type: "quiz",
      question:
        "Dentro de un listener, ¿qué orden mantiene la pantalla y lo guardado iguales al estado?",
      options: [
        "render → cambiar estado → guardar",
        "cambiar estado → guardar → render",
        "guardar → render → cambiar estado",
        "Sólo render; guardar no hace falta.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Pintarías el estado VIEJO.",
        "",
        "Guardarías y pintarías el estado VIEJO.",
        "Sin guardar, el cambio se pierde al recargar.",
      ],
      explanation:
        "Primero cambias la fuente de verdad; después la copias a `localStorage` y a la pantalla.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el listener delegado: lee la clave del botón (atributo `data-clave`), suma 1 a su cantidad (empezando en 0 si no había), guarda y pinta.",
      template: `document.querySelector("#catalogo").addEventListener("click", (e) => {
  const boton = e.target.closest("[data-clave]");
  if (!boton) return;
  const clave = boton.{{0}}.clave;
  estado.carrito[clave] = (estado.carrito[clave] || {{1}}) + 1;
  {{2}}();
  render();
});`,
      blanks: [{ answer: "dataset" }, { answer: "0" }, { answer: "guardar" }],
    },
    {
      type: "matching",
      prompt: "Relaciona cada pieza con el momento en que se usa.",
      pairs: [
        { left: "cargar()", right: "Una vez, al iniciar la página" },
        { left: "render()", right: "Después de cada cambio, para pintar" },
        { left: "guardar()", right: "Después de cada cambio, para persistir" },
        { left: "estado", right: "La única fuente de verdad mientras la app corre" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Carrito de la cafetería

Los productos están fijos en el script:

\`\`\`js
const productos = [
  { clave: "P1", nombre: "Torta", precio: 45 },
  { clave: "P2", nombre: "Agua", precio: 15 },
  { clave: "P3", nombre: "Jugo", precio: 22 }
];
\`\`\`

El estado es un objeto \`carrito\` con cantidades por clave, por ejemplo \`{ "P1": 2, "P3": 1 }\`.

1. **cargar()**: lee la clave \`carrito\` de \`localStorage\` (JSON); si no hay o está corrupta, usa \`{}\`.
2. Cada botón \`[data-clave]\` de \`#catalogo\` suma 1 a ese producto; \`#vaciar\` deja el carrito en \`{}\`. Tras cada cambio: **guardar** (\`JSON.stringify\`) y **render**.
3. **render()**: en \`#carrito\` un \`<li>\` por producto con cantidad mayor a 0, **en el orden de \`productos\`**, con el texto \`Torta x2\`; en \`#total\`: \`Total: $N\`.

Ejemplo: con \`@storage carrito {"P1":2}\` se ve \`Torta x2\` y \`Total: $90\`; tras un clic en Jugo, \`Total: $112\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Carrito</title>
  <style>
    body { font-family: sans-serif; }
    #catalogo button { margin: 4px; }
  </style>
</head>
<body>
  <h1>Cafetería</h1>
  <div id="catalogo">
    <button data-clave="P1">Agregar torta ($45)</button>
    <button data-clave="P2">Agregar agua ($15)</button>
    <button data-clave="P3">Agregar jugo ($22)</button>
  </div>
  <h2>Tu pedido</h2>
  <ul id="carrito"></ul>
  <p id="total"></p>
  <button id="vaciar">Vaciar</button>
  <script>
    const productos = [
      { clave: "P1", nombre: "Torta", precio: 45 },
      { clave: "P2", nombre: "Agua", precio: 15 },
      { clave: "P3", nombre: "Jugo", precio: 22 }
    ];
    let carrito = {};

    function cargar() {
      // TODO
    }

    function guardar() {
      // TODO
    }

    function render() {
      // TODO
    }

    // TODO: listeners de #catalogo y #vaciar

    cargar();
    render();
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Carrito</title>
  <style>
    body { font-family: sans-serif; }
    #catalogo button { margin: 4px; }
  </style>
</head>
<body>
  <h1>Cafetería</h1>
  <div id="catalogo">
    <button data-clave="P1">Agregar torta ($45)</button>
    <button data-clave="P2">Agregar agua ($15)</button>
    <button data-clave="P3">Agregar jugo ($22)</button>
  </div>
  <h2>Tu pedido</h2>
  <ul id="carrito"></ul>
  <p id="total"></p>
  <button id="vaciar">Vaciar</button>
  <script>
    const productos = [
      { clave: "P1", nombre: "Torta", precio: 45 },
      { clave: "P2", nombre: "Agua", precio: 15 },
      { clave: "P3", nombre: "Jugo", precio: 22 }
    ];
    let carrito = {};

    function cargar() {
      try {
        const guardado = JSON.parse(localStorage.getItem("carrito"));
        carrito = guardado && typeof guardado === "object" ? guardado : {};
      } catch (error) {
        carrito = {};
      }
    }

    function guardar() {
      localStorage.setItem("carrito", JSON.stringify(carrito));
    }

    function render() {
      const ul = document.querySelector("#carrito");
      ul.innerHTML = "";
      let total = 0;
      productos.forEach((p) => {
        const cantidad = carrito[p.clave] || 0;
        if (cantidad > 0) {
          const li = document.createElement("li");
          li.textContent = p.nombre + " x" + cantidad;
          ul.appendChild(li);
          total = total + cantidad * p.precio;
        }
      });
      document.querySelector("#total").textContent = "Total: $" + total;
    }

    document.querySelector("#catalogo").addEventListener("click", (e) => {
      const boton = e.target.closest("[data-clave]");
      if (!boton) return;
      const clave = boton.dataset.clave;
      carrito[clave] = (carrito[clave] || 0) + 1;
      guardar();
      render();
    });

    document.querySelector("#vaciar").addEventListener("click", () => {
      carrito = {};
      guardar();
      render();
    });

    cargar();
    render();
  </script>
</body>
</html>`,
        hints: [
          "¿Cómo recorres el carrito en el orden de los productos y no en el de las claves?",
          "Recorre `productos` y lee `carrito[p.clave] || 0`; si es mayor a 0, pinta y suma al total.",
          "Vaciar es asignar `carrito = {}` y luego guardar y pintar.",
        ],
        difficulty: "hard",
        xpReward: 32,
        testCases: [
          {
            stdin: `@storage carrito {"P1":2}
print(textos("#carrito li").join(" | "));
print(texto("#total"));
click('[data-clave="P3"]');
print(textos("#carrito li").join(" | "));
print(texto("#total"));
var c = JSON.parse(almacenado("carrito"));
print(c.P1 + " " + c.P3);`,
            expectedStdout: "Torta x2\nTotal: $90\nTorta x2 | Jugo x1\nTotal: $112\n2 1\n",
            visible: true,
            description: "Carrito guardado y un producto más",
          },
          {
            stdin: `print(texto("#total"));
print(cuenta("#carrito li"));
click('[data-clave="P2"]');
click('[data-clave="P2"]');
click('[data-clave="P1"]');
print(textos("#carrito li").join(" | "));
print(texto("#total"));`,
            expectedStdout: "Total: $0\n0\nTorta x1 | Agua x2\nTotal: $75\n",
            description: "Carrito vacío; el orden sigue la lista de productos",
          },
          {
            stdin: `@storage carrito {"P2":3,"P3":1}
print(texto("#total"));
click("#vaciar");
print(cuenta("#carrito li"));
print(texto("#total"));
print(almacenado("carrito"));`,
            expectedStdout: "Total: $67\n0\nTotal: $0\n{}\n",
            description: "Vaciar guarda un objeto vacío",
          },
        ],
      },
    },
  ],
});
