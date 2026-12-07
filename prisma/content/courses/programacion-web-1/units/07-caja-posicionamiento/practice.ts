import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "web1-caja-aviso",
    title: "Caja de aviso",
    description: "Padding con dos valores, borde izquierdo y margen.",
    prompt: `## Aviso de suspensión de clases

Escribe la regla \`.aviso\`:

| Propiedad | Valor |
| --- | --- |
| \`padding\` | \`12px 20px\` (12 arriba y abajo, 20 a los lados) |
| \`border-left\` | \`6px solid #b91c1c\` |
| \`background-color\` | \`#fef3c7\` |
| \`margin\` | \`16px 0\` |`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Aviso</title>
  <style>
    /* TODO: .aviso */
  </style>
</head>
<body>
  <h1>Avisos</h1>
  <p class="aviso">El viernes no hay clases por mantenimiento eléctrico.</p>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Aviso</title>
  <style>
    .aviso {
      padding: 12px 20px;
      border-left: 6px solid #b91c1c;
      background-color: #fef3c7;
      margin: 16px 0;
    }
  </style>
</head>
<body>
  <h1>Avisos</h1>
  <p class="aviso">El viernes no hay clases por mantenimiento eléctrico.</p>
</body>
</html>`,
    hints: [
      "Con dos valores, ¿cuál es el vertical y cuál el horizontal?",
      "`border-left` funciona igual que `border`, pero sólo en el lado izquierdo.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: `print(css(".aviso", "padding-top"), css(".aviso", "padding-right"));`,
        expectedStdout: "12px 20px\n",
        visible: true,
        description: "Relleno vertical y horizontal",
      },
      {
        stdin: `print(css(".aviso", "border-left-width"), css(".aviso", "border-left-style"));
print(color(".aviso", "border-left-color"));`,
        expectedStdout: "6px solid\nrgb(185, 28, 28)\n",
        visible: false,
        description: "Borde izquierdo rojo",
      },
      {
        stdin: `print(css(".aviso", "margin-top"), css(".aviso", "margin-left"));
print(color(".aviso", "background-color"));`,
        expectedStdout: "16px 0px\nrgb(254, 243, 199)\n",
        visible: false,
        description: "Margen y fondo",
      },
    ],
  },
  {
    slug: "web1-contenedor-centrado",
    title: "Contenedor centrado",
    description: "border-box universal, ancho máximo y centrado horizontal.",
    prompt: `## Página de la academia

1. \`*\`: \`box-sizing: border-box\`.
2. \`.contenedor\`: \`max-width: 960px\`, \`margin: 0 auto\` y \`padding: 0 16px\`.
3. \`.boton\`: \`display: inline-block\`, \`padding: 10px 24px\` y \`border-radius: 6px\` (es un \`<a>\`).`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Academia</title>
  <style>
    /* TODO */
  </style>
</head>
<body>
  <div class="contenedor">
    <h1>Academia de Programación</h1>
    <p>Asesorías de lunes a viernes.</p>
    <a class="boton" href="#agenda">Agenda una asesoría</a>
  </div>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Academia</title>
  <style>
    * { box-sizing: border-box; }
    .contenedor {
      max-width: 960px;
      margin: 0 auto;
      padding: 0 16px;
    }
    .boton {
      display: inline-block;
      padding: 10px 24px;
      border-radius: 6px;
    }
  </style>
</head>
<body>
  <div class="contenedor">
    <h1>Academia de Programación</h1>
    <p>Asesorías de lunes a viernes.</p>
    <a class="boton" href="#agenda">Agenda una asesoría</a>
  </div>
</body>
</html>`,
    hints: [
      "¿Por qué un `<a>` necesita `inline-block` para respetar su padding vertical?",
      "`max-width` deja que el contenedor se encoja en pantallas pequeñas.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: `print(css(".contenedor", "max-width"), css(".contenedor", "margin-left"), css(".contenedor", "margin-right"));`,
        expectedStdout: "960px auto auto\n",
        visible: true,
        description: "Contenedor con ancho máximo y centrado",
      },
      {
        stdin: `print(css("h1", "box-sizing"), css(".boton", "box-sizing"));
