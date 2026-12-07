import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "retro-siguientes-sprints",
  title: "Retrospectiva y siguientes sprints",
  description:
    "Cierra el proyecto CafeCETI analizando varios sprints: cumplimiento, impedimentos, velocidad promedio y tendencia.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `Después de tres sprints, el equipo de CafeCETI tiene **datos**, y Scrum se trata de usarlos (control empírico, unidad 1):

- **Cumplimiento:** terminado ÷ comprometido. Un equipo que siempre cumple 60% está comprometiendo de más.
- **Impedimentos:** si un sprint tuvo muchos, la retrospectiva debe sacar una **acción concreta** para reducirlos.
- **Velocidad promedio:** es la base para planear el siguiente sprint y actualizar el roadmap.
- **Tendencia:** comparar el último sprint con el primero dice si la mejora continua está funcionando.

Ninguna métrica es una calificación del equipo: son señales para **inspeccionar y adaptar**.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int[] comprometido = { 15, 15, 14 };
        int[] terminado = { 12, 10, 14 };
        int suma = 0;

        for (int i = 0; i < terminado.Length; i++)
        {
            suma += terminado[i];
            Console.WriteLine("Sprint " + (i + 1) + ": " + terminado[i] + "/" + comprometido[i]);
        }

        double promedio = (double)suma / terminado.Length;
        Console.WriteLine("Promedio: " + promedio.ToString("F2", CultureInfo.InvariantCulture));
    }
}`,
      explanation: "El promedio se calcula con `double` para no perder los decimales y se imprime con cultura invariante.",
      runnable: true,
      expectedOutput: `Sprint 1: 12/15
Sprint 2: 10/15
Sprint 3: 14/14
Promedio: 12.00`,
    },
    {
      type: "quiz",
      question:
        "En los últimos tres sprints el equipo cumplió 60%, 55% y 62% de lo comprometido. ¿Qué conclusión es la más útil para la retrospectiva?",
      options: [
        "El equipo es flojo y hay que presionarlo",
        "El equipo compromete más de lo que su velocidad real permite; conviene planear con la velocidad promedio",
        "Hay que subir los puntos de las historias para que parezca que cumplen",
        "Hay que quitar la Definición de Terminado",
      ],
      correctIndex: 1,
      explanation: "Un incumplimiento constante es un problema de pronóstico, no de esfuerzo: los datos piden planear con la velocidad real.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: el cumplimiento es el porcentaje de lo comprometido que se terminó, y la tendencia compara el último sprint con el primero.",
      template: `int cumplimiento = terminado * 100 / {{0}};

if (velocidades[velocidades.Count - 1] > velocidades[{{1}}])
{
    Console.WriteLine("Tendencia: MEJORA");
}`,
      blanks: [{ answer: "comprometido" }, { answer: "0" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Retrospectiva de varios sprints

**Entrada:** una línea con \`s\`; después \`s\` líneas \`comprometido terminado impedimentos\` (comprometido siempre es mayor que 0).

**Salida:**
1. Por sprint \`k\`: \`Sprint k: velocidad T, cumplimiento P%\` con \`P = T * 100 / comprometido\` (división entera).
2. Si ese sprint tuvo 3 o más impedimentos, justo debajo: \`  Acción de retro: reducir impedimentos (I)\` (con dos espacios al inicio).
3. \`Velocidad promedio: X.XX\` (con \`F2\` y cultura invariante).
4. \`Tendencia: MEJORA\` si la velocidad del último sprint es mayor que la del primero, \`EMPEORA\` si es menor y \`ESTABLE\` si es igual (o si sólo hay un sprint).`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;

class Program
{
    static void Main()
    {
        int s = int.Parse(Console.ReadLine());
        List<int> velocidades = new List<int>();

        for (int k = 1; k <= s; k++)
        {
            string[] d = Console.ReadLine().Split(' ');
            int comprometido = int.Parse(d[0]);
            int terminado = int.Parse(d[1]);
            int impedimentos = int.Parse(d[2]);
            // TODO: imprime el sprint y, si aplica, la acción de retro
        }

        // TODO: velocidad promedio y tendencia
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Globalization;

class Program
{
    static void Main()
    {
        int s = int.Parse(Console.ReadLine());
        List<int> velocidades = new List<int>();

        for (int k = 1; k <= s; k++)
        {
            string[] d = Console.ReadLine().Split(' ');
            int comprometido = int.Parse(d[0]);
            int terminado = int.Parse(d[1]);
            int impedimentos = int.Parse(d[2]);

            velocidades.Add(terminado);
            int cumplimiento = terminado * 100 / comprometido;
            Console.WriteLine("Sprint " + k + ": velocidad " + terminado + ", cumplimiento " + cumplimiento + "%");
            if (impedimentos >= 3)
            {
                Console.WriteLine("  Acción de retro: reducir impedimentos (" + impedimentos + ")");
            }
        }

        int suma = 0;
        foreach (int v in velocidades)
        {
            suma += v;
        }
        double promedio = (double)suma / velocidades.Count;
        Console.WriteLine("Velocidad promedio: " + promedio.ToString("F2", CultureInfo.InvariantCulture));

        int primera = velocidades[0];
        int ultima = velocidades[velocidades.Count - 1];
        string tendencia = "ESTABLE";
        if (ultima > primera)
        {
            tendencia = "MEJORA";
        }
        else if (ultima < primera)
        {
            tendencia = "EMPEORA";
        }
        Console.WriteLine("Tendencia: " + tendencia);
    }
}`,
        hints: [
          "¿Qué datos necesitas guardar de cada sprint para calcular el promedio y la tendencia al final?",
          "Guarda las velocidades en una lista; el cumplimiento se imprime en el momento.",
          "Convierte la suma a `double` antes de dividir para no perder los decimales.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "3\n15 12 1\n15 10 4\n14 14 0\n",
            expectedStdout:
              "Sprint 1: velocidad 12, cumplimiento 80%\nSprint 2: velocidad 10, cumplimiento 66%\n  Acción de retro: reducir impedimentos (4)\nSprint 3: velocidad 14, cumplimiento 100%\nVelocidad promedio: 12.00\nTendencia: MEJORA\n",
            visible: true,
            description: "Tres sprints con mejora",
          },
          {
            stdin: "2\n20 20 0\n20 15 3\n",
            expectedStdout:
              "Sprint 1: velocidad 20, cumplimiento 100%\nSprint 2: velocidad 15, cumplimiento 75%\n  Acción de retro: reducir impedimentos (3)\nVelocidad promedio: 17.50\nTendencia: EMPEORA\n",
            visible: false,
            description: "La velocidad baja y hay impedimentos",
          },
          {
            stdin: "1\n10 10 0\n",
            expectedStdout: "Sprint 1: velocidad 10, cumplimiento 100%\nVelocidad promedio: 10.00\nTendencia: ESTABLE\n",
            visible: false,
            description: "Un solo sprint",
          },
        ],
      },
    },
  ],
});
