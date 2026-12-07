import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "dod-deuda-tecnica",
  title: "Definition of Done y deuda técnica visible",
  description:
    "Aplica la DoD al cierre del sprint: qué cuenta para la velocidad, qué regresa al backlog y qué falta.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `Al final del sprint, cada historia se mide contra la **Definition of Done**:

- Si cumple **todos** los criterios, es parte del incremento y **suma a la velocidad**.
- Si le falta uno solo, **no está terminada**: no suma y regresa al Product Backlog.

Cuando un equipo se salta criterios para "llegar" (sin pruebas, sin revisión), genera **deuda técnica**: trabajo pendiente que se paga después, con intereses (más errores, cambios más lentos).

La deuda no se esconde: se **hace visible** como elementos del backlog para que el PO la priorice igual que cualquier otra cosa. En MM I viste mantenimiento y refactorización; la deuda técnica es la razón por la que ese trabajo existe.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        List<string> dod = new List<string> { "codigo", "pruebas", "revision" };
        List<string> hechos = new List<string> { "codigo" };

        List<string> faltan = new List<string>();
        foreach (string criterio in dod)
        {
            if (!hechos.Contains(criterio))
            {
                faltan.Add(criterio);
            }
        }

        Console.WriteLine("Falta: " + string.Join(", ", faltan));
    }
}`,
      explanation: "Recorrer la DoD en su orden produce siempre la misma lista de faltantes, sin importar cómo se capturaron los hechos.",
      runnable: true,
      expectedOutput: "Falta: pruebas, revision",
    },
    {
      type: "quiz",
      question: "Una historia de 8 puntos tiene código y pruebas, pero no pasó la revisión. ¿Cuánto suma a la velocidad?",
      options: ["8 puntos", "6 puntos", "0 puntos", "4 puntos"],
      correctIndex: 2,
      feedbackPerOption: [
        "Sólo suma lo que cumple la DoD completa.",
        "No existen puntos parciales en la velocidad.",
        "",
        "No hay \"media historia terminada\".",
      ],
      explanation: "La velocidad sólo cuenta historias terminadas. Los puntos regresan al backlog junto con la historia.",
    },
    {
      type: "fill_blank",
      prompt: "Completa: agrega a `faltan` cada criterio no cumplido y únelos con coma y espacio al imprimir.",
      template: `foreach (string criterio in dod)
{
    if (!hechos.Contains(criterio))
    {
        faltan.{{0}}(criterio);
    }
}
Console.WriteLine("Falta: " + string.{{1}}(", ", faltan));`,
      blanks: [{ answer: "Add" }, { answer: "Join" }],
    },
    {
      type: "matching",
      prompt: "Empareja cada práctica con su efecto sobre la deuda técnica.",
      pairs: [
        { left: "Saltarse las pruebas para llegar a la fecha", right: "Genera deuda que se paga con intereses" },
        { left: "Incluir \"pruebas\" en la DoD", right: "Evita que la deuda crezca sin que nadie lo note" },
        { left: "Registrar la deuda en el Product Backlog", right: "La hace visible para que el PO la priorice" },
        { left: "Contar como terminada una historia sin revisar", right: "Infla la velocidad y engaña al pronóstico" },
      ],
      explanation: "La deuda técnica no es mala por existir; es peligrosa cuando es invisible.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Cierre del sprint con la DoD

**Entrada:**
1. Una línea con los criterios de la DoD separados por coma.
2. Una línea con \`n\`.
3. \`n\` líneas \`id|puntos|hecho1,hecho2,...\` (los hechos pueden estar vacíos).

**Salida:**
1. Por historia: \`id: TERMINADA\` o \`id: NO TERMINADA (falta: c1, c2)\`, con los criterios faltantes **en el orden de la DoD** separados por coma y espacio.
2. \`Velocidad del sprint: X puntos\` (suma de las terminadas).
3. \`Puntos que regresan al backlog: Y\` (suma de las no terminadas).`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        List<string> dod = new List<string>(Console.ReadLine().Split(','));
        int n = int.Parse(Console.ReadLine());
        int velocidad = 0;
        int regresan = 0;

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            string id = p[0];
            int puntos = int.Parse(p[1]);
            List<string> hechos = new List<string>(p[2].Split(','));
            // TODO: calcula los faltantes y clasifica la historia
        }

        // TODO: imprime velocidad y puntos que regresan
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        List<string> dod = new List<string>(Console.ReadLine().Split(','));
        int n = int.Parse(Console.ReadLine());
        int velocidad = 0;
        int regresan = 0;

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            string id = p[0];
            int puntos = int.Parse(p[1]);
            List<string> hechos = new List<string>(p[2].Split(','));

            List<string> faltan = new List<string>();
            foreach (string criterio in dod)
            {
                if (!hechos.Contains(criterio))
                {
                    faltan.Add(criterio);
                }
            }

            if (faltan.Count == 0)
            {
                Console.WriteLine(id + ": TERMINADA");
                velocidad += puntos;
            }
            else
            {
                Console.WriteLine(id + ": NO TERMINADA (falta: " + string.Join(", ", faltan) + ")");
                regresan += puntos;
            }
        }

        Console.WriteLine("Velocidad del sprint: " + velocidad + " puntos");
        Console.WriteLine("Puntos que regresan al backlog: " + regresan);
    }
}`,
        hints: [
          "¿Qué lista recorres para que los faltantes salgan en el orden de la DoD?",
          "Crea una lista de faltantes nueva para cada historia.",
          "Los puntos van a velocidad o a regresan, nunca a los dos.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "codigo,pruebas,revision\n3\nH1|5|codigo,pruebas,revision\nH2|3|codigo\nH3|8|revision,codigo,pruebas\n",
            expectedStdout:
              "H1: TERMINADA\nH2: NO TERMINADA (falta: pruebas, revision)\nH3: TERMINADA\nVelocidad del sprint: 13 puntos\nPuntos que regresan al backlog: 3\n",
            visible: true,
            description: "Una historia incompleta",
          },
          {
            stdin: "pruebas,documentacion\n2\nA|2|documentacion\nB|5|\n",
            expectedStdout:
              "A: NO TERMINADA (falta: pruebas)\nB: NO TERMINADA (falta: pruebas, documentacion)\nVelocidad del sprint: 0 puntos\nPuntos que regresan al backlog: 7\n",
            visible: false,
            description: "Nada terminado",
          },
          {
            stdin: "codigo\n1\nZ|1|codigo\n",
            expectedStdout: "Z: TERMINADA\nVelocidad del sprint: 1 puntos\nPuntos que regresan al backlog: 0\n",
            visible: false,
            description: "DoD de un criterio",
          },
        ],
      },
    },
  ],
});
