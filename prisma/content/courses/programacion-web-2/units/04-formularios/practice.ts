import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "web2-form-fuerza-clave",
    title: "Medidor de contraseña",
    description: "Evalúa una contraseña mientras se escribe.",
    prompt: `## Medidor de contraseña

La página tiene \`<input id="clave" type="password">\` y \`<p id="fuerza">\`. En cada \`input\` de \`#clave\`, escribe el texto en \`#fuerza\` y su atributo \`data-nivel\`:

| Contraseña | Texto | \`data-nivel\` |
| --- | --- | --- |
| vacía | \`Escribe una contraseña\` | \`vacia\` |
| menos de 8 caracteres | \`Débil\` | \`debil\` |
| 8 o más, con al menos una mayúscula **y** un dígito | \`Fuerte\` | \`fuerte\` |
| 8 o más en cualquier otro caso | \`Media\` | \`media\` |

Usa \`/[A-Z]/\` y \`/[0-9]/\` para detectar mayúsculas y dígitos.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Contraseña</title>
  <style>
    body { font-family: sans-serif; }
    [data-nivel="debil"] { color: #b91c1c; }
    [data-nivel="media"] { color: #ca8a04; }
    [data-nivel="fuerte"] { color: #15803d; }
  </style>
</head>
<body>
  <label for="clave">Contraseña</label>
  <input id="clave" type="password">
  <p id="fuerza" data-nivel="vacia" aria-live="polite">Escribe una contraseña</p>
  <script>
    const clave = document.querySelector("#clave");
    const fuerza = document.querySelector("#fuerza");

    // TODO: listener de input
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Contraseña</title>
  <style>
    body { font-family: sans-serif; }
    [data-nivel="debil"] { color: #b91c1c; }
    [data-nivel="media"] { color: #ca8a04; }
    [data-nivel="fuerte"] { color: #15803d; }
  </style>
</head>
<body>
  <label for="clave">Contraseña</label>
  <input id="clave" type="password">
  <p id="fuerza" data-nivel="vacia" aria-live="polite">Escribe una contraseña</p>
  <script>
    const clave = document.querySelector("#clave");
    const fuerza = document.querySelector("#fuerza");

    function mostrar(texto, nivel) {
      fuerza.textContent = texto;
      fuerza.dataset.nivel = nivel;
    }

    clave.addEventListener("input", () => {
      const v = clave.value;
      if (v === "") {
        mostrar("Escribe una contraseña", "vacia");
      } else if (v.length < 8) {
        mostrar("Débil", "debil");
      } else if (/[A-Z]/.test(v) && /[0-9]/.test(v)) {
        mostrar("Fuerte", "fuerte");
      } else {
        mostrar("Media", "media");
      }
    });
  </script>
</body>
</html>`,
    hints: [
      "¿En qué orden revisas las reglas para que una contraseña corta nunca salga como Fuerte?",
      "Primero vacía, luego longitud menor a 8, luego mayúscula y dígito, y al final Media.",
      "`fuerza.dataset.nivel = \"debil\"` escribe el atributo `data-nivel`.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: `escribir("#clave", "abc");
print(texto("#fuerza"));
print(attr("#fuerza", "data-nivel"));
escribir("#clave", "Ceti2026");
print(texto("#fuerza"));
print(attr("#fuerza", "data-nivel"));`,
        expectedStdout: "Débil\ndebil\nFuerte\nfuerte\n",
        visible: true,
        description: "Débil y fuerte",
      },
      {
        stdin: `escribir("#clave", "contraseñalarga");
print(texto("#fuerza"));
print(attr("#fuerza", "data-nivel"));
escribir("#clave", "CONTRASENA1");
print(texto("#fuerza"));`,
        expectedStdout: "Media\nmedia\nFuerte\n",
        description: "Larga sin números; mayúsculas con dígito",
      },
      {
        stdin: `escribir("#clave", "Abc1234");
print(texto("#fuerza"));
escribir("#clave", "");
print(texto("#fuerza"));
print(attr("#fuerza", "data-nivel"));`,
        expectedStdout: "Débil\nEscribe una contraseña\nvacia\n",
        description: "Siete caracteres y campo vacío",
      },
    ],
  },
  {
    slug: "web2-form-propina",
    title: "Calculadora de propina",
    description: "Lee un número y un select al enviar, valida y muestra importes con dos decimales.",
    prompt: `## Calculadora de propina

El formulario \`#cuenta\` tiene \`#consumo\` (texto) y \`#porcentaje\` (un \`<select>\` con \`10\`, \`15\` y \`20\`). Abajo está \`<p id="resultado">\`.

Al enviar (\`submit\`, sin recargar):

- Si el consumo está vacío, no es número o es menor o igual a 0: \`#resultado\` = \`Escribe un consumo válido\`.
- Si es válido: calcula la propina (\`consumo * porcentaje / 100\`) y el total, y escribe:

\`\`\`
Propina: $37.50 | Total: $287.50
\`\`\`

(ambos con dos decimales). Ese ejemplo es con consumo \`250\` y 15 %.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Propina</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <form id="cuenta">
    <label for="consumo">Consumo</label>
    <input id="consumo">
    <label for="porcentaje">Propina</label>
    <select id="porcentaje">
      <option value="10">10 %</option>
      <option value="15">15 %</option>
      <option value="20">20 %</option>
    </select>
    <button>Calcular</button>
  </form>
  <p id="resultado"></p>
  <script>
    // TODO: submit
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Propina</title>
  <style>
    body { font-family: sans-serif; }
  </style>
</head>
<body>
  <form id="cuenta">
    <label for="consumo">Consumo</label>
    <input id="consumo">
    <label for="porcentaje">Propina</label>
    <select id="porcentaje">
      <option value="10">10 %</option>
      <option value="15">15 %</option>
      <option value="20">20 %</option>
    </select>
    <button>Calcular</button>
  </form>
  <p id="resultado"></p>
  <script>
    document.querySelector("#cuenta").addEventListener("submit", (e) => {
      e.preventDefault();
      const texto = document.querySelector("#consumo").value.trim();
      const consumo = Number(texto);
      const resultado = document.querySelector("#resultado");
      if (texto === "" || Number.isNaN(consumo) || consumo <= 0) {
        resultado.textContent = "Escribe un consumo válido";
        return;
      }
      const porcentaje = Number(document.querySelector("#porcentaje").value);
      const propina = consumo * porcentaje / 100;
      const total = consumo + propina;
      resultado.textContent =
        "Propina: $" + propina.toFixed(2) + " | Total: $" + total.toFixed(2);
    });
  </script>
</body>
</html>`,
    hints: [
      "¿Qué tipo de dato regresa el `value` del select?",
      "Convierte consumo y porcentaje con `Number` antes de multiplicar.",
      "Valida primero: texto vacío, `Number.isNaN` o `<= 0`.",
    ],
    difficulty: "easy",
    xpReward: 24,
    testCases: [
      {
        stdin: `escribir("#consumo", "250");
elegir("#porcentaje", "15");
enviar("#cuenta");
print(texto("#resultado"));
print(navegaciones().length);`,
        expectedStdout: "Propina: $37.50 | Total: $287.50\n0\n",
        visible: true,
        description: "15 % de 250",
      },
      {
        stdin: `escribir("#consumo", "180");
elegir("#porcentaje", "20");
enviar("#cuenta");
print(texto("#resultado"));
escribir("#consumo", "0");
enviar("#cuenta");
print(texto("#resultado"));`,
        expectedStdout: "Propina: $36.00 | Total: $216.00\nEscribe un consumo válido\n",
        description: "20 % y consumo en cero",
      },
      {
        stdin: `escribir("#consumo", "120");
enviar("#cuenta");
print(texto("#resultado"));
escribir("#consumo", "  ");
enviar("#cuenta");
print(texto("#resultado"));
escribir("#consumo", "cien");
enviar("#cuenta");
print(texto("#resultado"));`,
        expectedStdout:
          "Propina: $12.00 | Total: $132.00\nEscribe un consumo válido\nEscribe un consumo válido\n",
        description: "Porcentaje por defecto, vacío y texto",
      },
    ],
  },
  {
    slug: "web2-form-confirmar-correo",
    title: "Confirmar correo",
    description: "Compara dos campos y muestra errores accesibles en el campo correcto.",
    prompt: `## Confirmar correo

El formulario \`#alta\` tiene \`#correo\` y \`#confirmacion\`, cada uno con su párrafo de error (\`#error-correo\`, \`#error-confirmacion\`), y un párrafo \`#ok\`.

Al enviar (\`submit\`, sin recargar), compara los valores **sin espacios** al inicio y al final:

1. Si \`#correo\` está vacío: \`#error-correo\` = \`Escribe tu correo\`, \`aria-invalid="true"\` en \`#correo\` y foco en \`#correo\`.
2. Si no coinciden: \`#error-confirmacion\` = \`Los correos no coinciden\`, \`aria-invalid="true"\` en \`#confirmacion\` y foco en \`#confirmacion\`.
3. Si todo está bien: \`#ok\` = \`Correo confirmado: <correo>\`.

En cada envío limpia primero los mensajes y \`#ok\`, y pon \`aria-invalid="false"\` en ambos campos; luego aplica la regla que toque (sólo una).`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Confirmar correo</title>
  <style>
    body { font-family: sans-serif; }
    form { display: grid; gap: 6px; max-width: 320px; }
    .error { color: #b91c1c; margin: 0; }
  </style>
</head>
<body>
  <form id="alta" novalidate>
    <label for="correo">Correo</label>
    <input id="correo" aria-describedby="error-correo">
    <p id="error-correo" class="error" role="alert"></p>
    <label for="confirmacion">Confirma tu correo</label>
    <input id="confirmacion" aria-describedby="error-confirmacion">
    <p id="error-confirmacion" class="error" role="alert"></p>
    <button>Continuar</button>
  </form>
  <p id="ok" role="status"></p>
  <script>
    // TODO: submit
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Confirmar correo</title>
  <style>
    body { font-family: sans-serif; }
    form { display: grid; gap: 6px; max-width: 320px; }
    .error { color: #b91c1c; margin: 0; }
  </style>
</head>
<body>
  <form id="alta" novalidate>
    <label for="correo">Correo</label>
    <input id="correo" aria-describedby="error-correo">
    <p id="error-correo" class="error" role="alert"></p>
    <label for="confirmacion">Confirma tu correo</label>
    <input id="confirmacion" aria-describedby="error-confirmacion">
    <p id="error-confirmacion" class="error" role="alert"></p>
    <button>Continuar</button>
  </form>
  <p id="ok" role="status"></p>
  <script>
    document.querySelector("#alta").addEventListener("submit", (e) => {
      e.preventDefault();
      const correo = document.querySelector("#correo");
      const confirmacion = document.querySelector("#confirmacion");
      const errorCorreo = document.querySelector("#error-correo");
      const errorConf = document.querySelector("#error-confirmacion");
      const ok = document.querySelector("#ok");

      errorCorreo.textContent = "";
      errorConf.textContent = "";
      ok.textContent = "";
      correo.setAttribute("aria-invalid", "false");
      confirmacion.setAttribute("aria-invalid", "false");

      const a = correo.value.trim();
      const b = confirmacion.value.trim();
      if (a === "") {
        errorCorreo.textContent = "Escribe tu correo";
        correo.setAttribute("aria-invalid", "true");
        correo.focus();
      } else if (a !== b) {
        errorConf.textContent = "Los correos no coinciden";
        confirmacion.setAttribute("aria-invalid", "true");
        confirmacion.focus();
      } else {
        ok.textContent = "Correo confirmado: " + a;
      }
    });
  </script>
</body>
</html>`,
    hints: [
      "¿Qué tiene que pasar con un error anterior cuando el usuario vuelve a enviar?",
      "Limpia todo al inicio del listener y luego revisa: vacío → no coinciden → éxito.",
      "Compara `correo.value.trim()` con `confirmacion.value.trim()`.",
    ],
    difficulty: "medium",
    xpReward: 26,
    testCases: [
      {
        stdin: `escribir("#correo", "ana@ceti.mx");
escribir("#confirmacion", "ana@ceti.com");
enviar("#alta");
print(texto("#error-confirmacion"));
print(attr("#confirmacion", "aria-invalid"));
print(document.activeElement.id);`,
        expectedStdout: "Los correos no coinciden\ntrue\nconfirmacion\n",
        visible: true,
        description: "No coinciden",
      },
      {
        stdin: `escribir("#correo", "luis@ceti.mx");
escribir("#confirmacion", "x");
enviar("#alta");
escribir("#confirmacion", " luis@ceti.mx ");
enviar("#alta");
print("[" + texto("#error-confirmacion") + "]");
print(attr("#confirmacion", "aria-invalid"));
print(texto("#ok"));`,
        expectedStdout: "[]\nfalse\nCorreo confirmado: luis@ceti.mx\n",
        description: "Corregir y confirmar",
      },
      {
        stdin: `enviar("#alta");
print(texto("#error-correo"));
print(attr("#correo", "aria-invalid"));
print(document.activeElement.id);
print("[" + texto("#ok") + "]");`,
        expectedStdout: "Escribe tu correo\ntrue\ncorreo\n[]\n",
        description: "Correo vacío",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
