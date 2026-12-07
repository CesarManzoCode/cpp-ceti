import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "anatomia-url",
  title: "Anatomía de una URL",
  description:
    "Separa una dirección web en protocolo, dominio, ruta, consulta y fragmento.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# Una dirección, cinco piezas

\`https://www.ceti.mx/alumnos/horario.html?grupo=4A#lunes\`

| Pieza | En el ejemplo | Para qué sirve |
| --- | --- | --- |
| Protocolo | \`https\` | Cómo se hablan (HTTP cifrado) |
| Dominio | \`www.ceti.mx\` | A qué servidor le pides |
| Ruta | \`/alumnos/horario.html\` | Qué recurso quieres dentro del servidor |
| Consulta | \`?grupo=4A\` | Datos extra en pares \`clave=valor\` |
| Fragmento | \`#lunes\` | Una parte de la página; **no** viaja al servidor |

Varias consultas se unen con \`&\`: \`?grupo=4A&turno=matutino\`.`,
    },
    {
      type: "matching",
      prompt:
        "En `https://tienda.ceti.mx/papeleria/plumas?color=azul#ofertas`, relaciona cada pieza con su valor.",
      pairs: [
        { left: "Protocolo", right: "https" },
        { left: "Dominio", right: "tienda.ceti.mx" },
        { left: "Ruta", right: "/papeleria/plumas" },
        { left: "Consulta", right: "?color=azul" },
        { left: "Fragmento", right: "#ofertas" },
      ],
      explanation:
        "El dominio termina en la primera `/` después de `://`; la consulta empieza en `?` y el fragmento en `#`.",
    },
    {
      type: "quiz",
      question:
        "Estás viendo `.../horario.html?grupo=4A` y quieres el horario del grupo 4B. ¿Qué parte cambias?",
      options: ["El protocolo", "El dominio", "La consulta", "El fragmento"],
      correctIndex: 2,
      explanation:
        "La consulta (`?grupo=4A`) le manda datos al servidor; con `?grupo=4B` el servidor arma otra respuesta.",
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
  <h1>Horario del grupo 4A</h1>
  <p>Estás viendo: https://www.ceti.mx/alumnos/horario.html?grupo=4A#lunes</p>
  <p>El servidor recibió la ruta y la consulta; el fragmento #lunes sólo lo usa tu navegador.</p>
</body>
</html>`,
      explanation:
        "El fragmento sirve para saltar a una sección de la página que ya llegó; por eso el servidor nunca lo ve.",
      runnable: true,
    },
    {
      type: "fill_blank",
      prompt:
        "Escribe la URL **segura** del recurso `alumnos/horario.html` en `www.ceti.mx`, pidiendo el grupo 4A y saltando a la sección `lunes`.",
      template: `{{0}}://www.ceti.mx/{{1}}?grupo=4A#{{2}}`,
      blanks: [
        { answer: "https", hint: "El protocolo cifrado." },
        { answer: "alumnos/horario.html", hint: "Carpeta y archivo." },
        { answer: "lunes", hint: "El fragmento, sin el #." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Desarma una URL

Analiza esta dirección:

\`https://tienda.ceti.mx/papeleria/cuadernos?color=azul\`

Completa la lista \`<ul id="partes">\` para que tenga **exactamente 4** \`<li>\`, en este orden y con este formato literal:

\`\`\`
Protocolo: https
Dominio: ...
Ruta: ...
Consulta: ...
\`\`\`

La ruta empieza con \`/\` y la consulta incluye el \`?\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Partes de una URL</title>
</head>
<body>
  <h1>https://tienda.ceti.mx/papeleria/cuadernos?color=azul</h1>
  <ul id="partes">
    <li>Protocolo: https</li>
    <!-- TODO: dominio, ruta y consulta, un li para cada uno -->
  </ul>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Partes de una URL</title>
</head>
<body>
  <h1>https://tienda.ceti.mx/papeleria/cuadernos?color=azul</h1>
  <ul id="partes">
    <li>Protocolo: https</li>
    <li>Dominio: tienda.ceti.mx</li>
    <li>Ruta: /papeleria/cuadernos</li>
    <li>Consulta: ?color=azul</li>
  </ul>
</body>
</html>`,
        hints: [
          "¿Dónde termina el dominio y dónde empieza la ruta?",
          "El dominio va de después de `://` hasta antes de la primera `/`.",
          "Todo lo que empieza en `?` es la consulta: `?color=azul`.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          {
            stdin: `print(cuenta("#partes li"));
print(texto("#partes li:first-child"));`,
            expectedStdout: "4\nProtocolo: https\n",
            visible: true,
            description: "La lista tiene las 4 partes",
          },
          {
            stdin: `print(texto("#partes li:nth-child(2)"));
print(texto("#partes li:nth-child(3)"));`,
            expectedStdout: "Dominio: tienda.ceti.mx\nRuta: /papeleria/cuadernos\n",
            visible: false,
            description: "Dominio y ruta correctos",
          },
          {
            stdin: `print(texto("#partes li:last-child"));`,
            expectedStdout: "Consulta: ?color=azul\n",
            visible: false,
            description: "La consulta va al final e incluye el ?",
          },
        ],
      },
    },
  ],
});
