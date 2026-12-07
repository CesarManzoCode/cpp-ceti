import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "post-json",
  title: "Enviar datos con POST",
  description:
    "Manda un objeto como JSON con fetch, deshabilita el botón mientras esperas y muestra la respuesta del servidor.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Mandar datos al servidor

Para **crear** algo (un reporte, un alumno, un comentario) se usa \`POST\`. A \`fetch\` le pasas un segundo argumento con las opciones:

\`\`\`js
const respuesta = await fetch("/api/reportes", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ salon: "B-204", descripcion: "Proyector sin imagen" })
});
\`\`\`

- \`method\`: sin él, \`fetch\` hace \`GET\`.
- \`headers\`: le avisa al servidor que el cuerpo es JSON.
- \`body\`: **texto**. Un objeto no viaja tal cual: conviértelo con \`JSON.stringify\`.

Mientras esperas, **deshabilita el botón** para que nadie mande el reporte dos veces, y vuelve a habilitarlo en un \`finally\`. Casi siempre el servidor responde el registro creado (por ejemplo con su \`id\`).`,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>POST</title>
</head>
<body>
  <script>
    const reporte = { salon: "B-204", descripcion: "Proyector sin imagen" };
    const opciones = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reporte)
    };
    console.log(opciones.method);
    console.log(opciones.body);
    console.log(typeof opciones.body);

    fetch("/api/reportes", opciones)
      .then(() => console.log("Enviado"))
      .catch(() => console.log("En la vista previa no hay servidor"));
  </script>
</body>
</html>`,
      explanation:
        "El cuerpo ya es un `string` con formato JSON. La petición se rechaza porque aquí no hay servidor; ese mensaje sale al final porque la promesa se resuelve después del código síncrono.",
      runnable: true,
      expectedOutput: `POST
{"salon":"B-204","descripcion":"Proyector sin imagen"}
string
En la vista previa no hay servidor`,
    },
    {
      type: "quiz",
      question: "¿Por qué se escribe `body: JSON.stringify(reporte)` y no `body: reporte`?",
      options: [
        "Porque el cuerpo de una petición viaja como texto.",
        "Porque `JSON.stringify` cifra los datos.",
        "Porque sin eso `fetch` hace GET.",
        "Porque así el servidor responde más rápido.",
      ],
      correctIndex: 0,
      feedbackPerOption: [
        "",
        "`JSON.stringify` sólo convierte a texto; no protege nada.",
        "El método lo decide `method`, no el cuerpo.",
        "La velocidad no tiene que ver con eso.",
      ],
      explanation: "Un objeto de JavaScript no se puede mandar por la red tal cual: se serializa a texto JSON.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la petición que crea un alumno.",
      template: `const r = await fetch("/api/alumnos", {
  method: "{{0}}",
  headers: { "Content-Type": "{{1}}" },
  body: JSON.{{2}}({ nombre: "Ana", grupo: "5A" })
});`,
      blanks: [
        { answer: "POST" },
        { answer: "application/json" },
        { answer: "stringify" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Reportar una falla en el salón

El formulario \`#form-reporte\` tiene el \`<select id="salon">\`, el \`<textarea id="descripcion">\`, el botón \`#enviar\` y \`<p id="mensaje">\`.

Al **enviar** el formulario (evita que la página se recargue):

1. Si la descripción (sin espacios a los lados) está vacía: \`#mensaje\` = \`Describe la falla\` y **no** hagas ninguna petición.
2. Si no: deshabilita \`#enviar\`, escribe \`Enviando...\` y haz \`POST /api/reportes\` con el cuerpo JSON \`{"salon": ..., "descripcion": ...}\` (descripción ya recortada).
3. Si la respuesta es exitosa, el servidor responde \`{"id": 17}\`: \`#mensaje\` = \`Reporte #17 registrado\` y vacía la descripción.
4. Si la respuesta no es exitosa o no hay conexión: \`#mensaje\` = \`No se pudo registrar el reporte\`.
5. En cualquier caso, al terminar vuelve a habilitar \`#enviar\`.`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Reporte de fallas</title>
  <style>
    body { font-family: sans-serif; }
    label { display: block; margin-top: 8px; }
    textarea { width: 280px; height: 60px; }
  </style>
</head>
<body>
  <form id="form-reporte">
    <label for="salon">Salón</label>
    <select id="salon">
      <option value="A-101">A-101</option>
      <option value="B-204">B-204</option>
      <option value="Lab-3">Lab-3</option>
    </select>
    <label for="descripcion">¿Qué falla?</label>
    <textarea id="descripcion"></textarea>
    <button id="enviar">Enviar reporte</button>
  </form>
  <p id="mensaje" role="status"></p>
  <script>
    const form = document.querySelector("#form-reporte");
    const boton = document.querySelector("#enviar");
    const mensaje = document.querySelector("#mensaje");

    // TODO: submit con preventDefault, validación, fetch POST y finally
  </script>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Reporte de fallas</title>
  <style>
    body { font-family: sans-serif; }
    label { display: block; margin-top: 8px; }
    textarea { width: 280px; height: 60px; }
  </style>
