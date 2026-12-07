import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "velocidad-predictibilidad",
  title: "Velocidad promedio y predictibilidad",
  description:
    "Compara lo comprometido contra lo terminado en cada sprint y decide si el equipo es predecible.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `En la unidad 5 usaste la velocidad para pronosticar. Ahora la usamos para **inspeccionar** al equipo.

- **Velocidad promedio:** promedio de puntos terminados por sprint.
- **Cumplimiento** de un sprint: terminado × 100 ÷ comprometido.

Un equipo **predecible** cumple de forma consistente cerca de lo que promete. En este curso, se considera **estable** si todos sus sprints cumplen entre **80 % y 100 %**.

- Por debajo de 80 %: se compromete de más.
- Por encima de 100 %: subestima o agrega trabajo a mitad del sprint.

Cuidado: inflar los puntos sube la velocidad en papel, pero destruye su utilidad para planear.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int[] comprometido = { 20, 25 };
        int[] terminado = { 18, 20 };

        for (int i = 0; i < comprometido.Length; i++)
        {
            int cumplimiento = terminado[i] * 100 / comprometido[i];
            Console.WriteLine("Sprint " + (i + 1) + ": " + cumplimiento + "%");
        }
    }
}`,
      explanation: "El segundo sprint terminó más puntos (20) pero cumplió menos (80 %): se comprometió de más.",
      runnable: true,
      expectedOutput: `Sprint 1: 90%
Sprint 2: 80%`,
    },
    {
      type: "quiz",
      question: "Un gerente propone premiar al equipo cuya velocidad suba más. ¿Qué es lo más probable?",
      options: [
        "Que los equipos trabajen mejor",
        "Que los equipos inflen sus estimaciones y la velocidad deje de servir para planear",
        "Que la calidad suba",
        "Nada: la velocidad no se puede manipular",
      ],
      correctIndex: 1,
      explanation: "Cuando una métrica se vuelve meta, deja de ser buena métrica. La velocidad es para que el equipo planee.",
    },
    {
      type: "fill_blank",
      prompt: "Completa el cumplimiento y la regla de estabilidad (entre 80 y 100 inclusive).",
      template: `int cumplimiento = terminado * 100 / {{0}};
if (cumplimiento < {{1}} || cumplimiento > 100)
{
    estable = false;
}`,
      blanks: [{ answer: "comprometido" }, { answer: "80" }],
    },
    {
      type: "matching",
      prompt: "Empareja cada métrica con la pregunta que responde.",
      pairs: [
        { left: "Velocidad", right: "¿Cuántos puntos terminamos por sprint?" },
        { left: "Cumplimiento", right: "¿Qué tan confiables son nuestros compromisos?" },
        { left: "Burndown", right: "¿Vamos a terminar lo comprometido en este sprint?" },
        { left: "Tiempo de ciclo", right: "¿Cuánto tarda una tarjeta en terminarse?" },
      ],
      explanation: "Cada métrica responde una pregunta distinta; ninguna sirve para comparar personas.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿Somos predecibles?

**Entrada:** una línea con \`n\`; después \`n\` líneas \`comprometido terminado\` (comprometido mayor que 0).

**Salida:**
1. Por sprint \`k\`: \`Sprint k: cumplimiento P%\`, con \`P = terminado * 100 / comprometido\` (división entera).
2. \`Velocidad promedio: X.XX\` (promedio de lo terminado, \`F2\`, \`InvariantCulture\`).
3. \`Predictibilidad: ESTABLE\` si todos los P están entre 80 y 100 (inclusive); si no, \`Predictibilidad: VARIABLE\`.`,
        starterCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int sumaTerminado = 0;
        bool estable = true;

        for (int k = 1; k <= n; k++)
        {
            string[] d = Console.ReadLine().Split(' ');
            int comprometido = int.Parse(d[0]);
            int terminado = int.Parse(d[1]);
            // TODO
        }

        // TODO: promedio y predictibilidad
    }
}`,
        solutionCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int sumaTerminado = 0;
        bool estable = true;

        for (int k = 1; k <= n; k++)
        {
            string[] d = Console.ReadLine().Split(' ');
            int comprometido = int.Parse(d[0]);
            int terminado = int.Parse(d[1]);

            int cumplimiento = terminado * 100 / comprometido;
            Console.WriteLine("Sprint " + k + ": cumplimiento " + cumplimiento + "%");
            sumaTerminado += terminado;
            if (cumplimiento < 80 || cumplimiento > 100)
            {
                estable = false;
            }
        }

        double promedio = (double)sumaTerminado / n;
        Console.WriteLine("Velocidad promedio: " + promedio.ToString("F2", CultureInfo.InvariantCulture));
        Console.WriteLine("Predictibilidad: " + (estable ? "ESTABLE" : "VARIABLE"));
    }
}`,
        hints: [
          "¿Basta un sprint fuera de rango para dejar de ser estable?",
          "El promedio usa lo terminado, no lo comprometido.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "3\n20 18\n25 20\n22 22\n",
            expectedStdout:
              "Sprint 1: cumplimiento 90%\nSprint 2: cumplimiento 80%\nSprint 3: cumplimiento 100%\nVelocidad promedio: 20.00\nPredictibilidad: ESTABLE\n",
            visible: true,
            description: "Equipo estable",
          },
          {
            stdin: "2\n30 15\n20 21\n",
            expectedStdout:
              "Sprint 1: cumplimiento 50%\nSprint 2: cumplimiento 105%\nVelocidad promedio: 18.00\nPredictibilidad: VARIABLE\n",
            visible: false,
            description: "Por debajo y por encima",
          },
          {
            stdin: "4\n10 7\n10 9\n12 12\n12 10\n",
            expectedStdout:
              "Sprint 1: cumplimiento 70%\nSprint 2: cumplimiento 90%\nSprint 3: cumplimiento 100%\nSprint 4: cumplimiento 83%\nVelocidad promedio: 9.50\nPredictibilidad: VARIABLE\n",
            visible: false,
            description: "Un solo sprint fuera de rango",
          },
        ],
      },
    },
  ],
});
