import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "escala-fibonacci",
  title: "La escala de Fibonacci",
  description:
    "Ajusta estimaciones a la escala 1, 2, 3, 5, 8, 13, 21 y detecta las que hay que dividir.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `Los equipos no estiman con cualquier número: usan una escala con huecos que crecen, normalmente **Fibonacci modificada**: **1, 2, 3, 5, 8, 13, 21**.

¿Por qué huecos? Porque entre más grande es algo, **menos precisos** somos. Discutir si algo es 14 o 15 es perder el tiempo; la pregunta útil es "¿se parece más a 13 o a 21?".

Si una estimación pasa de 21, la historia es demasiado grande: se marca con **?** y se **divide** antes de estimarla otra vez.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int a = 1;
        int b = 2;
        Console.Write(a);
        while (b <= 21)
        {
            Console.Write(" " + b);
            int c = a + b;
            a = b;
            b = c;
        }
        Console.WriteLine();
    }
}`,
      explanation: "Cada valor es la suma de los dos anteriores: los huecos crecen igual que la incertidumbre.",
      runnable: true,
      expectedOutput: "1 2 3 5 8 13 21",
    },
    {
      type: "quiz",
      question: "Un developer siente que una historia mide \"como 10\". ¿Qué valor de la escala usa?",
      options: ["10", "8", "13", "21"],
      correctIndex: 1,
      feedbackPerOption: [
        "10 no está en la escala: hay que elegir el valor más cercano.",
        "",
        "13 está a 3 de distancia; 8 está a 2.",
        "21 está muy lejos de 10.",
      ],
      explanation: "8 es el valor más cercano a 10 (distancia 2 contra 3 de 13).",
    },
    {
      type: "fill_blank",
      prompt: "Completa los dos valores que faltan en la escala.",
      template: `int[] escala = { 1, 2, 3, {{0}}, 8, {{1}}, 21 };`,
      blanks: [{ answer: "5" }, { answer: "13" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Ajusta a la escala

**Entrada:** una línea con \`n\`; después una línea con \`n\` estimaciones enteras (mayores o iguales a 1).

**Reglas:**
- Si la estimación es mayor que 21: \`x -> ? (dividir)\`.
- Si no, usa el valor de \`1, 2, 3, 5, 8, 13, 21\` más cercano. Si hay empate entre dos valores, usa el **mayor** (ante la duda, se estima hacia arriba).

**Salida:** una línea por estimación: \`x -> v\`.`,
        starterCode: `using System;

class Program
{
    static int Ajustar(int x)
    {
        int[] escala = { 1, 2, 3, 5, 8, 13, 21 };
        int mejor = escala[0];
        // TODO: busca el valor más cercano (empate: el mayor)
        return mejor;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] datos = Console.ReadLine().Split(' ');
        for (int i = 0; i < n; i++)
        {
            int x = int.Parse(datos[i]);
            // TODO: imprime el ajuste o ? (dividir)
        }
    }
}`,
        solutionCode: `using System;

class Program
{
    static int Ajustar(int x)
    {
        int[] escala = { 1, 2, 3, 5, 8, 13, 21 };
        int mejor = escala[0];
        foreach (int valor in escala)
        {
            if (Math.Abs(valor - x) <= Math.Abs(mejor - x))
            {
                mejor = valor;
            }
        }
        return mejor;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] datos = Console.ReadLine().Split(' ');
        for (int i = 0; i < n; i++)
        {
            int x = int.Parse(datos[i]);
            if (x > 21)
            {
                Console.WriteLine(x + " -> ? (dividir)");
            }
            else
            {
                Console.WriteLine(x + " -> " + Ajustar(x));
            }
        }
    }
}`,
        hints: [
          "¿Cómo mides qué tan lejos está un valor de la estimación?",
          "`Math.Abs(valor - x)` es la distancia.",
          "Como la escala va de menor a mayor, usar `<=` hace que en un empate gane el valor mayor.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: "4\n4 7 10 30\n",
            expectedStdout: "4 -> 5\n7 -> 8\n10 -> 8\n30 -> ? (dividir)\n",
            visible: true,
            description: "Empate, cercanos y demasiado grande",
          },
          {
            stdin: "3\n1 2 21\n",
            expectedStdout: "1 -> 1\n2 -> 2\n21 -> 21\n",
            visible: false,
            description: "Valores exactos de la escala",
          },
          {
            stdin: "3\n11 17 22\n",
            expectedStdout: "11 -> 13\n17 -> 21\n22 -> ? (dividir)\n",
            visible: false,
            description: "Empate entre 13 y 21, y frontera de 21",
          },
        ],
      },
    },
  ],
});
