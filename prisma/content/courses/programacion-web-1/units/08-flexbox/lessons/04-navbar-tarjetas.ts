import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "navbar-tarjetas",
  title: "Barra de navegación y tarjetas con flexbox",
  description:
    "Combina contenedores flex anidados para armar una barra de navegación y una tarjeta con pie alineado.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Flex dentro de flex

Una barra de navegación real son **dos** contenedores flex:

\`\`\`css
nav {                         /* logo ↔ lista */
  display: flex;
  justify-content: space-between;
  align-items: center;
}
nav ul {                      /* los enlaces en fila */
  display: flex;
  gap: 24px;
  list-style: none;
  padding-left: 0;
}
\`\`\`

\`list-style: none\` quita las viñetas y \`padding-left: 0\` el sangrado que trae la lista.

Tarjeta con el botón siempre abajo:

\`\`\`css
.tarjeta { display: flex; flex-direction: column; }
.tarjeta p { flex: 1; }       /* el texto crece y empuja el botón al fondo */
\`\`\``,
    },
    {
      type: "code_example",
      code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Navbar</title>
  <style>
    nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: #0f172a;
      padding: 8px 16px;
    }
    nav ul { display: flex; gap: 24px; list-style: none; padding-left: 0; margin: 0; }
    nav a { color: #ffffff; text-decoration: none; }
    .logo { color: #f97316; font-weight: 700; }
    .tarjetas { display: flex; gap: 16px; padding: 16px; }
    .tarjeta { display: flex; flex-direction: column; flex: 1; border: 1px solid #94a3b8; padding: 12px; }
    .tarjeta p { flex: 1; }
  </style>
</head>
<body>
  <nav aria-label="Principal">
    <span class="logo">Tienda CETI</span>
    <ul>
      <li><a href="#batas">Batas</a></li>
      <li><a href="#libros">Libros</a></li>
      <li><a href="#kits">Kits</a></li>
    </ul>
  </nav>
  <div class="tarjetas">
    <article class="tarjeta"><h2>Bata</h2><p>Talla única.</p><button type="button">Agregar</button></article>
    <article class="tarjeta"><h2>Kit de electrónica</h2><p>Protoboard, resistencias, LEDs, cables y un multímetro básico.</p><button type="button">Agregar</button></article>
  </div>
</body>
</html>`,
      explanation:
        "Aunque las descripciones tengan distinto largo, los botones quedan a la misma altura porque el `p` crece con `flex: 1`.",
      runnable: true,
    },
    {
      type: "quiz",
      question: "¿Por qué `gap` es mejor que poner `margin-right` a cada enlace del menú?",
      options: [
        "Porque `margin` no funciona en flexbox",
        "Porque `gap` sólo pone espacio entre elementos, sin dejar margen sobrante después del último",
        "Porque `gap` cambia el color",
        "No hay diferencia",
      ],
      correctIndex: 1,
      explanation: "Con márgenes, el último elemento arrastra un espacio extra que luego hay que quitar.",
    },
    {
      type: "code_completion",
      prompt: "Ordena la regla de la barra de navegación (selector, declaraciones y cierre).",
      lines: [
        "nav {",
        "  display: flex;",
        "  justify-content: space-between;",
        "  align-items: center;",
        "}",
      ],
    },
    {
      type: "fill_blank",
      prompt: "Pon los enlaces de la lista en fila, separados 24px y sin viñetas.",
      template: `nav ul {
  display: {{0}};
  {{1}}: 24px;
  list-style: {{2}};
}`,
      blanks: [{ answer: "flex" }, { answer: "gap" }, { answer: "none" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Barra de navegación del club

Escribe el CSS:

| Selector | Propiedades |
| --- | --- |
| \`nav\` | \`display: flex\`, \`justify-content: space-between\`, \`align-items: center\`, \`background-color: #0f172a\` |
| \`nav ul\` | \`display: flex\`, \`gap: 24px\`, \`list-style: none\` |
| \`nav a\` | \`color: #ffffff\` |
| \`.tarjeta\` | \`display: flex\`, \`flex-direction: column\` |`,
        starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Club de fotografía</title>
  <style>
    nav { padding: 8px 16px; }
    .logo { color: #f97316; }
    .tarjeta { border: 1px solid #94a3b8; padding: 12px; width: 240px; }
    /* TODO */
  </style>
</head>
<body>
  <nav aria-label="Principal">
    <span class="logo">📷 Club de fotografía</span>
    <ul>
      <li><a href="#galeria">Galería</a></li>
      <li><a href="#salidas">Salidas</a></li>
      <li><a href="#unete">Únete</a></li>
    </ul>
  </nav>
  <article class="tarjeta">
    <h2>Salida al Bosque de la Primavera</h2>
    <p>Sábado 7:00, punto de reunión en la entrada principal.</p>
    <button type="button">Me apunto</button>
  </article>
</body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Club de fotografía</title>
  <style>
    nav { padding: 8px 16px; }
    .logo { color: #f97316; }
    .tarjeta { border: 1px solid #94a3b8; padding: 12px; width: 240px; }
    nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: #0f172a;
    }
    nav ul {
      display: flex;
      gap: 24px;
      list-style: none;
    }
    nav a {
      color: #ffffff;
    }
    .tarjeta {
      display: flex;
      flex-direction: column;
    }
  </style>
</head>
<body>
  <nav aria-label="Principal">
    <span class="logo">📷 Club de fotografía</span>
    <ul>
      <li><a href="#galeria">Galería</a></li>
      <li><a href="#salidas">Salidas</a></li>
      <li><a href="#unete">Únete</a></li>
    </ul>
  </nav>
  <article class="tarjeta">
    <h2>Salida al Bosque de la Primavera</h2>
    <p>Sábado 7:00, punto de reunión en la entrada principal.</p>
    <button type="button">Me apunto</button>
  </article>
</body>
</html>`,
        hints: [
          "¿Cuántos contenedores flex necesitas en la barra: uno o dos?",
          "`nav` acomoda logo y lista; `nav ul` acomoda los enlaces.",
          "La tarjeta apila sus hijos con `flex-direction: column`.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: `print(css("nav ul", "display"), css("nav ul", "gap"));`,
            expectedStdout: "flex 24px\n",
            visible: true,
            description: "Los enlaces van en fila con separación",
          },
          {
            stdin: `print(css("nav", "display"), css("nav", "justify-content"), css("nav", "align-items"));
print(color("nav", "background-color"));`,
            expectedStdout: "flex space-between center\nrgb(15, 23, 42)\n",
            visible: false,
            description: "Logo y menú en orillas opuestas sobre fondo oscuro",
          },
          {
            stdin: `print(color("nav a"));
print(css(".tarjeta", "display"), css(".tarjeta", "flex-direction"));`,
            expectedStdout: "rgb(255, 255, 255)\nflex column\n",
            visible: false,
            description: "Enlaces blancos y tarjeta en columna",
          },
        ],
      },
    },
  ],
});
