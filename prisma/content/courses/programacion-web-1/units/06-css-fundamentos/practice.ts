import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "web1-css-credencial",
    title: "Colores de la credencial",
    description: "Reglas con selectores de tipo, clase, id y descendiente.",
    prompt: `## Credencial digital

Escribe el CSS (no cambies el HTML):

| Selector | Propiedad | Valor |
| --- | --- | --- |
| \`body\` | \`background-color\` | \`#e0f2fe\` |
| \`h1\` | \`color\` | \`#1e40af\` |
| \`.dato\` | \`color\` | \`#374151\` |
| \`#vigencia\` | \`color\` | \`#15803d\` |
| \`.credencial strong\` | \`color\` | \`#0f172a\` |`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Credencial</title>
  <style>
    /* TODO */
  </style>
</head>
<body>
  <section class="credencial">
    <h1>CETI Colomos</h1>
    <p class="dato"><strong>Nombre:</strong> Mariana López</p>
    <p class="dato"><strong>Carrera:</strong> Desarrollo de Software</p>
    <p class="dato" id="vigencia"><strong>Vigencia:</strong> agosto 2027</p>
  </section>
  <p><strong>Importante:</strong> esta credencial es personal.</p>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Credencial</title>
  <style>
    body { background-color: #e0f2fe; }
    h1 { color: #1e40af; }
    .dato { color: #374151; }
    #vigencia { color: #15803d; }
    .credencial strong { color: #0f172a; }
  </style>
</head>
<body>
  <section class="credencial">
    <h1>CETI Colomos</h1>
    <p class="dato"><strong>Nombre:</strong> Mariana López</p>
    <p class="dato"><strong>Carrera:</strong> Desarrollo de Software</p>
    <p class="dato" id="vigencia"><strong>Vigencia:</strong> agosto 2027</p>
  </section>
  <p><strong>Importante:</strong> esta credencial es personal.</p>
</body>
</html>`,
    hints: [
      "¿Quién gana en el párrafo de vigencia: `.dato` o `#vigencia`?",
      "`.credencial strong` sólo elige los `strong` que están dentro de la credencial.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: `print(color("body", "background-color"));
print(color("h1"));`,
        expectedStdout: "rgb(224, 242, 254)\nrgb(30, 64, 175)\n",
        visible: true,
        description: "Fondo y título",
      },
      {
        stdin: `print(color(".dato"));
print(color("#vigencia"));`,
        expectedStdout: "rgb(55, 65, 81)\nrgb(21, 128, 61)\n",
        visible: false,
        description: "Clase e id",
      },
      {
        stdin: `print(color(".credencial strong"));
print(color("body > p strong") === color(".credencial strong"));`,
        expectedStdout: "rgb(15, 23, 42)\nfalse\n",
        visible: false,
        description: "El descendiente no alcanza al strong de fuera",
      },
    ],
  },
  {
    slug: "web1-css-especificidad",
    title: "Gana la regla correcta",
    description: "Resuelve conflictos con especificidad sin tocar las reglas existentes.",
    prompt: `## Lista de pendientes

El \`<style>\` ya trae \`li { color: #374151; }\` y **al final** \`.pendiente { color: #0f172a; }\`. No los modifiques ni los borres. Agrega reglas para que:

1. Los \`li\` con clase \`hecho\` se vean \`#15803d\`.
2. El \`li\` con \`id="urgente"\` (que también tiene clase \`pendiente\`) se vea \`#b91c1c\`.
3. Todo el texto de la lista mida \`20px\` con **una** regla en \`ul\` (los \`li\` lo heredan).`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Pendientes</title>
  <style>
    /* TODO: tus reglas */
    li { color: #374151; }
    .pendiente { color: #0f172a; }
  </style>
</head>
<body>
  <h1>Pendientes del proyecto</h1>
  <ul>
    <li class="hecho">Diagrama del circuito</li>
    <li class="pendiente">Soldar la placa</li>
    <li class="pendiente" id="urgente">Comprar el sensor</li>
    <li>Ensayar la exposición</li>
  </ul>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Pendientes</title>
  <style>
    ul { font-size: 20px; }
    .hecho { color: #15803d; }
    #urgente { color: #b91c1c; }
    li { color: #374151; }
    .pendiente { color: #0f172a; }
  </style>
</head>
<body>
  <h1>Pendientes del proyecto</h1>
  <ul>
    <li class="hecho">Diagrama del circuito</li>
    <li class="pendiente">Soldar la placa</li>
    <li class="pendiente" id="urgente">Comprar el sensor</li>
    <li>Ensayar la exposición</li>
  </ul>
</body>
</html>`,
    hints: [
      "¿Por qué `.hecho` gana a `li` aunque esté antes en el archivo?",
      "Para ganarle a `.pendiente` en el último elemento necesitas algo más específico que una clase.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: `print(color(".hecho"));
print(color("#urgente"));`,
        expectedStdout: "rgb(21, 128, 61)\nrgb(185, 28, 28)\n",
        visible: true,
        description: "Hecho en verde y urgente en rojo",
      },
      {
        stdin: `print(color("li.pendiente"));
print(color("li:last-child"));`,
        expectedStdout: "rgb(15, 23, 42)\nrgb(55, 65, 81)\n",
        visible: false,
        description: "Las reglas originales siguen aplicando a los demás",
      },
      {
        stdin: `print(css("ul", "font-size"));
print(textos("li").length, css("li:last-child", "font-size"));`,
        expectedStdout: "20px\n4 20px\n",
        visible: false,
        description: "El tamaño se hereda de la lista",
      },
    ],
  },
  {
    slug: "web1-css-articulo",
    title: "Tipografía de un artículo",
    description: "Tamaños en rem, interlineado, alineación y transformación de texto.",
    prompt: `## Artículo de divulgación

Escribe el CSS:

| Selector | Propiedades |
| --- | --- |
| \`body\` | \`font-family: Georgia, serif\`, \`line-height: 1.6\`, \`color: #333333\` |
| \`h1\` | \`font-size: 2.5rem\` (40px), \`text-align: center\` |
| \`.autor\` | \`font-size: 0.875rem\` (14px), \`text-transform: uppercase\` |
| \`blockquote\` | \`font-size: 20px\`, \`color: #7c3aed\` |`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Artículo</title>
  <style>
    /* TODO */
  </style>
</head>
<body>
  <h1>¿Cómo funciona un transistor?</h1>
  <p class="autor">Por la academia de electrónica</p>
  <p>Un transistor es un interruptor que no tiene partes móviles.</p>
  <blockquote>Sin transistores no existirían las computadoras.</blockquote>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Artículo</title>
  <style>
    body {
      font-family: Georgia, serif;
      line-height: 1.6;
      color: #333333;
    }
    h1 {
      font-size: 2.5rem;
      text-align: center;
    }
    .autor {
      font-size: 0.875rem;
      text-transform: uppercase;
    }
    blockquote {
      font-size: 20px;
      color: #7c3aed;
    }
  </style>
</head>
<body>
  <h1>¿Cómo funciona un transistor?</h1>
  <p class="autor">Por la academia de electrónica</p>
  <p>Un transistor es un interruptor que no tiene partes móviles.</p>
  <blockquote>Sin transistores no existirían las computadoras.</blockquote>
</body>
</html>`,
    hints: [
      "¿Cuántos píxeles son 2.5rem si la raíz mide 16px?",
      "El interlineado y el color del `body` se heredan a todos los párrafos.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: `print(css("h1", "font-size"), css("h1", "text-align"));`,
        expectedStdout: "40px center\n",
        visible: true,
        description: "Título grande y centrado",
      },
      {
        stdin: `print(css(".autor", "font-size"), css(".autor", "text-transform"));
print(css("p:not(.autor)", "line-height"), color("p:not(.autor)"));`,
        expectedStdout: "14px uppercase\n1.6 rgb(51, 51, 51)\n",
        visible: false,
        description: "Autor en pequeño y párrafo con herencia",
      },
      {
        stdin: `print(css("blockquote", "font-size"), color("blockquote"));`,
        expectedStdout: "20px rgb(124, 58, 237)\n",
        visible: false,
        description: "Cita destacada",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
