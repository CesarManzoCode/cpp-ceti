import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "velocidad-pronostico",
  title: "Velocidad y pronóstico de sprints",
  description:
    "Usa la velocidad histórica para pronosticar cuántos sprints faltan, como un rango y no como una promesa.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `La **velocidad** es la suma de puntos de las historias **terminadas** (que cumplen la DoD) en un sprint. Lo que quedó al 90 % no cuenta.

Con la velocidad de varios sprints se pronostica:

- **Promedio:** sprints = puntos restantes ÷ velocidad promedio, redondeando hacia arriba.
- **Rango:** el mejor caso usa la velocidad máxima observada; el peor caso, la mínima.

Ejemplo: velocidades 18, 22 y 20; faltan 100 puntos. Promedio 20 → 5 sprints. Rango: entre 5 (100 ÷ 22 ≈ 4.5) y 6 (100 ÷ 18 ≈ 5.6) sprints.

Un pronóstico honesto se comunica como **rango**. La velocidad sólo sirve para planear al propio equipo: no se compara entre equipos.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int[] velocidades = { 18, 22, 20 };
        int suma = 0;
        foreach (int v in velocidades)
        {
            suma += v;
        }

        double promedio = (double)suma / velocidades.Length;
        int restante = 70;
        int sprints = (restante * velocidades.Length + suma - 1) / suma;

        Console.WriteLine("Velocidad promedio: " + promedio.ToString("F2", CultureInfo.InvariantCulture));
        Console.WriteLine("Sprints estimados: " + sprints);
    }
}`,
      explanation:
        "70 ÷ 20 = 3.5, que se redondea hacia arriba a 4. La fórmula entera `(a + b - 1) / b` hace ese redondeo sin usar decimales.",
      runnable: true,
      expectedOutput: `Velocidad promedio: 20.00
Sprints estimados: 4`,
    },
    {
      type: "quiz",
      question:
        "El equipo A tiene velocidad 40 y el equipo B, 20. ¿Qué puedes concluir?",
      options: [
        "A es el doble de productivo que B",
        "Nada directo: cada equipo calibra sus puntos de forma distinta",
        "B debe estimar con números más grandes",
        "A trabaja más horas",
      ],
      correctIndex: 1,
      explanation:
        "Los puntos son relativos a la referencia de cada equipo. Compararlos entre equipos invita a inflar estimaciones.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el rango: el caso optimista divide entre la velocidad máxima y el pesimista entre la mínima, ambos redondeando hacia arriba.",
      template: `int optimista = (restante + {{0}} - 1) / maxima;
int pesimista = (restante + minima - 1) / {{1}};`,
      blanks: [{ answer: "maxima" }, { answer: "minima" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Pronóstico con rango

**Entrada:**
1. Una línea con \`n\`, el número de sprints anteriores.
2. Una línea con \`n\` velocidades (enteros mayores que 0).
3. Una línea con los puntos restantes \`R\` (0 o más).

**Salida (exacta):**
\`\`\`
Velocidad promedio: X.XX
Pronóstico: N sprints
Rango: entre A y B sprints
\`\`\`
- X.XX = suma / n con dos decimales (\`F2\`, \`InvariantCulture\`).
- N = R ÷ promedio redondeado hacia arriba; calcúlalo con enteros: \`(R * n + suma - 1) / suma\`.
- A = R ÷ velocidad máxima y B = R ÷ velocidad mínima, ambos redondeados hacia arriba.`,
        starterCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] datos = Console.ReadLine().Split(' ');
        int restante = int.Parse(Console.ReadLine());

        int suma = 0;
        int maxima = 0;
        int minima = int.MaxValue;
        // TODO: recorre las velocidades

        // TODO: calcula e imprime promedio, pronóstico y rango
    }
}`,
        solutionCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] datos = Console.ReadLine().Split(' ');
        int restante = int.Parse(Console.ReadLine());

        int suma = 0;
        int maxima = 0;
        int minima = int.MaxValue;
        for (int i = 0; i < n; i++)
        {
            int v = int.Parse(datos[i]);
            suma += v;
            if (v > maxima) maxima = v;
            if (v < minima) minima = v;
        }

        double promedio = (double)suma / n;
        int pronostico = (restante * n + suma - 1) / suma;
        int optimista = (restante + maxima - 1) / maxima;
        int pesimista = (restante + minima - 1) / minima;

        Console.WriteLine("Velocidad promedio: " + promedio.ToString("F2", CultureInfo.InvariantCulture));
        Console.WriteLine("Pronóstico: " + pronostico + " sprints");
        Console.WriteLine("Rango: entre " + optimista + " y " + pesimista + " sprints");
    }
}`,
        hints: [
          "¿Qué velocidad da el número de sprints más pequeño?",
          "R ÷ promedio = R ÷ (suma / n) = (R × n) ÷ suma: así evitas decimales en el pronóstico.",
          "Si R es 0, las tres fórmulas deben dar 0.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "3\n18 22 20\n100\n",
            expectedStdout: "Velocidad promedio: 20.00\nPronóstico: 5 sprints\nRango: entre 5 y 6 sprints\n",
            visible: true,
            description: "Ejemplo de la teoría",
          },
          {
            stdin: "4\n10 15 12 13\n60\n",
            expectedStdout: "Velocidad promedio: 12.50\nPronóstico: 5 sprints\nRango: entre 4 y 6 sprints\n",
            visible: false,
            description: "Promedio con decimales",
          },
          {
            stdin: "3\n7 8 8\n23\n",
            expectedStdout: "Velocidad promedio: 7.67\nPronóstico: 3 sprints\nRango: entre 3 y 4 sprints\n",
            visible: false,
            description: "Promedio periódico",
          },
          {
            stdin: "1\n10\n0\n",
            expectedStdout: "Velocidad promedio: 10.00\nPronóstico: 0 sprints\nRango: entre 0 y 0 sprints\n",
            visible: false,
            description: "Nada pendiente",
          },
        ],
      },
    },
  ],
});
