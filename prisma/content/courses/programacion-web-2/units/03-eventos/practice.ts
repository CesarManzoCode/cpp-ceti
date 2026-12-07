import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "web2-eventos-semaforo",
    title: "Semáforo",
    description: "Cambia de estado en ciclo con cada clic.",
    prompt: `## Semáforo

La página tiene \`<div id="luz" class="luz verde">Siga</div>\` y un botón \`#cambiar\`.

Cada clic en \`#cambiar\` avanza el ciclo **verde → amarillo → rojo → verde…**:

| Estado | Clases de \`#luz\` | Texto |
| --- | --- | --- |
| verde | \`luz verde\` | \`Siga\` |
| amarillo | \`luz amarillo\` | \`Precaución\` |
| rojo | \`luz rojo\` | \`Alto\` |

La comprobación da varios clics e imprime el texto y las clases de \`#luz\` (en orden alfabético). Tras un clic:

\`\`\`
Precaución
amarillo luz
\`\`\``,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Semáforo</title>
  <style>
    body { font-family: sans-serif; }
    .luz { width: 160px; padding: 16px; text-align: center; color: #ffffff; font-weight: bold; }
    .verde { background-color: #16a34a; }
    .amarillo { background-color: #ca8a04; }
    .rojo { background-color: #dc2626; }
  </style>
</head>
<body>
  <div id="luz" class="luz verde">Siga</div>
  <button id="cambiar">Cambiar</button>
  <script>
    const estados = [
      { clase: "verde", texto: "Siga" },
      { clase: "amarillo", texto: "Precaución" },
      { clase: "rojo", texto: "Alto" }
    ];
    let actual = 0;

    // TODO: al hacer clic en #cambiar, avanza actual y pinta #luz
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Semáforo</title>
  <style>
    body { font-family: sans-serif; }
    .luz { width: 160px; padding: 16px; text-align: center; color: #ffffff; font-weight: bold; }
    .verde { background-color: #16a34a; }
    .amarillo { background-color: #ca8a04; }
    .rojo { background-color: #dc2626; }
  </style>
</head>
<body>
  <div id="luz" class="luz verde">Siga</div>
  <button id="cambiar">Cambiar</button>
  <script>
    const estados = [
      { clase: "verde", texto: "Siga" },
      { clase: "amarillo", texto: "Precaución" },
      { clase: "rojo", texto: "Alto" }
    ];
    let actual = 0;

    document.querySelector("#cambiar").addEventListener("click", () => {
      actual = (actual + 1) % estados.length;
      const luz = document.querySelector("#luz");
      luz.className = "luz " + estados[actual].clase;
      luz.textContent = estados[actual].texto;
    });
  </script>
</body>
</html>`,
    hints: [
      "¿Cómo vuelves de 2 a 0 al avanzar? Piensa en el residuo (`%`).",
      "`actual = (actual + 1) % estados.length;`",
      "Asignar `luz.className = \"luz \" + clase` reemplaza todas las clases de un jalón.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: `click("#cambiar");
print(texto("#luz"));
print(clases("#luz"));`,
        expectedStdout: "Precaución\namarillo luz\n",
        visible: true,
        description: "Un clic",
      },
      {
        stdin: `click("#cambiar");
click("#cambiar");
click("#cambiar");
print(texto("#luz"));
print(clases("#luz"));`,
        expectedStdout: "Siga\nluz verde\n",
        description: "Vuelta completa",
      },
      {
        stdin: `click("#cambiar");
click("#cambiar");
click("#cambiar");
click("#cambiar");
click("#cambiar");
print(texto("#luz"));
print(clases("#luz"));`,
        expectedStdout: "Alto\nluz rojo\n",
        description: "Cinco clics",
      },
    ],
  },
  {
    slug: "web2-eventos-me-gusta",
    title: "Me gusta con delegación",
    description: "Un solo listener para todos los botones de un muro de publicaciones.",
    prompt: `## Me gusta

\`#muro\` tiene varias \`<article class="publicacion">\`, cada una con un \`<button class="like" aria-pressed="false">\` y un \`<span class="likes">\` con un número.

Con **un solo listener** en \`#muro\` (delegación), cada clic en un \`.like\`:

- Si el botón no estaba activo: le agrega la clase \`activo\`, pone \`aria-pressed="true"\` y suma 1 a su \`.likes\`.
- Si ya estaba activo: quita \`activo\`, pone \`aria-pressed="false"\` y resta 1.

Cada botón sólo afecta el contador **de su propia publicación** (búscala con \`closest(".publicacion")\`). La comprobación también agrega publicaciones nuevas al muro.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Muro</title>
  <style>
    body { font-family: sans-serif; }
    .publicacion { border: 1px solid #e5e7eb; padding: 8px; margin: 8px 0; }
    .like.activo { color: #dc2626; }
  </style>
</head>
<body>
  <section id="muro">
    <article class="publicacion">
      <p>¡Ganamos el torneo de robótica!</p>
      <button class="like" aria-pressed="false">Me gusta</button> <span class="likes">10</span>
    </article>
    <article class="publicacion">
      <p>Mañana no hay clases en el plantel Colomos.</p>
      <button class="like" aria-pressed="false">Me gusta</button> <span class="likes">0</span>
    </article>
    <article class="publicacion">
      <p>Abren inscripciones al taller de guitarra.</p>
      <button class="like" aria-pressed="false">Me gusta</button> <span class="likes">5</span>
    </article>
  </section>
  <script>
    // TODO: un listener de clic en #muro
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Muro</title>
  <style>
    body { font-family: sans-serif; }
    .publicacion { border: 1px solid #e5e7eb; padding: 8px; margin: 8px 0; }
    .like.activo { color: #dc2626; }
  </style>
</head>
<body>
  <section id="muro">
    <article class="publicacion">
      <p>¡Ganamos el torneo de robótica!</p>
      <button class="like" aria-pressed="false">Me gusta</button> <span class="likes">10</span>
    </article>
    <article class="publicacion">
      <p>Mañana no hay clases en el plantel Colomos.</p>
      <button class="like" aria-pressed="false">Me gusta</button> <span class="likes">0</span>
    </article>
    <article class="publicacion">
      <p>Abren inscripciones al taller de guitarra.</p>
      <button class="like" aria-pressed="false">Me gusta</button> <span class="likes">5</span>
    </article>
  </section>
  <script>
    document.querySelector("#muro").addEventListener("click", (e) => {
      const boton = e.target.closest(".like");
      if (!boton) {
        return;
      }
      const contador = boton.closest(".publicacion").querySelector(".likes");
      let likes = Number(contador.textContent);
      if (boton.classList.contains("activo")) {
        boton.classList.remove("activo");
        boton.setAttribute("aria-pressed", "false");
        likes = likes - 1;
      } else {
        boton.classList.add("activo");
        boton.setAttribute("aria-pressed", "true");
        likes = likes + 1;
      }
      contador.textContent = likes;
    });
  </script>
</body>
</html>`,
    hints: [
      "¿Cómo encuentras el `.likes` que corresponde al botón tocado?",
      "`boton.closest(\".publicacion\").querySelector(\".likes\")`.",
      "El texto del contador es texto: conviértelo con `Number(...)` antes de sumar.",
    ],
    difficulty: "medium",
    xpReward: 26,
    testCases: [
      {
        stdin: `click("#muro article:nth-child(1) .like");
print(textos("#muro .likes").join(","));
print(cuenta(".like.activo"));`,
        expectedStdout: "11,0,5\n1\n",
        visible: true,
        description: "Un me gusta",
      },
      {
        stdin: `click("#muro article:nth-child(2) .like");
click("#muro article:nth-child(2) .like");
click("#muro article:nth-child(3) .like");
print(textos("#muro .likes").join(","));
print(cuenta(".like.activo"));
print(attr("#muro article:nth-child(2) .like", "aria-pressed"));`,
        expectedStdout: "10,0,6\n1\nfalse\n",
        description: "Quitar un me gusta",
      },
      {
        stdin: `$("#muro").insertAdjacentHTML("beforeend", '<article class="publicacion"><p>Nueva</p><button class="like" aria-pressed="false">Me gusta</button> <span class="likes">7</span></article>');
click("#muro article:nth-child(4) .like");
print(textos("#muro .likes").join(","));
print(attr("#muro article:nth-child(4) .like", "aria-pressed"));`,
        expectedStdout: "10,0,5,8\ntrue\n",
        description: "Publicación agregada después",
      },
    ],
  },
  {
    slug: "web2-eventos-confirmar-borrado",
    title: "Confirmar antes de borrar",
    description: "Cancela la navegación de un enlace si el usuario no confirma.",
    prompt: `## Confirmar antes de borrar

La página tiene \`<a id="borrar" href="/cuenta/borrar">\` y \`<p id="estado">\`.

Al hacer clic en el enlace:

1. Pregunta con \`confirm("¿Seguro que quieres borrar tu cuenta?")\` (ese texto exacto).
2. Si el usuario **cancela**: evita la navegación (\`preventDefault\`) y escribe \`Cancelado\` en \`#estado\`.
3. Si **acepta**: escribe \`Borrando...\` en \`#estado\` y deja que el enlace navegue.

La comprobación decide la respuesta del \`confirm\` con \`@confirm no\` / \`@confirm si\` y revisa cuántas navegaciones hubo.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Mi cuenta</title>
  <style>
    body { font-family: sans-serif; }
    #borrar { color: #b91c1c; }
  </style>
</head>
<body>
  <h1>Mi cuenta</h1>
  <a id="borrar" href="/cuenta/borrar">Borrar mi cuenta</a>
  <p id="estado"></p>
  <script>
    // TODO: listener de clic en #borrar con confirm
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Mi cuenta</title>
  <style>
    body { font-family: sans-serif; }
    #borrar { color: #b91c1c; }
  </style>
</head>
<body>
  <h1>Mi cuenta</h1>
  <a id="borrar" href="/cuenta/borrar">Borrar mi cuenta</a>
  <p id="estado"></p>
  <script>
    document.querySelector("#borrar").addEventListener("click", (e) => {
      const seguro = confirm("¿Seguro que quieres borrar tu cuenta?");
      const estado = document.querySelector("#estado");
      if (!seguro) {
        e.preventDefault();
        estado.textContent = "Cancelado";
        return;
      }
      estado.textContent = "Borrando...";
    });
  </script>
</body>
</html>`,
    hints: [
      "¿Qué regresa `confirm(...)` cuando el usuario presiona Cancelar?",
      "Sólo llama a `e.preventDefault()` en el caso de cancelar.",
      "Escribe el mensaje del `confirm` exactamente como dice el enunciado.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: `@confirm no
click("#borrar");
print(navegaciones().length);
print(texto("#estado"));
print(alertas()[0]);`,
        expectedStdout: "0\nCancelado\n¿Seguro que quieres borrar tu cuenta?\n",
        visible: true,
        description: "El usuario cancela",
      },
      {
        stdin: `@confirm si
click("#borrar");
print(navegaciones().join(","));
print(texto("#estado"));`,
        expectedStdout: "/cuenta/borrar\nBorrando...\n",
        description: "El usuario acepta",
      },
      {
        stdin: `@confirm no
@confirm si
click("#borrar");
print(texto("#estado"));
click("#borrar");
print(navegaciones().length);
print(texto("#estado"));`,
        expectedStdout: "Cancelado\n1\nBorrando...\n",
        description: "Cancela y luego acepta",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
