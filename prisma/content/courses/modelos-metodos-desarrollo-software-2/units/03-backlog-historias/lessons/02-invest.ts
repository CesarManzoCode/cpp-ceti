import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "invest",
  title: "INVEST: la revisión de una buena historia",
  description:
    "Convierte las letras de INVEST en reglas verificables y detecta historias que necesitan trabajo.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `**INVEST** es una lista de chequeo para historias:

| Letra | Significa | Señal medible en este curso |
| --- | --- | --- |
| **I** — Independiente | Se puede entregar sin esperar otra | 0 dependencias |
| **N** — Negociable | El detalle se conversa | (no se mide con un número) |
| **V** — Valiosa | Alguien gana algo | Tiene beneficio ("para…") |
| **E** — Estimable | El equipo puede dimensionarla | Puntos mayores que 0 |
| **S** — Pequeña (*Small*) | Cabe en un sprint con holgura | 8 puntos o menos |
| **T** — Comprobable (*Testable*) | Se sabe cuándo está lista | Al menos 1 criterio de aceptación |

Una historia que falla INVEST no se descarta: se **refina** (se divide, se aclara o se le agregan criterios).`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int puntos = 13;
        int criterios = 0;

        Console.WriteLine("Pequeña (S): " + (puntos <= 8 ? "sí" : "no"));
        Console.WriteLine("Comprobable (T): " + (criterios > 0 ? "sí" : "no"));
    }
}`,
      explanation: "Una historia de 13 puntos sin criterios falla S y T: hay que dividirla y escribir sus criterios.",
      runnable: true,
      expectedOutput: `Pequeña (S): no
Comprobable (T): no`,
    },
    {
      type: "matching",
      prompt: "Empareja cada letra de INVEST con su significado.",
      pairs: [
        { left: "I", right: "Independiente de otras historias" },
        { left: "V", right: "Aporta valor a alguien" },
        { left: "E", right: "El equipo la puede estimar" },
        { left: "S", right: "Cabe en un sprint" },
        { left: "T", right: "Tiene criterios para comprobarla" },
      ],
      explanation: "La N (negociable) recuerda que la tarjeta no es un contrato cerrado.",
    },
    {
      type: "quiz",
      question:
        "\"Como usuario quiero que el sistema esté bien hecho.\" ¿Qué letra de INVEST falla más claramente?",
      options: ["I", "N", "T", "E"],
      correctIndex: 2,
      explanation:
        "\"Bien hecho\" no se puede comprobar: no hay forma de escribir un criterio que diga cuándo se cumple.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa las letras que se agregan a `fallas` en cada revisión, siguiendo la tabla de la teoría.",
      template: `if (dependencias > 0) fallas.Add("{{0}}");
if (beneficio == "") fallas.Add("V");
if (puntos <= 0) fallas.Add("{{1}}");
if (puntos > 8) fallas.Add("S");
if (criterios == 0) fallas.Add("{{2}}");`,
      blanks: [{ answer: "I" }, { answer: "E" }, { answer: "T" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Revisión INVEST

**Entrada:** una línea con \`n\`; después \`n\` líneas \`id|beneficio|puntos|criterios|dependencias\` (el beneficio puede estar vacío).

**Reglas, en el orden I, V, E, S, T:**
- **I** falla si \`dependencias > 0\`
- **V** falla si el beneficio está vacío
- **E** falla si \`puntos <= 0\`
- **S** falla si \`puntos > 8\`
- **T** falla si \`criterios == 0\`

**Salida:** una línea por historia:
- \`id: cumple INVEST\` si no falla nada;
- \`id: revisar L1,L2,...\` con las letras que fallan, en ese orden y separadas por coma sin espacios.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            string id = p[0];
            string beneficio = p[1];
            int puntos = int.Parse(p[2]);
            int criterios = int.Parse(p[3]);
            int dependencias = int.Parse(p[4]);

            List<string> fallas = new List<string>();
            // TODO: revisa las cinco reglas en orden

            // TODO: imprime el resultado
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            string id = p[0];
            string beneficio = p[1];
            int puntos = int.Parse(p[2]);
            int criterios = int.Parse(p[3]);
            int dependencias = int.Parse(p[4]);

            List<string> fallas = new List<string>();
            if (dependencias > 0) fallas.Add("I");
            if (beneficio == "") fallas.Add("V");
            if (puntos <= 0) fallas.Add("E");
            if (puntos > 8) fallas.Add("S");
            if (criterios == 0) fallas.Add("T");

            if (fallas.Count == 0)
            {
                Console.WriteLine(id + ": cumple INVEST");
            }
            else
            {
                Console.WriteLine(id + ": revisar " + string.Join(",", fallas));
            }
        }
    }
}`,
        hints: [
          "¿Qué estructura te permite juntar varias letras y unirlas con comas al final?",
          "Agrega las letras a una `List<string>` en el orden I, V, E, S, T.",
          "`string.Join(\",\", fallas)` une la lista sin espacios.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "3\nH1|evitar filas|5|2|0\nH2||13|0|1\nH3|ahorrar tiempo|0|1|0\n",
            expectedStdout: "H1: cumple INVEST\nH2: revisar I,V,S,T\nH3: revisar E\n",
            visible: true,
            description: "Una buena, una muy mala y una sin estimar",
          },
          {
            stdin: "1\nA|saber mi promedio|8|1|0\n",
            expectedStdout: "A: cumple INVEST\n",
            visible: false,
            description: "Frontera de 8 puntos",
          },
          {
            stdin: "2\nB|x|21|3|2\nC|y|-1|0|0\n",
            expectedStdout: "B: revisar I,S\nC: revisar E,T\n",
            visible: false,
            description: "Puntos negativos y dependencias",
          },
        ],
      },
    },
  ],
});