</head>
<body>
  <form id="form-reporte">
    <label for="salon">Salón</label>
    <select id="salon">
      <option value="A-101">A-101</option>
      <option value="B-204">B-204</option>
      <option value="Lab-3">Lab-3</option>
    </select>
    <label for="descripcion">¿Qué falla?</label>
    <textarea id="descripcion"></textarea>
    <button id="enviar">Enviar reporte</button>
  </form>
  <p id="mensaje" role="status"></p>
  <script>
    const form = document.querySelector("#form-reporte");
    const boton = document.querySelector("#enviar");
    const mensaje = document.querySelector("#mensaje");

    form.addEventListener("submit", async (evento) => {
      evento.preventDefault();
      const salon = document.querySelector("#salon").value;
      const descripcion = document.querySelector("#descripcion").value.trim();
      if (descripcion === "") {
        mensaje.textContent = "Describe la falla";
        return;
      }
      boton.disabled = true;
      mensaje.textContent = "Enviando...";
      try {
        const r = await fetch("/api/reportes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ salon: salon, descripcion: descripcion })
        });
        if (!r.ok) {
          throw new Error("HTTP " + r.status);
        }
        const datos = await r.json();
        mensaje.textContent = "Reporte #" + datos.id + " registrado";
        document.querySelector("#descripcion").value = "";
      } catch (error) {
        mensaje.textContent = "No se pudo registrar el reporte";
      } finally {
        boton.disabled = false;
      }
    });
  </script>
</body>
</html>`,
        hints: [
          "¿Qué tiene que pasar con el evento `submit` para que la página no se recargue?",
          "Las opciones de `fetch` llevan `method`, `headers` y `body: JSON.stringify({ salon: salon, descripcion: descripcion })`.",
          "Lanza un error si `!r.ok` para que el `catch` maneje los dos tipos de falla, y habilita el botón en `finally`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: `@fetch POST /api/reportes 201 {"id":17}
elegir("#salon", "B-204");
escribir("#descripcion", "  Proyector sin imagen ");
click("#enviar");
print(texto("#mensaje"));
print($("#enviar").disabled);
await esperar(0);
var p = peticiones()[0];
print(p.method + " " + p.url);
var cuerpo = JSON.parse(p.body);
print(cuerpo.salon + " / " + cuerpo.descripcion);
print(texto("#mensaje"));
print($("#enviar").disabled);
print(navegaciones().length);`,
            expectedStdout:
              "Enviando...\ntrue\nPOST /api/reportes\nB-204 / Proyector sin imagen\nReporte #17 registrado\nfalse\n0\n",
            visible: true,
            description: "Reporte registrado",
          },
          {
            stdin: `@fetch POST /api/reportes 500 {"error":"falla"}
elegir("#salon", "A-101");
escribir("#descripcion", "No sirve el aire");
enviar("#form-reporte");
await esperar(0);
print(texto("#mensaje"));
print($("#enviar").disabled);
print(peticiones().length);`,
            expectedStdout: "No se pudo registrar el reporte\nfalse\n1\n",
            description: "El servidor responde 500",
          },
          {
            stdin: `escribir("#descripcion", "   ");
enviar("#form-reporte");
print(texto("#mensaje"));
print(peticiones().length);
elegir("#salon", "Lab-3");
escribir("#descripcion", "Faltan sillas");
enviar("#form-reporte");
await esperar(0);
print(texto("#mensaje"));
print($("#enviar").disabled);`,
            expectedStdout:
              "Describe la falla\n0\nNo se pudo registrar el reporte\nfalse\n",
            description: "Descripción vacía y sin conexión",
          },
          {
            stdin: `@fetch POST /api/reportes 201 {"id":250}
elegir("#salon", "Lab-3");
escribir("#descripcion", "Teclado roto en la PC 12");
enviar("#form-reporte");
await esperar(0);
var cuerpo = JSON.parse(peticiones()[0].body);
print(cuerpo.salon + " / " + cuerpo.descripcion);
print(texto("#mensaje"));
print("[" + valor("#descripcion") + "]");`,
            expectedStdout:
              "Lab-3 / Teclado roto en la PC 12\nReporte #250 registrado\n[]\n",
            description: "Otro salón y otro id",
          },
        ],
      },
    },
  ],
});
