import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "xss-codificacion",
  title: "XSS y codificación HTML de salida",
  description:
    "Codifica cada texto del usuario justo antes de insertarlo en HTML para que se muestre y no se ejecute.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# El navegador también interpreta

En el foro del grupo alguien comenta \`<script>robarSesion()</script>\`. Si la página inserta el comentario tal cual, **el navegador de cada compañero lo ejecuta**: eso es XSS (*cross-site scripting*).

La defensa principal es **codificar la salida** según el contexto. Para contenido HTML:

| Carácter | Se escribe |
| --- | --- |
| \`&\` | \`&amp;\` |
| \`<\` | \`&lt;\` |
| \`>\` | \`&gt;\` |
| \`"\` | \`&quot;\` |
| \`'\` | \`&#39;\` |

Así el navegador **muestra** \`<script>\` como texto en lugar de ejecutarlo. Se codifica al **mostrar**, no al guardar: el dato original se conserva intacto.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Text;

class Program
{
    static string Codificar(string texto)
    {
        StringBuilder sb = new StringBuilder();
        foreach (char c in texto)
        {
            switch (c)
            {
                case '&': sb.Append("&amp;"); break;
                case '<': sb.Append("&lt;"); break;
                case '>': sb.Append("&gt;"); break;
                case '"': sb.Append("&quot;"); break;
                case '\\'': sb.Append("&#39;"); break;
                default: sb.Append(c); break;
            }
        }
        return sb.ToString();
    }

    static void Main()
    {
        Console.WriteLine(Codificar("<b>Hola</b> & 'adios'"));
    }
}`,
      explanation:
        "Se recorre el texto carácter por carácter y sólo se reemplazan los cinco especiales. Hacerlo así evita el error clásico de codificar dos veces el `&`.",
      runnable: true,
      expectedOutput: `&lt;b&gt;Hola&lt;/b&gt; &amp; &#39;adios&#39;`,
    },
    {
      type: "quiz",
      question:
        "Si codificas con `Replace` encadenados, ¿por qué el `&` debe reemplazarse primero?",
      options: [
        "Porque es el carácter más común",
        "Porque si va después, convertiría el `&` de `&lt;` en `&amp;lt;` y la salida se vería mal",
        "Porque el navegador lo exige",
        "No importa el orden",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "La frecuencia no tiene que ver.",
        "",
        "El navegador sólo recibe el resultado; el orden es asunto de tu código.",
        "Sí importa: cada `Replace` trabaja sobre el resultado del anterior.",
      ],
      explanation: "Codificar carácter por carácter, como en el ejemplo, elimina este problema por completo.",
    },
    {
      type: "fill_blank",
      prompt: "Completa las entidades HTML de `<` y de `&`.",
      template: `case '<': sb.Append("{{0}}"); break;
case '&': sb.Append("{{1}}"); break;`,
      blanks: [{ answer: "&lt;" }, { answer: "&amp;" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Comentarios seguros

Lee \`n\` y después \`n\` comentarios. Imprime cada uno dentro de un párrafo HTML **codificado**:

\`<p>\` + comentario codificado + \`</p>\`

Codifica los cinco caracteres de la tabla: \`&\` → \`&amp;\`, \`<\` → \`&lt;\`, \`>\` → \`&gt;\`, \`"\` → \`&quot;\`, \`'\` → \`&#39;\`. Los demás caracteres se copian igual.`,
        starterCode: `using System;
using System.Text;

class Program
{
    static string Codificar(string texto)
    {
        StringBuilder sb = new StringBuilder();
        foreach (char c in texto)
        {
            // TODO: reemplaza los cinco caracteres especiales
            sb.Append(c);
        }
        return sb.ToString();
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string comentario = Console.ReadLine();
            Console.WriteLine("<p>" + Codificar(comentario) + "</p>");
        }
    }
}`,
        solutionCode: `using System;
using System.Text;

class Program
{
    static string Codificar(string texto)
    {
        StringBuilder sb = new StringBuilder();
        foreach (char c in texto)
        {
            switch (c)
            {
                case '&': sb.Append("&amp;"); break;
                case '<': sb.Append("&lt;"); break;
                case '>': sb.Append("&gt;"); break;
                case '"': sb.Append("&quot;"); break;
                case '\\'': sb.Append("&#39;"); break;
                default: sb.Append(c); break;
            }
        }
        return sb.ToString();
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string comentario = Console.ReadLine();
            Console.WriteLine("<p>" + Codificar(comentario) + "</p>");
        }
    }
}`,
        hints: [
          "¿Qué estructura elige una acción distinta para cada carácter especial?",
          "Un `switch (c)` con un `case` por carácter y `default: sb.Append(c);`.",
          "La comilla simple como `char` se escribe con barra invertida: `'\\''`.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: "2\nHola <b>profe</b>\nTom & Jerry\n",
            expectedStdout: "<p>Hola &lt;b&gt;profe&lt;/b&gt;</p>\n<p>Tom &amp; Jerry</p>\n",
            visible: true,
            description: "Etiqueta y ampersand",
          },
          {
            stdin: "1\n<script>alert('x')</script>\n",
            expectedStdout: "<p>&lt;script&gt;alert(&#39;x&#39;)&lt;/script&gt;</p>\n",
            visible: false,
            description: "Script con comillas simples",
          },
          {
            stdin: "2\n\"citado\"\n&lt;\n",
            expectedStdout: "<p>&quot;citado&quot;</p>\n<p>&amp;lt;</p>\n",
            visible: false,
            description: "Comillas dobles y una entidad ya escrita",
          },
        ],
      },
    },
  ],
});
