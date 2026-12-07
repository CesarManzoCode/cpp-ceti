import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "enlaces",
  title: "Enlaces internos y externos",
  description:
    "Conecta páginas con a href: saltos dentro de la misma página, sitios externos en otra pestaña y correos.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# La etiqueta \`<a>\`

\`href\` es la URL a la que lleva el enlace; el texto de adentro es lo que se ve.

| Tipo | Ejemplo |
| --- | --- |
| Externo | \`<a href="https://www.ceti.mx">Sitio del CETI</a>\` |
| Otra página tuya | \`<a href="horarios.html">Horarios</a>\` |
| Interno (misma página) | \`<a href="#contacto">Contacto</a>\` → salta al elemento con \`id="contacto"\` |
| Correo | \`<a href="mailto:robotica@ceti.mx">Escríbenos</a>\` |

Para abrir un sitio externo en otra pestaña: \`target="_blank"\` y, por seguridad, \`rel="noopener"\` (la otra página no podrá controlar la tuya).

El texto del enlace debe decir **a dónde lleva**: "Horarios del club" se entiende; "clic aquí", no.`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Club de ajedrez</title>
</head>
<body>
  <nav>
    <a href="#reglas">Reglas</a>
    <a href="#torneo">Torneo</a>
  </nav>
  <h1>Club de ajedrez</h1>
  <section id="reglas">
    <h2>Reglas</h2>
    <p>Se juega con reloj de 10 minutos.</p>
  </section>
  <section id="torneo">
    <h2>Torneo</h2>
    <p>Inscríbete con <a href="mailto:ajedrez@ceti.mx">el profesor del club</a>.</p>
    <p>Consulta el <a href="https://www.fide.com" target="_blank" rel="noopener">reglamento oficial</a>.</p>
  </section>
</body>
</html>`,
      explanation:
        "El `#` de `href=\"#torneo\"` es el fragmento de la URL que viste en la unidad 1: apunta al `id` de un elemento de esta misma página.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "¿Qué hace `<a href=\"#contacto\">Contacto</a>`?",
      options: [
        "Abre la página contacto.html",
        "Salta al elemento con `id=\"contacto\"` de la misma página",
        "Manda un correo a contacto",
        "Nada: falta el dominio",
      ],
      correctIndex: 1,
      explanation:
        "Un `href` que empieza con `#` es un fragmento: lleva a la parte de la página con ese `id`.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa un enlace externo que abra en **otra pestaña** de forma segura.",
      template: `<a {{0}}="https://www.ceti.mx" target="{{1}}" rel="{{2}}">Sitio del CETI</a>`,
      blanks: [{ answer: "href" }, { answer: "_blank" }, { answer: "noopener" }],
    },
    {
      type: "matching",
      prompt: "Relaciona cada `href` con a dónde lleva.",
      pairs: [
        { left: "https://www.ceti.mx", right: "Otro sitio web" },
        { left: "#horarios", right: "Una sección de esta página" },
        { left: "mailto:club@ceti.mx", right: "Abrir el programa de correo" },
        { left: "inscripcion.html", right: "Otra página del mismo sitio" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Página del club de robótica

Completa la página:

1. En el \`<nav>\`, **dos** enlaces internos: \`href="#horarios"\` (texto \`Horarios\`) y \`href="#contacto"\` (texto \`Contacto\`), en ese orden.
2. Las dos secciones deben tener \`id="horarios"\` e \`id="contacto"\`.
3. En la sección de contacto:
   - un enlace a \`https://www.ceti.mx\` que abra en otra pestaña con \`target="_blank"\` y \`rel="noopener"\`;
   - un enlace de correo a \`robotica@ceti.mx\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Club de robótica</title>
</head>
<body>
  <nav>
    <!-- TODO: enlaces a #horarios y #contacto -->
  </nav>
  <h1>Club de robótica</h1>
  <section>
    <h2>Horarios</h2>
    <p>Martes y jueves de 14:00 a 16:00.</p>
  </section>
  <section>
    <h2>Contacto</h2>
    <!-- TODO: enlace al sitio del CETI y enlace de correo -->
  </section>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Club de robótica</title>
</head>
<body>
  <nav>
    <a href="#horarios">Horarios</a>
    <a href="#contacto">Contacto</a>
  </nav>
  <h1>Club de robótica</h1>
  <section id="horarios">
    <h2>Horarios</h2>
    <p>Martes y jueves de 14:00 a 16:00.</p>
  </section>
  <section id="contacto">
    <h2>Contacto</h2>
    <p>Visita el <a href="https://www.ceti.mx" target="_blank" rel="noopener">sitio del CETI</a>.</p>
    <p>Escríbenos a <a href="mailto:robotica@ceti.mx">robotica@ceti.mx</a>.</p>
  </section>
</body>
</html>`,
        hints: [
          "¿Qué atributo necesita una sección para que un enlace con `#` pueda saltar a ella?",
          "Los enlaces internos son `<a href=\"#horarios\">` y `<a href=\"#contacto\">`; las secciones llevan `id=\"horarios\"` e `id=\"contacto\"`.",
          "El correo se enlaza con `href=\"mailto:robotica@ceti.mx\"`.",
        ],
        difficulty: "medium",
        xpReward: 25,
        testCases: [
          {
            stdin: `print(cuenta("nav a"));
print(attr("nav a", "href"));`,
            expectedStdout: "2\n#horarios\n",
            visible: true,
            description: "El menú tiene dos enlaces y el primero va a #horarios",
          },
          {
            stdin: `print(existe("#horarios"), existe("#contacto"));
print(attr('nav a[href="#contacto"]', "href"));
click('nav a[href="#contacto"]');
print(navegaciones().join(","));`,
            expectedStdout: "true true\n#contacto\n#contacto\n",
            visible: false,
            description: "Las secciones existen y el enlace interno lleva a #contacto",
          },
          {
            stdin: `var ext = 'a[href="https://www.ceti.mx"]';
print(attr(ext, "target"));
print(attr(ext, "rel").split(" ").indexOf("noopener") >= 0);
print(existe('a[href="mailto:robotica@ceti.mx"]'));`,
            expectedStdout: "_blank\ntrue\ntrue\n",
            visible: false,
            description: "Enlace externo seguro y enlace de correo",
          },
        ],
      },
    },
  ],
});
