import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "web1-js-precio-iva",
    title: "Precio con IVA",
    description: "Dos funciones: una calcula el IVA y otra da formato de precio.",
    prompt: `## Precio con IVA

Escribe en el \`<script>\` dos funciones con estos nombres exactos:

1. \`precioConIva(precio)\`: devuelve el precio más 16 % de IVA, **redondeado** con \`Math.round\`. Calcula \`precio * 116 / 100\`.
2. \`formatoPrecio(cantidad)\`: devuelve el texto \`"$"\` seguido de la cantidad.

Ejemplos: \`precioConIva(100)\` → \`116\`; \`precioConIva(99)\` → \`115\`; \`formatoPrecio(116)\` → \`"$116"\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Precio con IVA</title>
</head>
<body>
  <h1>Calculadora de IVA</h1>
  <script>
    function precioConIva(precio) {
      // TODO
    }

    function formatoPrecio(cantidad) {
      // TODO
    }

    console.log(formatoPrecio(precioConIva(100)));
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Precio con IVA</title>
</head>
<body>
  <h1>Calculadora de IVA</h1>
  <script>
    function precioConIva(precio) {
      return Math.round(precio * 116 / 100);
    }

    function formatoPrecio(cantidad) {
      return "$" + cantidad;
    }

    console.log(formatoPrecio(precioConIva(100)));
  </script>
</body>
</html>`,
    hints: [
      "¿Qué le falta a una función que calcula bien pero imprime `undefined` al usarla?",
      "`return Math.round(precio * 116 / 100);`",
      "Para el formato concatena: `\"$\" + cantidad`.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: `print(precioConIva(100));
print(formatoPrecio(116));`,
        expectedStdout: "116\n$116\n",
        visible: true,
        description: "Precio redondo",
      },
      {
        stdin: `print(precioConIva(250), precioConIva(99));`,
        expectedStdout: "290 115\n",
        visible: false,
        description: "Otros precios, uno con redondeo",
      },
      {
        stdin: `print(precioConIva(0));
print(formatoPrecio(precioConIva(37)));`,
        expectedStdout: "0\n$43\n",
        visible: false,
        description: "Precio cero y funciones combinadas",
      },
    ],
  },
  {
    slug: "web1-js-modo-oscuro",
    title: "Botón de modo oscuro",
    description: "Alterna una clase del body con un botón y cambia el texto del botón.",
    prompt: `## Modo oscuro

1. En el CSS, crea la clase \`.oscuro\` con \`background-color: #0f172a\` y \`color: #f8fafc\`.
2. En el \`<script>\`, cada clic en \`#tema\`:
   - Alterna la clase \`oscuro\` del \`<body>\` (\`document.body.classList.toggle("oscuro")\`).
   - Cambia el texto del botón: si el body **quedó** oscuro, \`Modo claro\`; si no, \`Modo oscuro\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Modo oscuro</title>
  <style>
    body { font-family: system-ui, sans-serif; padding: 16px; }
    /* TODO: clase .oscuro */
  </style>
</head>
<body>
  <h1>Apuntes de Programación Web</h1>
  <p>Lee de noche sin cansar la vista.</p>
  <button type="button" id="tema">Modo oscuro</button>
  <script>
    const tema = document.querySelector("#tema");
    // TODO: alterna la clase y el texto del botón en cada clic
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Modo oscuro</title>
  <style>
    body { font-family: system-ui, sans-serif; padding: 16px; }
    .oscuro {
      background-color: #0f172a;
      color: #f8fafc;
    }
  </style>
</head>
<body>
  <h1>Apuntes de Programación Web</h1>
  <p>Lee de noche sin cansar la vista.</p>
  <button type="button" id="tema">Modo oscuro</button>
  <script>
    const tema = document.querySelector("#tema");
    tema.addEventListener("click", function () {
      document.body.classList.toggle("oscuro");
      if (document.body.classList.contains("oscuro")) {
        tema.textContent = "Modo claro";
      } else {
        tema.textContent = "Modo oscuro";
      }
    });
  </script>
</body>
</html>`,
    hints: [
      "¿Cómo sabes, después de alternar, si el body tiene la clase o no?",
      "`document.body.classList.contains(\"oscuro\")` devuelve `true` o `false`.",
      "Los colores van en la regla `.oscuro`, no en `body`.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: `click("#tema");
print(existe("body.oscuro"), texto("#tema"));`,
        expectedStdout: "true Modo claro\n",
        visible: true,
        description: "Un clic activa el modo oscuro",
      },
      {
        stdin: `click("#tema");
click("#tema");
print(existe("body.oscuro"), texto("#tema"));`,
        expectedStdout: "false Modo oscuro\n",
        visible: false,
        description: "Dos clics regresan al modo claro",
      },
      {
        stdin: `click("#tema");
print(color("body", "background-color"));
print(color("body", "color"));`,
        expectedStdout: "rgb(15, 23, 42)\nrgb(248, 250, 252)\n",
        visible: false,
        description: "Colores del modo oscuro",
      },
    ],
  },
  {
    slug: "web1-js-promedio-boton",
    title: "Promedio con un botón",
    description: "Lee tres campos, valida que estén llenos y muestra el promedio con su estado.",
    prompt: `## Promedio del parcial

Al dar clic en \`#calcular\`:

- Si **alguno** de \`#p1\`, \`#p2\` o \`#p3\` está vacío, \`#resultado\` dice \`Captura las tres calificaciones.\`
- Si no, calcula el promedio **redondeado** (\`Math.round\`) y escribe:

\`\`\`
Promedio: 9 (Aprobado)
\`\`\`

\`Aprobado\` con 6 o más; \`Reprobado\` con menos. Recuerda que \`.value\` es texto: conviértelo con \`Number\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Promedio</title>
</head>
<body>
  <h1>Promedio del parcial</h1>
  <label for="p1">Parcial 1</label>
  <input id="p1" type="number">
  <label for="p2">Parcial 2</label>
  <input id="p2" type="number">
  <label for="p3">Parcial 3</label>
  <input id="p3" type="number">
  <button type="button" id="calcular">Calcular</button>
  <p id="resultado" aria-live="polite"></p>
  <script>
    // TODO: al dar clic, valida, calcula y escribe en #resultado
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Promedio</title>
</head>
<body>
  <h1>Promedio del parcial</h1>
  <label for="p1">Parcial 1</label>
  <input id="p1" type="number">
  <label for="p2">Parcial 2</label>
  <input id="p2" type="number">
  <label for="p3">Parcial 3</label>
  <input id="p3" type="number">
  <button type="button" id="calcular">Calcular</button>
  <p id="resultado" aria-live="polite"></p>
  <script>
    const p1 = document.querySelector("#p1");
    const p2 = document.querySelector("#p2");
    const p3 = document.querySelector("#p3");
    const resultado = document.querySelector("#resultado");

    document.querySelector("#calcular").addEventListener("click", function () {
      if (p1.value.trim() === "" || p2.value.trim() === "" || p3.value.trim() === "") {
        resultado.textContent = "Captura las tres calificaciones.";
        return;
      }
      const promedio = Math.round((Number(p1.value) + Number(p2.value) + Number(p3.value)) / 3);
      let estado = "Reprobado";
      if (promedio >= 6) {
        estado = "Aprobado";
      }
      resultado.textContent = "Promedio: " + promedio + " (" + estado + ")";
    });
  </script>
</body>
</html>`,
    hints: [
      "¿Qué obtienes si sumas tres `.value` sin convertirlos?",
      "Valida primero que ninguno esté vacío; si falta alguno, escribe el aviso y usa `return`.",
      "`Math.round((Number(p1.value) + Number(p2.value) + Number(p3.value)) / 3)`",
    ],
    difficulty: "medium",
    xpReward: 30,
    testCases: [
      {
        stdin: `escribir("#p1", "8");
escribir("#p2", "9");
escribir("#p3", "10");
click("#calcular");
print(texto("#resultado"));`,
        expectedStdout: "Promedio: 9 (Aprobado)\n",
        visible: true,
        description: "Tres calificaciones aprobatorias",
      },
      {
        stdin: `escribir("#p1", "5");
escribir("#p2", "6");
escribir("#p3", "5");
click("#calcular");
print(texto("#resultado"));
escribir("#p3", "7");
click("#calcular");
print(texto("#resultado"));`,
        expectedStdout: "Promedio: 5 (Reprobado)\nPromedio: 6 (Aprobado)\n",
        visible: false,
        description: "Reprobado y, al corregir, aprobado con 6",
      },
      {
        stdin: `escribir("#p1", "9");
click("#calcular");
print(texto("#resultado"));`,
        expectedStdout: "Captura las tres calificaciones.\n",
        visible: false,
        description: "Faltan calificaciones",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
