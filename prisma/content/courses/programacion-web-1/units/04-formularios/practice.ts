import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "web1-form-contacto",
    title: "Formulario de contacto",
    description: "Tres campos con etiqueta, nombre y validación básica.",
    prompt: `## Contacto con la academia

Completa \`<form id="contacto" action="/contacto" method="post">\` con:

| id / name | Control | Reglas |
| --- | --- | --- |
| \`nombre\` | \`input type="text"\` | obligatorio |
| \`correo\` | \`input type="email"\` | obligatorio |
| \`mensaje\` | \`textarea\` | obligatorio, \`rows="5"\` |

Cada control con su \`<label for>\`, y al final un \`<button type="submit">\` con el texto \`Enviar\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Contacto</title>
</head>
<body>
  <h1>Escríbele a la academia</h1>
  <form id="contacto" action="/contacto" method="post">
    <!-- TODO -->
  </form>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Contacto</title>
</head>
<body>
  <h1>Escríbele a la academia</h1>
  <form id="contacto" action="/contacto" method="post">
    <label for="nombre">Nombre</label>
    <input type="text" id="nombre" name="nombre" required>

    <label for="correo">Correo</label>
    <input type="email" id="correo" name="correo" required>

    <label for="mensaje">Mensaje</label>
    <textarea id="mensaje" name="mensaje" rows="5" required></textarea>

    <button type="submit">Enviar</button>
  </form>
</body>
</html>`,
    hints: [
      "¿Qué atributo une cada `label` con su campo?",
      "Los tres controles llevan `required`; el `name` es igual a su `id`.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: `print(cuenta('label[for="nombre"]'), cuenta('label[for="correo"]'), cuenta('label[for="mensaje"]'));`,
        expectedStdout: "1 1 1\n",
        visible: true,
        description: "Cada campo tiene su etiqueta",
      },
      {
        stdin: `print(attr("#nombre", "name"), attr("#correo", "type"), etiqueta("#mensaje"), attr("#mensaje", "rows"));
print(cuenta("#contacto [required]"));`,
        expectedStdout: "nombre email textarea 5\n3\n",
        visible: false,
        description: "Tipos, nombres y campos obligatorios",
      },
      {
        stdin: `print(texto("#contacto button"));
click("#contacto button");
print(navegaciones().join(","));`,
        expectedStdout: "Enviar\nsubmit:/contacto\n",
        visible: false,
        description: "El botón envía a /contacto",
      },
    ],
  },
  {
    slug: "web1-encuesta-cafeteria",
    title: "Encuesta de la cafetería",
    description: "Radios agrupados, casillas independientes y una lista desplegable.",
    prompt: `## Encuesta de la cafetería

Dentro de \`<form id="encuesta">\`:

1. \`<fieldset>\` con \`<legend>Calificación</legend>\` y **tres** \`radio\` con \`name="calificacion"\` y \`value\` \`buena\`, \`regular\`, \`mala\` (en ese orden).
2. \`<fieldset>\` con \`<legend>¿Qué compras?</legend>\` y **dos** \`checkbox\` con \`name="compras"\` y \`value\` \`comida\` y \`bebidas\`.
3. Un \`<select id="horario" name="horario">\` con 2 opciones: \`value="manana"\` (texto \`Mañana\`) y \`value="tarde"\` (texto \`Tarde\`), con su \`<label for="horario">\`.

Cada radio y cada casilla con su propio \`id\` y su \`<label for>\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Encuesta</title>
</head>
<body>
  <h1>Encuesta de la cafetería</h1>
  <form id="encuesta" action="/encuesta" method="post">
    <!-- TODO -->
    <button type="submit">Enviar</button>
  </form>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Encuesta</title>
</head>
<body>
  <h1>Encuesta de la cafetería</h1>
  <form id="encuesta" action="/encuesta" method="post">
    <fieldset>
      <legend>Calificación</legend>
      <input type="radio" id="cal-buena" name="calificacion" value="buena">
      <label for="cal-buena">Buena</label>
      <input type="radio" id="cal-regular" name="calificacion" value="regular">
      <label for="cal-regular">Regular</label>
      <input type="radio" id="cal-mala" name="calificacion" value="mala">
      <label for="cal-mala">Mala</label>
    </fieldset>

    <fieldset>
      <legend>¿Qué compras?</legend>
      <input type="checkbox" id="compra-comida" name="compras" value="comida">
      <label for="compra-comida">Comida</label>
      <input type="checkbox" id="compra-bebidas" name="compras" value="bebidas">
      <label for="compra-bebidas">Bebidas</label>
    </fieldset>

    <label for="horario">Horario en que vas</label>
    <select id="horario" name="horario">
      <option value="manana">Mañana</option>
      <option value="tarde">Tarde</option>
    </select>

    <button type="submit">Enviar</button>
  </form>
</body>
</html>`,
    hints: [
      "¿Qué diferencia de comportamiento hay entre un radio y un checkbox?",
      "Los radio comparten `name=\"calificacion\"`; las casillas, `name=\"compras\"`.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: `print(textos("#encuesta legend").join(" | "));
print(cuenta('input[type="radio"][name="calificacion"]'), cuenta('input[type="checkbox"][name="compras"]'));`,
        expectedStdout: "Calificación | ¿Qué compras?\n3 2\n",
        visible: true,
        description: "Grupos y cantidad de opciones",
      },
      {
        stdin: `print($$('input[name="calificacion"]').map(function (r) { return r.value; }).join(" "));
print($$('input[name="compras"]').map(function (c) { return c.value; }).join(" "));
print($$("#encuesta input").every(function (i) { return cuenta('label[for="' + i.id + '"]') === 1; }));`,
        expectedStdout: "buena regular mala\ncomida bebidas\ntrue\n",
        visible: false,
        description: "Valores en orden y una etiqueta por opción",
      },
      {
        stdin: `print($$("#horario option").map(function (o) { return o.value; }).join(" "));
elegir("#horario", "tarde");
print(valor("#horario"), cuenta('label[for="horario"]'));`,
        expectedStdout: "manana tarde\ntarde 1\n",
        visible: false,
        description: "La lista desplegable de horario",
      },
    ],
  },
  {
    slug: "web1-pedido-material",
    title: "Pedido de material",
    description: "Validación con pattern, rangos numéricos, fechas y longitud.",
    prompt: `## Pedido de material del laboratorio

Agrega las reglas que faltan:

| Campo | Reglas |
| --- | --- |
| \`#clave\` (text) | obligatorio, \`pattern="[A-Z]{3}-[0-9]{3}"\` (por ejemplo \`RES-220\`) |
| \`#piezas\` (number) | obligatorio, \`min="1"\`, \`max="50"\` |
| \`#entrega\` | \`type="date"\`, obligatorio |
| \`#motivo\` (textarea) | obligatorio, \`minlength="10"\` y \`maxlength="300"\` |
| \`#correo\` | \`type="email"\`, opcional |`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Pedido</title>
</head>
<body>
  <h1>Pedido de material</h1>
  <form action="/pedidos" method="post">
    <label for="clave">Clave del componente</label>
    <input type="text" id="clave" name="clave">

    <label for="piezas">Piezas</label>
    <input type="number" id="piezas" name="piezas">

    <label for="entrega">Fecha de entrega</label>
    <input type="text" id="entrega" name="entrega">

    <label for="motivo">Motivo</label>
    <textarea id="motivo" name="motivo"></textarea>

    <label for="correo">Correo para avisarte</label>
    <input type="text" id="correo" name="correo">

    <button type="submit">Pedir</button>
  </form>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Pedido</title>
</head>
<body>
  <h1>Pedido de material</h1>
  <form action="/pedidos" method="post">
    <label for="clave">Clave del componente</label>
    <input type="text" id="clave" name="clave" required pattern="[A-Z]{3}-[0-9]{3}">

    <label for="piezas">Piezas</label>
    <input type="number" id="piezas" name="piezas" required min="1" max="50">

    <label for="entrega">Fecha de entrega</label>
    <input type="date" id="entrega" name="entrega" required>

    <label for="motivo">Motivo</label>
    <textarea id="motivo" name="motivo" required minlength="10" maxlength="300"></textarea>

    <label for="correo">Correo para avisarte</label>
    <input type="email" id="correo" name="correo">

    <button type="submit">Pedir</button>
  </form>
</body>
</html>`,
    hints: [
      "¿Cuáles campos son obligatorios y cuál no?",
      "El patrón se copia tal cual: `[A-Z]{3}-[0-9]{3}`.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: `print(attr("#clave", "pattern"), existe("#clave[required]"));`,
        expectedStdout: "[A-Z]{3}-[0-9]{3} true\n",
        visible: true,
        description: "La clave tiene patrón y es obligatoria",
      },
      {
        stdin: `print(attr("#piezas", "min"), attr("#piezas", "max"), existe("#piezas[required]"));
print(attr("#entrega", "type"), existe("#entrega[required]"));`,
        expectedStdout: "1 50 true\ndate true\n",
        visible: false,
        description: "Rango de piezas y fecha obligatoria",
      },
      {
        stdin: `print(attr("#motivo", "minlength"), attr("#motivo", "maxlength"), existe("#motivo[required]"));
print(attr("#correo", "type"), existe("#correo[required]"));`,
        expectedStdout: "10 300 true\nemail false\n",
        visible: false,
        description: "Longitud del motivo y correo opcional",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
