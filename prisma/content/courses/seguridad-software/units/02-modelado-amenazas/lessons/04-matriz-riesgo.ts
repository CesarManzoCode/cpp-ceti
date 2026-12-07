import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "matriz-riesgo",
  title: "Matriz probabilidad × impacto",
  description:
    "Calcula el nivel de cada riesgo y ordena las mitigaciones de mayor a menor prioridad.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Riesgo = probabilidad × impacto

Califica cada amenaza del 1 al 5 en **probabilidad** (¿qué tan fácil es que ocurra?) y en **impacto** (¿cuánto daño haría?). Multiplica:

| Riesgo | Nivel |
| --- | --- |
| 1 a 5 | **BAJO** |
| 6 a 14 | **MEDIO** |
| 15 a 25 | **ALTO** |

Ejemplo: inyección SQL en el login, probabilidad 4 e impacto 5 → 20, **ALTO**: se atiende primero.

Priorizar no es "arreglar sólo lo alto"; es decidir **el orden** con un criterio que todo el equipo entiende.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static string Nivel(int riesgo)
    {
        if (riesgo >= 15) return "ALTO";
        if (riesgo >= 6) return "MEDIO";
        return "BAJO";
    }

    static void Main()
    {
        Console.WriteLine("4 x 5 = " + (4 * 5) + " " + Nivel(4 * 5));
        Console.WriteLine("2 x 3 = " + (2 * 3) + " " + Nivel(2 * 3));
        Console.WriteLine("1 x 5 = " + (1 * 5) + " " + Nivel(1 * 5));
    }
}`,
      explanation:
        "Las fronteras se revisan de la más alta a la más baja: si el riesgo no llega a 15 ni a 6, es BAJO.",
      runnable: true,
      expectedOutput: `4 x 5 = 20 ALTO
2 x 3 = 6 MEDIO
1 x 5 = 5 BAJO`,
    },
    {
      type: "quiz",
      question:
        "Riesgo A: probabilidad 5, impacto 2. Riesgo B: probabilidad 2, impacto 5. ¿Qué indica la matriz?",
      options: [
        "A es más grave porque es más probable",
        "B es más grave porque el impacto siempre manda",
        "Ambos valen 10 (MEDIO); para desempatar hace falta otro criterio, como el costo de mitigar",
        "Ninguno importa porque no son ALTO",
      ],
      correctIndex: 2,
      feedbackPerOption: [
        "La matriz pondera igual ambas dimensiones: 5 × 2 = 2 × 5.",
        "En esta matriz no hay una dimensión dominante.",
        "",
        "MEDIO también se atiende; sólo va después de lo ALTO.",
      ],
      explanation: "El producto es el mismo. La matriz ordena, pero no resuelve todos los empates.",
    },
    {
      type: "fill_blank",
      prompt: "Completa las fronteras de los niveles según la tabla.",
      template: `static string Nivel(int riesgo)
{
    if (riesgo >= {{0}}) return "ALTO";
    if (riesgo >= {{1}}) return "MEDIO";
    return "BAJO";
}`,
      blanks: [{ answer: "15" }, { answer: "6" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Lista priorizada de riesgos

Lee \`n\` y después \`n\` líneas \`nombre probabilidad impacto\`.

Calcula \`riesgo = probabilidad * impacto\` y su nivel (BAJO 1–5, MEDIO 6–14, ALTO 15–25).

**Salida:** una línea \`nombre riesgo NIVEL\` por amenaza, **ordenadas de mayor a menor riesgo**. Si dos tienen el mismo riesgo, conservan el orden en que se leyeron.`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Riesgo
{
    public string Nombre;
    public int Valor;
}

class Program
{
    static string Nivel(int riesgo)
    {
        // TODO
        return "BAJO";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Riesgo> riesgos = new List<Riesgo>();
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO: crea el Riesgo y agrégalo
        }
        // TODO: ordena de mayor a menor (estable) e imprime
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Riesgo
{
    public string Nombre;
    public int Valor;
}

class Program
{
    static string Nivel(int riesgo)
    {
        if (riesgo >= 15) return "ALTO";
        if (riesgo >= 6) return "MEDIO";
        return "BAJO";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Riesgo> riesgos = new List<Riesgo>();
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            Riesgo r = new Riesgo();
            r.Nombre = p[0];
            r.Valor = int.Parse(p[1]) * int.Parse(p[2]);
            riesgos.Add(r);
        }

        foreach (Riesgo r in riesgos.OrderByDescending(x => x.Valor))
        {
            Console.WriteLine(r.Nombre + " " + r.Valor + " " + Nivel(r.Valor));
        }
    }
}`,
        hints: [
          "¿Qué método de LINQ ordena de mayor a menor por una propiedad?",
          "`OrderByDescending` es **estable**: respeta el orden original en los empates. `List.Sort` no lo garantiza.",
          "Calcula el nivel al imprimir, a partir de `r.Valor`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "3\ninyeccion 4 5\nfuga_logs 2 3\nddos 3 3\n",
            expectedStdout: "inyeccion 20 ALTO\nddos 9 MEDIO\nfuga_logs 6 MEDIO\n",
            visible: true,
            description: "Orden por riesgo",
          },
          {
            stdin: "4\na 1 1\nb 5 3\nc 3 5\nd 2 2\n",
            expectedStdout: "b 15 ALTO\nc 15 ALTO\nd 4 BAJO\na 1 BAJO\n",
            visible: false,
            description: "Empate en 15 conserva el orden de entrada",
          },
          {
            stdin: "2\nx 5 1\ny 1 5\n",
            expectedStdout: "x 5 BAJO\ny 5 BAJO\n",
            visible: false,
            description: "Frontera BAJO con empate",
          },
        ],
      },
    },
  ],
});
