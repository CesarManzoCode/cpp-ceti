import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "alternativos-idioma",
  title: "Textos alternativos e idioma",
  description:
    "Escribe alt útiles, vacía el alt de lo decorativo y declara el idioma de la página y de las frases en otro idioma.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# Que la página se entienda sin verla

**Texto alternativo**

| Imagen | \`alt\` |
| --- | --- |
| Informa algo | Lo que informa: \`alt="Fachada del plantel Colomos con alumnos entrando"\` |
| Es un enlace o botón | A dónde lleva o qué hace: \`alt="Ir al inicio"\` |
| Sólo decora | Vacío: \`alt=""\` (el lector la salta) |

No empieces con "imagen de…": el lector ya anuncia que es una imagen.

**Idioma**

- \`<html lang="es">\`: el lector de pantalla elige la voz en español.
- Una frase en otro idioma se marca: \`<span lang="en">Hello World</span>\`. Así se pronuncia bien y no como "jelo uorld".`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Programación</title>
</head>
<body>
  <a href="#inicio"><img src="logo.png" alt="Ir al inicio"></a>
  <img src="onda.png" alt="">
  <p>Tu primer programa siempre imprime <span lang="en">Hello World</span>.</p>
</body>
</html>`,
      explanation:
        "El logo es un enlace, así que su `alt` dice a dónde lleva. La onda sólo decora: `alt` vacío. La frase en inglés lleva su propio `lang`.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "Una imagen de una línea punteada separa dos secciones. ¿Qué `alt` le pones?",
      options: ["`alt=\"línea punteada\"`", "`alt=\"\"`", "Sin atributo `alt`", "`alt=\"imagen decorativa\"`"],
      correctIndex: 1,
      feedbackPerOption: [
        "Eso obliga a escuchar algo que no aporta nada.",
        "",
        "Sin `alt`, muchos lectores leen el nombre del archivo.",
        "Sigue siendo ruido para quien escucha la página.",
      ],
      explanation: "`alt=\"\"` vacío le dice al lector de pantalla que la imagen es decorativa.",
    },
    {
      type: "fill_blank",
      prompt: "Declara el idioma de la página y marca la frase en inglés.",
      template: `<html {{0}}="es">
...
<p>El lema del club es <span lang="{{1}}">Keep coding</span>.</p>`,
      blanks: [{ answer: "lang" }, { answer: "en" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Página bilingüe accesible

Arregla la página:

1. \`<html>\` con \`lang="es"\`.
2. La foto \`plantel.jpg\` necesita un \`alt\` que describa la escena, de **al menos 15 caracteres**.
3. La imagen \`separador.png\` es decorativa: \`alt=""\`.
4. En el párrafo, la frase \`Hello World\` va dentro de \`<span lang="en">\`.`,
        starterCode: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Bienvenida</title>
</head>
<body>
  <h1>Bienvenidos al CETI</h1>
  <img src="plantel.jpg">
  <img src="separador.png">
  <p>En tu primera clase de programación vas a imprimir Hello World.</p>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Bienvenida</title>
</head>
<body>
  <h1>Bienvenidos al CETI</h1>
  <img src="plantel.jpg" alt="Fachada del plantel Colomos con alumnos entrando">
  <img src="separador.png" alt="">
  <p>En tu primera clase de programación vas a imprimir <span lang="en">Hello World</span>.</p>
</body>
</html>`,
        hints: [
          "¿Qué atributo de `<html>` hace que el lector elija la voz en español?",
          "Describe lo que se ve en la foto, como si se la contaras a alguien por teléfono.",
          "Un `alt` vacío se escribe `alt=\"\"`; no es lo mismo que no ponerlo.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: `print(attr("html", "lang"));
print(attr('img[src="separador.png"]', "alt") === "");`,
            expectedStdout: "es\ntrue\n",
            visible: true,
            description: "Idioma de la página e imagen decorativa",
          },
          {
            stdin: `var i = $('img[src="plantel.jpg"]');
var a = i ? (i.getAttribute("alt") || "").trim() : "";
print(a.length >= 15);`,
            expectedStdout: "true\n",
            visible: false,
            description: "La foto tiene un alt descriptivo",
          },
          {
            stdin: `print(attr("p span", "lang"));
print(texto("p span"));`,
            expectedStdout: "en\nHello World\n",
            visible: false,
            description: "La frase en inglés está marcada",
          },
        ],
      },
    },
  ],
});
