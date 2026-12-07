import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "web2-dom-tabla-calificaciones",
    title: "Tabla de calificaciones",
    description: "Pinta filas de una tabla desde un arreglo y calcula el promedio.",
    prompt: `## Tabla de calificaciones

La página tiene \`<table id="tabla">\` con un \`<tbody>\` vacío y un párrafo \`#promedio\`. Declara \`function pintarTabla(alumnos)\` (cada alumno es \`{ nombre, calif }\`):

1. Vacía el \`<tbody>\` y agrega un \`<tr>\` por alumno con dos \`<td>\`: nombre y calificación.
2. Si \`calif < 70\`, el \`<tr>\` lleva la clase \`reprobado\`.
3. En \`#promedio\` escribe \`"Promedio: X"\` con **un** decimal (\`toFixed(1)\`), o \`"Promedio: sin datos"\` si no hay alumnos.

Con Ana 90, Beto 60 y Caro 81 debe quedar \`Promedio: 77.0\` y una fila \`reprobado\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Calificaciones</title>
  <style>
    body { font-family: sans-serif; }
    td { padding: 4px 12px; }
    .reprobado { color: #b91c1c; }
  </style>
</head>
<body>
  <table id="tabla">
    <thead>
      <tr><th>Alumno</th><th>Calificación</th></tr>
    </thead>
    <tbody></tbody>
  </table>
  <p id="promedio"></p>
  <script>
    function pintarTabla(alumnos) {
      // TODO
    }

    pintarTabla([
      { nombre: "Ana", calif: 90 },
      { nombre: "Beto", calif: 60 },
      { nombre: "Caro", calif: 81 }
    ]);
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Calificaciones</title>
  <style>
    body { font-family: sans-serif; }
    td { padding: 4px 12px; }
    .reprobado { color: #b91c1c; }
  </style>
</head>
<body>
  <table id="tabla">
    <thead>
      <tr><th>Alumno</th><th>Calificación</th></tr>
    </thead>
    <tbody></tbody>
  </table>
  <p id="promedio"></p>
  <script>
    function pintarTabla(alumnos) {
      const tbody = document.querySelector("#tabla tbody");
      tbody.innerHTML = "";
      alumnos.forEach((a) => {
        const tr = document.createElement("tr");
        const tdNombre = document.createElement("td");
        tdNombre.textContent = a.nombre;
        const tdCalif = document.createElement("td");
        tdCalif.textContent = a.calif;
        tr.appendChild(tdNombre);
        tr.appendChild(tdCalif);
        if (a.calif < 70) {
          tr.classList.add("reprobado");
        }
        tbody.appendChild(tr);
      });
      const promedio = document.querySelector("#promedio");
      if (alumnos.length === 0) {
        promedio.textContent = "Promedio: sin datos";
        return;
      }
      const suma = alumnos.reduce((s, a) => s + a.calif, 0);
      promedio.textContent = "Promedio: " + (suma / alumnos.length).toFixed(1);
    }

    pintarTabla([
      { nombre: "Ana", calif: 90 },
      { nombre: "Beto", calif: 60 },
      { nombre: "Caro", calif: 81 }
    ]);
  </script>
</body>
</html>`,
    hints: [
      "¿Cuántos elementos creas por alumno? Un `tr` y dos `td`.",
      "Selecciona el cuerpo con `#tabla tbody` y vacíalo al inicio.",
      "El promedio es `suma / alumnos.length`, pero sólo si hay alumnos.",
    ],
    difficulty: "medium",
    xpReward: 26,
    testCases: [
      {
        stdin: `pintarTabla([
  { nombre: "Ana", calif: 90 },
  { nombre: "Beto", calif: 60 },
  { nombre: "Caro", calif: 81 }
]);
print(cuenta("#tabla tbody tr"));
print(textos("#tabla tbody td").join(","));
print(cuenta("#tabla tr.reprobado"));
print(texto("#promedio"));`,
        expectedStdout: "3\nAna,90,Beto,60,Caro,81\n1\nPromedio: 77.0\n",
        visible: true,
        description: "Tres alumnos",
      },
      {
        stdin: `pintarTabla([
  { nombre: "Ana", calif: 90 },
  { nombre: "Beto", calif: 60 }
]);
pintarTabla([{ nombre: "Dani", calif: 69 }]);
print(cuenta("#tabla tbody tr"));
print(textos("#tabla tbody td").join(","));
print(cuenta("#tabla tr.reprobado"));
print(texto("#promedio"));`,
        expectedStdout: "1\nDani,69\n1\nPromedio: 69.0\n",
        description: "Repintar con un solo alumno",
      },
      {
        stdin: `pintarTabla([
  { nombre: "Eli", calif: 100 },
  { nombre: "Fer", calif: 95 }
]);
print(cuenta("#tabla tbody tr"));
print(cuenta("#tabla tr.reprobado"));
print(texto("#promedio"));
pintarTabla([]);
print(cuenta("#tabla tbody tr"));
print(texto("#promedio"));`,
        expectedStdout: "2\n0\nPromedio: 97.5\n0\nPromedio: sin datos\n",
        description: "Sin reprobados y tabla vacía",
      },
    ],
  },
  {
    slug: "web2-dom-resaltar",
    title: "Resaltar coincidencias",
    description: "Recorre una lista del DOM y agrega o quita una clase según su texto.",
    prompt: `## Resaltar materias

La página tiene \`<ul id="lista">\` con materias y un párrafo \`#coincidencias\`. Declara \`function resaltar(palabra)\`:

1. Recorre **todos** los \`<li>\` de \`#lista\` (léelos del DOM cada vez: la comprobación puede reemplazar la lista).
2. Si el texto del \`<li>\` contiene \`palabra\` **sin importar mayúsculas**, le agrega la clase \`resaltado\`; si no, se la quita.
3. Escribe en \`#coincidencias\`: \`"N coincidencias"\` y **regresa** N.
4. Si \`palabra\` está vacía (o sólo espacios), no resalta nada: 0 coincidencias.

Ejemplo con la lista del editor: \`resaltar("programación")\` regresa \`2\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Resaltar</title>
  <style>
    body { font-family: sans-serif; }
    .resaltado { background-color: #fef08a; }
  </style>
</head>
<body>
  <ul id="lista">
    <li>Programación Web II</li>
    <li>Programación Avanzada</li>
    <li>Bases de datos</li>
    <li>Inglés técnico</li>
  </ul>
  <p id="coincidencias"></p>
  <script>
    function resaltar(palabra) {
      // TODO
      return 0;
    }
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Resaltar</title>
  <style>
    body { font-family: sans-serif; }
    .resaltado { background-color: #fef08a; }
  </style>
</head>
<body>
  <ul id="lista">
    <li>Programación Web II</li>
    <li>Programación Avanzada</li>
    <li>Bases de datos</li>
    <li>Inglés técnico</li>
  </ul>
  <p id="coincidencias"></p>
  <script>
    function resaltar(palabra) {
      const buscada = palabra.trim().toLowerCase();
      let n = 0;
      document.querySelectorAll("#lista li").forEach((li) => {
        const coincide = buscada !== "" && li.textContent.toLowerCase().includes(buscada);
        if (coincide) {
          li.classList.add("resaltado");
          n = n + 1;
        } else {
          li.classList.remove("resaltado");
        }
      });
      document.querySelector("#coincidencias").textContent = n + " coincidencias";
      return n;
    }
  </script>
</body>
</html>`,
    hints: [
      "¿Cómo comparas sin que importen las mayúsculas? Convierte ambos textos a minúsculas.",
      "Cuidado: `\"cualquier texto\".includes(\"\")` es `true`; trata la palabra vacía aparte.",
      "Usa `classList.add` cuando coincide y `classList.remove` cuando no.",
    ],
    difficulty: "medium",
    xpReward: 26,
    testCases: [
      {
        stdin: `print(resaltar("programación"));
print(textos("#lista li.resaltado").join(" | "));
print(texto("#coincidencias"));`,
        expectedStdout:
          "2\nProgramación Web II | Programación Avanzada\n2 coincidencias\n",
        visible: true,
        description: "Dos coincidencias",
      },
      {
        stdin: `$("#lista").innerHTML = "<li>Redes</li><li>Sistemas digitales</li><li>REDES II</li>";
print(resaltar("redes"));
print(textos("#lista li.resaltado").join(" | "));
print(resaltar("sis"));
print(cuenta(".resaltado"));`,
        expectedStdout: "2\nRedes | REDES II\n1\n1\n",
        description: "Otra lista y un segundo resaltado que limpia el anterior",
      },
      {
        stdin: `print(resaltar("  "));
print(cuenta(".resaltado"));
print(resaltar("zzz"));
print(texto("#coincidencias"));`,
        expectedStdout: "0\n0\n0\n0 coincidencias\n",
        description: "Palabra vacía y sin coincidencias",
      },
    ],
  },
  {
    slug: "web2-dom-ficha",
    title: "Ficha de alumno",
    description: "Llena texto, atributos y data-* de una ficha a partir de un objeto.",
    prompt: `## Ficha de alumno

La página tiene \`<article id="ficha">\` con \`<img id="foto">\`, \`<h2 id="nombre">\` y \`<p id="grupo">\`. Declara \`function llenarFicha(alumno)\` (\`{ nombre, matricula, grupo, foto }\`):

- \`#nombre\` → el nombre.
- \`#grupo\` → \`"Grupo: <grupo>"\`, o \`"Grupo: sin asignar"\` si el objeto no trae \`grupo\`.
- \`#foto\` → atributo \`src\` = \`foto\` y \`alt\` = \`"Foto de <nombre>"\`.
- \`#ficha\` → atributo \`data-matricula\` = la matrícula.

La comprobación imprime el texto de \`#nombre\` y \`#grupo\`, y los atributos \`src\`, \`alt\` y \`data-matricula\`.`,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Ficha</title>
  <style>
    body { font-family: sans-serif; }
    #ficha { border: 1px solid #d1d5db; padding: 12px; max-width: 280px; }
  </style>
</head>
<body>
  <article id="ficha">
    <img id="foto" src="" alt="">
    <h2 id="nombre"></h2>
    <p id="grupo"></p>
  </article>
  <script>
    function llenarFicha(alumno) {
      // TODO
    }

    llenarFicha({ nombre: "Ana López", matricula: "22300145", grupo: "5A", foto: "ana.jpg" });
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Ficha</title>
  <style>
    body { font-family: sans-serif; }
    #ficha { border: 1px solid #d1d5db; padding: 12px; max-width: 280px; }
  </style>
</head>
<body>
  <article id="ficha">
    <img id="foto" src="" alt="">
    <h2 id="nombre"></h2>
    <p id="grupo"></p>
  </article>
  <script>
    function llenarFicha(alumno) {
      document.querySelector("#nombre").textContent = alumno.nombre;
      const grupo = alumno.grupo ? alumno.grupo : "sin asignar";
      document.querySelector("#grupo").textContent = "Grupo: " + grupo;
      const foto = document.querySelector("#foto");
      foto.setAttribute("src", alumno.foto);
      foto.setAttribute("alt", "Foto de " + alumno.nombre);
      document.querySelector("#ficha").dataset.matricula = alumno.matricula;
    }

    llenarFicha({ nombre: "Ana López", matricula: "22300145", grupo: "5A", foto: "ana.jpg" });
  </script>
</body>
</html>`,
    hints: [
      "¿Qué vale `alumno.grupo` cuando el objeto no trae esa propiedad?",
      "Para `data-matricula` puedes usar `setAttribute(\"data-matricula\", ...)` o `dataset.matricula = ...`.",
      "El `alt` describe la imagen: `\"Foto de \" + alumno.nombre`.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: `llenarFicha({ nombre: "Ana López", matricula: "22300145", grupo: "5A", foto: "ana.jpg" });
print(texto("#nombre"));
print(texto("#grupo"));
print(attr("#foto", "src"));
print(attr("#foto", "alt"));
print(attr("#ficha", "data-matricula"));`,
        expectedStdout: "Ana López\nGrupo: 5A\nana.jpg\nFoto de Ana López\n22300145\n",
        visible: true,
        description: "Ficha completa",
      },
      {
        stdin: `llenarFicha({ nombre: "Luis Pérez", matricula: "22300990", grupo: "3B", foto: "luis.png" });
print(texto("#nombre"));
print(texto("#grupo"));
print(attr("#foto", "src"));
print(attr("#foto", "alt"));
print(attr("#ficha", "data-matricula"));`,
        expectedStdout: "Luis Pérez\nGrupo: 3B\nluis.png\nFoto de Luis Pérez\n22300990\n",
        description: "Otro alumno",
      },
      {
        stdin: `llenarFicha({ nombre: "Sofía Ruiz", matricula: "21100007", foto: "sofia.jpg" });
print(texto("#grupo"));
print(attr("#foto", "alt"));
print(attr("#ficha", "data-matricula"));`,
        expectedStdout: "Grupo: sin asignar\nFoto de Sofía Ruiz\n21100007\n",
        description: "Sin grupo",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