print(css(".contenedor", "padding-left"), css(".contenedor", "padding-top"));`,
        expectedStdout: "border-box border-box\n16px 0px\n",
        visible: false,
        description: "border-box universal y relleno lateral",
      },
      {
        stdin: `print(css(".boton", "display"));
print(css(".boton", "padding-top"), css(".boton", "padding-left"), css(".boton", "border-top-left-radius"));`,
        expectedStdout: "inline-block\n10px 24px 6px\n",
        visible: false,
        description: "El enlace parece botón",
      },
    ],
  },
  {
    slug: "web1-menu-lateral-posicion",
    title: "Chat de ayuda flotante",
    description: "Elementos fijos, absolutos y ocultos con display: none.",
    prompt: `## Chat de ayuda

1. \`.chat\`: \`position: fixed\`, \`bottom: 24px\`, \`right: 24px\`.
2. \`.chat .contador\` (el globito con el número de mensajes): \`position: absolute\`, \`top: -8px\`, \`right: -8px\`. Para que se acomode respecto al chat, \`.chat\` ya es posicionado (es \`fixed\`).
3. \`.chat-ventana\`: \`display: none\` (se abrirá después con JavaScript).
4. \`.chat-ventana.abierta\`: \`display: block\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Chat</title>
  <style>
    .chat { background-color: #15803d; color: #ffffff; padding: 12px 16px; border-radius: 24px; }
    .contador { background-color: #b91c1c; padding: 2px 6px; border-radius: 10px; }
    /* TODO */
  </style>
</head>
<body>
  <h1>Servicios Escolares</h1>
  <button type="button" class="chat">Ayuda <span class="contador">3</span></button>
  <section class="chat-ventana" id="ventana1">
    <p>¿En qué te podemos ayudar?</p>
  </section>
  <section class="chat-ventana abierta" id="ventana2">
    <p>Esta ventana está abierta.</p>
  </section>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Chat</title>
  <style>
    .chat { background-color: #15803d; color: #ffffff; padding: 12px 16px; border-radius: 24px; }
    .contador { background-color: #b91c1c; padding: 2px 6px; border-radius: 10px; }
    .chat {
      position: fixed;
      bottom: 24px;
      right: 24px;
    }
    .chat .contador {
      position: absolute;
      top: -8px;
      right: -8px;
    }
    .chat-ventana {
      display: none;
    }
    .chat-ventana.abierta {
      display: block;
    }
  </style>
</head>
<body>
  <h1>Servicios Escolares</h1>
  <button type="button" class="chat">Ayuda <span class="contador">3</span></button>
  <section class="chat-ventana" id="ventana1">
    <p>¿En qué te podemos ayudar?</p>
  </section>
  <section class="chat-ventana abierta" id="ventana2">
    <p>Esta ventana está abierta.</p>
  </section>
</body>
</html>`,
    hints: [
      "¿Qué `position` mantiene algo en la misma esquina aunque hagas scroll?",
      "`.chat-ventana.abierta` (sin espacio) elige elementos que tienen las dos clases; es más específico que `.chat-ventana`.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: `print(css(".chat", "position"), css(".chat", "bottom"), css(".chat", "right"));`,
        expectedStdout: "fixed 24px 24px\n",
        visible: true,
        description: "Botón de chat fijo",
      },
      {
        stdin: `print(css(".contador", "position"), css(".contador", "top"), css(".contador", "right"));`,
        expectedStdout: "absolute -8px -8px\n",
        visible: false,
        description: "Globito en la esquina del botón",
      },
      {
        stdin: `print(css("#ventana1", "display"), css("#ventana2", "display"));`,
        expectedStdout: "none block\n",
        visible: false,
        description: "Ventana cerrada y ventana abierta",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
