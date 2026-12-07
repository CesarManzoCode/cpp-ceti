import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "regresion-vulnerabilidades",
  title: "Pruebas de regresión de vulnerabilidades",
  description:
    "Cada vulnerabilidad corregida se queda como caso de prueba para que no vuelva a aparecer.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Que el error no regrese

Corregiste un XSS en los comentarios del portal. Tres meses después alguien "simplifica" la función y el XSS vuelve. Para evitarlo:

1. Al corregir, escribe un **caso de prueba** con la entrada que explotaba el error (\`<script>\`) y la salida segura esperada (\`&lt;script&gt;\`).
2. Agrégalo a la **suite de regresión**, que corre en cada cambio.
3. Si el caso falla, el cambio **no se libera**.

Una suite así documenta cada lección aprendida: cada caso cuenta la historia de un error que ya no puede repetirse sin que alguien se entere.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static string Codificar(string s)
    {
        return s.Replace("&", "&amp;").Replace("<", "&lt;").Replace(">", "&gt;");
    }

    static void Main()
    {
        string[,] casos = {
            { "<script>", "&lt;script&gt;" },
            { "a & b", "a &amp; b" }
        };

        for (int i = 0; i < casos.GetLength(0); i++)
        {
            string obtenido = Codificar(casos[i, 0]);
            string veredicto = obtenido == casos[i, 1] ? "PASA" : "FALLA";
            Console.WriteLine("Caso " + (i + 1) + ": " + veredicto);
        }
    }
}`,
      explanation:
        "Cada fila es `{ entrada, esperado }`. Fíjate en el orden de `Replace`: `&` va primero; si fuera al final, convertiría el `&` de `&lt;` en `&amp;lt;` y el caso 1 fallaría.",
      runnable: true,
      expectedOutput: `Caso 1: PASA
Caso 2: PASA`,
    },
    {
      type: "quiz",
      question: "Corriges una inyección SQL reportada en la búsqueda de alumnos. ¿Qué debe acompañar a la corrección?",
      options: [
        "Un comentario en el código que diga \"ya está arreglado\"",
        "Una prueba con la entrada maliciosa que falle con el código viejo y pase con el nuevo",
        "Borrar la función de búsqueda",
        "Nada: si ya se corrigió, no hace falta",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Un comentario no impide que alguien deshaga el cambio.",
        "",
        "Elimina la función, pero también el servicio que la gente necesitaba.",
        "Sin prueba, nada avisa si el error regresa.",
      ],
      explanation:
        "Una buena prueba de regresión falla antes de la corrección y pasa después: así demuestras que prueba exactamente esa vulnerabilidad.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el codificador: `<` se convierte en `&lt;` y el comparador cuenta en `pasan` los casos correctos.",
      template: `else if (c == '<') sb.Append("{{0}}");
...
if (obtenido == esperado) {{1}}++;`,
      blanks: [{ answer: "&lt;" }, { answer: "pasan" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Suite de regresión del codificador HTML

Implementa \`Codificar\` carácter por carácter:

| Carácter | Se convierte en |
|---|---|
| \`&\` | \`&amp;\` |
| \`<\` | \`&lt;\` |
| \`>\` | \`&gt;\` |
| \`"\` | \`&quot;\` |
| \`'\` | \`&#39;\` |

**Entrada:** \`n\` y después \`n\` pares de líneas: la entrada original y la salida esperada.

**Salida:** por cada caso \`i\` (desde 1): \`Caso <i>: PASA\` si \`Codificar(entrada)\` es igual a lo esperado, o \`Caso <i>: FALLA (obtenido: <lo que regresó>)\`. Al final: \`Resultado: <pasan>/<n>\`.`,
        starterCode: `using System;
using System.Text;

class Program
{
    static string Codificar(string s)
    {
        StringBuilder sb = new StringBuilder();
        foreach (char c in s)
        {
            // TODO: & < > " '
            sb.Append(c);
        }
        return sb.ToString();
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int pasan = 0;
        for (int i = 1; i <= n; i++)
        {
            string entrada = Console.ReadLine();
            string esperado = Console.ReadLine();
            // TODO
        }
        Console.WriteLine("Resultado: " + pasan + "/" + n);
    }
}`,
        solutionCode: `using System;
using System.Text;

class Program
{
    static string Codificar(string s)
    {
        StringBuilder sb = new StringBuilder();
        foreach (char c in s)
        {
            if (c == '&') sb.Append("&amp;");
            else if (c == '<') sb.Append("&lt;");
            else if (c == '>') sb.Append("&gt;");
            else if (c == '"') sb.Append("&quot;");
            else if (c == '\\'') sb.Append("&#39;");
            else sb.Append(c);
        }
        return sb.ToString();
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int pasan = 0;
        for (int i = 1; i <= n; i++)
        {
            string entrada = Console.ReadLine();
            string esperado = Console.ReadLine();
            string obtenido = Codificar(entrada);
            if (obtenido == esperado)
            {
                pasan++;
                Console.WriteLine("Caso " + i + ": PASA");
            }
            else
            {
                Console.WriteLine("Caso " + i + ": FALLA (obtenido: " + obtenido + ")");
            }
        }
        Console.WriteLine("Resultado: " + pasan + "/" + n);
    }
}`,
        hints: [
          "¿Por qué recorrer carácter por carácter evita el problema del orden de `Replace`?",
          "Porque cada carácter original se convierte una sola vez; nunca vuelves a procesar lo que ya escribiste.",
          "La comilla simple en C# se escribe `'\\''`.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: "2\n<b>\n&lt;b&gt;\nTom & Jerry\nTom &amp; Jerry\n",
            expectedStdout: "Caso 1: PASA\nCaso 2: PASA\nResultado: 2/2\n",
            visible: true,
            description: "Etiqueta y ampersand",
          },
          {
            stdin: "2\n<script>\n<script>\n'x'\n&#39;x&#39;\n",
            expectedStdout: "Caso 1: FALLA (obtenido: &lt;script&gt;)\nCaso 2: PASA\nResultado: 1/2\n",
            visible: false,
            description: "Un caso esperado mal escrito y comillas simples",
          },
          {
            stdin: "1\n\"\n&quot;\n",
            expectedStdout: "Caso 1: PASA\nResultado: 1/1\n",
            visible: false,
            description: "Comilla doble",
          },
        ],
      },
    },
  ],
});
