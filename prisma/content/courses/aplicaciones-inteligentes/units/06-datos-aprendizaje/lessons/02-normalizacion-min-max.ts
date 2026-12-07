import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "normalizacion-min-max",
  title: "Normalización min‑max",
  description:
    "Lleva cada característica al rango 0–1 para que ninguna domine solo por su escala.",
  estimatedMinutes: 13,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# Misma escala para todos

Si una característica es "ingreso familiar" (miles de pesos) y otra "materias reprobadas" (0 a 5), cualquier algoritmo basado en **distancias** sólo "verá" el ingreso: sus diferencias son miles de veces más grandes.

La **normalización min‑max** lleva cada valor al rango \`[0, 1]\`:

\`x' = (x - min) / (max - min)\`

- el mínimo queda en 0 y el máximo en 1;
- si todos los valores son iguales (\`max = min\`), se define \`x' = 0\` para no dividir entre cero.

Importante: \`min\` y \`max\` se calculan **con los datos de entrenamiento** y se reutilizan para normalizar los datos nuevos.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Globalization;
using System.Linq;

class Program
{
    static void Main()
    {
        double[] datos = { 50, 60, 80, 100 };
        double min = datos.Min();
        double max = datos.Max();

        string[] salida = new string[datos.Length];
        for (int i = 0; i < datos.Length; i++)
        {
            double r = max == min ? 0 : (datos[i] - min) / (max - min);
            salida[i] = r.ToString("F2", CultureInfo.InvariantCulture);
        }
        Console.WriteLine(string.Join(" ", salida));
    }
}`,
      explanation:
        "min = 50 y max = 100, así que el rango es 50: 60 queda en 10/50 = 0.20 y 80 en 30/50 = 0.60.",
      runnable: true,
      expectedOutput: "0.00 0.20 0.60 1.00",
    },
    {
      type: "quiz",
      question: "¿Por qué se normaliza antes de usar un clasificador basado en distancias (como k vecinos)?",
      options: [
        "Para que el programa corra más rápido.",
        "Para que una característica con números grandes no domine la distancia.",
        "Para eliminar los valores repetidos.",
        "Porque C# no puede restar números grandes.",
      ],
      correctIndex: 1,
      explanation:
        "Sin normalizar, una diferencia de 1000 en ingreso pesa muchísimo más que una diferencia de 3 materias, aunque ambas importen.",
    },
    {
      type: "fill_blank",
      prompt: "Calcula el mínimo con LINQ y normaliza `x` dividiendo entre el rango (`max - min`).",
      template: `double min = datos.{{0}}();
double max = datos.Max();
double r = (x - min) / ({{1}});`,
      blanks: [
        { answer: "Min", hint: "Método de LINQ." },
        { answer: "max - min", pattern: "\\s*max\\s*-\\s*min\\s*", hint: "El rango." },
      ],
    },
    {
      type: "matching",
      prompt: "Relaciona cada valor original con su valor normalizado si min = 10 y max = 30.",
      pairs: [
        { left: "10", right: "0.00" },
        { left: "15", right: "0.25" },
        { left: "20", right: "0.50" },
        { left: "30", right: "1.00" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Normaliza una característica

**Entrada**
- Línea 1: \`n\`.
- Línea 2: \`n\` valores separados por espacio (pueden tener decimales).

**Salida**
- Una línea con los \`n\` valores normalizados a dos decimales, separados por un espacio, en el mismo orden. Si \`max = min\`, todos valen \`0.00\`.`,
        starterCode: `using System;
using System.Globalization;
using System.Linq;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        double[] datos = Console.ReadLine()
            .Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries)
            .Select(s => double.Parse(s, CultureInfo.InvariantCulture))
            .ToArray();
        // TODO: normaliza e imprime
    }
}`,
        solutionCode: `using System;
using System.Globalization;
using System.Linq;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        double[] datos = Console.ReadLine()
            .Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries)
            .Select(s => double.Parse(s, CultureInfo.InvariantCulture))
            .ToArray();
        double min = datos.Min();
        double max = datos.Max();
        string[] salida = new string[n];
        for (int i = 0; i < n; i++)
        {
            double r = max == min ? 0 : (datos[i] - min) / (max - min);
            salida[i] = r.ToString("F2", CultureInfo.InvariantCulture);
        }
        Console.WriteLine(string.Join(" ", salida));
    }
}`,
        hints: [
          "¿Qué dos valores necesitas antes de normalizar cualquier dato?",
          "Usa `datos.Min()` y `datos.Max()` de LINQ.",
          "Protege la división: si `max == min`, el resultado es 0.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          {
            stdin: "5\n10 20 15 30 10\n",
            expectedStdout: "0.00 0.50 0.25 1.00 0.00\n",
            visible: true,
            description: "Valores repetidos incluidos",
          },
          {
            stdin: "3\n7 7 7\n",
            expectedStdout: "0.00 0.00 0.00\n",
            visible: false,
            description: "Sin variación",
          },
          {
            stdin: "4\n-5 0 5 15\n",
            expectedStdout: "0.00 0.25 0.50 1.00\n",
            visible: false,
            description: "Con negativos",
          },
          {
            stdin: "3\n2.5 1 4\n",
            expectedStdout: "0.50 0.00 1.00\n",
            visible: false,
            description: "Con decimales",
          },
          {
            stdin: "1\n42\n",
            expectedStdout: "0.00\n",
            visible: false,
            description: "Un solo valor",
          },
        ],
      },
    },
  ],
});
