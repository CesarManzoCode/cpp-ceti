import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "regresion-lineal",
  title: "Regresión lineal por mínimos cuadrados",
  description:
    "Encuentra la recta y = m·x + b que mejor se ajusta a unos puntos con las fórmulas cerradas de mínimos cuadrados.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Predecir un número

En **clasificación** se predice una etiqueta; en **regresión**, un **número** (calificación, precio, consumo).

La regresión lineal simple busca la recta \`ŷ = m·x + b\` que minimiza la suma de los errores al cuadrado. Esa recta tiene fórmula cerrada:

\`m = (n·Σxy − Σx·Σy) / (n·Σx² − (Σx)²)\`

\`b = (Σy − m·Σx) / n\`

Sólo necesitas **cuatro sumas**: \`Σx\`, \`Σy\`, \`Σxy\` y \`Σx²\`.

Si todos los \`x\` son iguales el denominador es 0: la recta sería vertical y no se puede ajustar.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        double[] x = { 1, 2, 3, 4 };
        double[] y = { 3, 5, 7, 9 };
        int n = x.Length;

        double sx = 0, sy = 0, sxy = 0, sx2 = 0;
        for (int i = 0; i < n; i++)
        {
            sx += x[i];
            sy += y[i];
            sxy += x[i] * y[i];
            sx2 += x[i] * x[i];
        }

        double m = (n * sxy - sx * sy) / (n * sx2 - sx * sx);
        double b = (sy - m * sx) / n;
        Console.WriteLine("m = " + m.ToString("F2", CultureInfo.InvariantCulture));
        Console.WriteLine("b = " + b.ToString("F2", CultureInfo.InvariantCulture));
    }
}`,
      explanation:
        "Σx = 10, Σy = 24, Σxy = 70, Σx² = 30. m = (4·70 − 10·24) / (4·30 − 100) = 40 / 20 = 2 y b = (24 − 20) / 4 = 1. Los puntos caen exactamente sobre y = 2x + 1.",
      runnable: true,
      expectedOutput: `m = 2.00
b = 1.00`,
    },
    {
      type: "quiz",
      question: "¿Cuál de estos problemas es de regresión y no de clasificación?",
      options: [
        "Decidir si un correo es spam.",
        "Estimar cuántos kWh consumirá un taller el próximo mes.",
        "Reconocer qué dígito está escrito en una imagen.",
        "Saber si un alumno aprobará o no.",
      ],
      correctIndex: 1,
      explanation: "El consumo es un número continuo; las otras tres opciones eligen entre etiquetas.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada parte de la recta con su significado.",
      pairs: [
        { left: "m", right: "Cuánto cambia y cuando x aumenta 1" },
        { left: "b", right: "Valor de y cuando x = 0" },
        { left: "ŷ", right: "Valor predicho por el modelo" },
        { left: "n·Σx² − (Σx)² = 0", right: "Todos los x son iguales" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Completa las fórmulas con las variables `sx2` (Σx²) y `sx` (Σx).",
      template: `double m = (n * sxy - sx * sy) / (n * {{0}} - sx * sx);
double b = (sy - m * {{1}}) / n;`,
      blanks: [
        { answer: "sx2", hint: "Suma de cuadrados." },
        { answer: "sx", hint: "Suma de las x." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Horas de estudio contra calificación

**Entrada**
- Línea 1: \`n\`.
- Siguientes \`n\` líneas: \`x y\`.

**Salida**
- Si \`n·Σx² − (Σx)² = 0\`: \`NO SE PUEDE AJUSTAR\`.
- Si no, dos líneas con dos decimales:
\`\`\`
m = valor
b = valor
\`\`\``,
        starterCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        double sx = 0, sy = 0, sxy = 0, sx2 = 0;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            double x = double.Parse(p[0], CultureInfo.InvariantCulture);
            double y = double.Parse(p[1], CultureInfo.InvariantCulture);
            // TODO: acumula las sumas
        }
        // TODO: calcula m y b
    }
}`,
        solutionCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        double sx = 0, sy = 0, sxy = 0, sx2 = 0;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            double x = double.Parse(p[0], CultureInfo.InvariantCulture);
            double y = double.Parse(p[1], CultureInfo.InvariantCulture);
            sx += x;
            sy += y;
            sxy += x * y;
            sx2 += x * x;
        }
        double denominador = n * sx2 - sx * sx;
        if (denominador == 0)
        {
            Console.WriteLine("NO SE PUEDE AJUSTAR");
            return;
        }
        double m = (n * sxy - sx * sy) / denominador;
        double b = (sy - m * sx) / n;
        Console.WriteLine("m = " + m.ToString("F2", CultureInfo.InvariantCulture));
        Console.WriteLine("b = " + b.ToString("F2", CultureInfo.InvariantCulture));
    }
}`,
        hints: [
          "¿Qué cuatro sumas necesitas antes de aplicar las fórmulas?",
          "Calcula primero el denominador y revisa si es 0.",
          "b se calcula con la m ya obtenida: `(sy - m * sx) / n`.",
        ],
        difficulty: "easy",
        xpReward: 24,
        testCases: [
          {
            stdin: "5\n1 2\n2 4\n3 5\n4 4\n5 5\n",
            expectedStdout: "m = 0.60\nb = 2.20\n",
            visible: true,
            description: "Puntos dispersos",
          },
          {
            stdin: "3\n0 1\n1 3\n2 5\n",
            expectedStdout: "m = 2.00\nb = 1.00\n",
            visible: false,
            description: "Recta exacta",
          },
          {
            stdin: "4\n1 10\n2 8\n3 6\n4 4\n",
            expectedStdout: "m = -2.00\nb = 12.00\n",
            visible: false,
            description: "Pendiente negativa",
          },
          {
            stdin: "3\n2 1\n2 5\n2 9\n",
            expectedStdout: "NO SE PUEDE AJUSTAR\n",
            visible: false,
            description: "Todos los x iguales",
          },
          {
            stdin: "2\n10 50\n20 70\n",
            expectedStdout: "m = 2.00\nb = 30.00\n",
            visible: false,
            description: "Dos puntos",
          },
        ],
      },
    },
  ],
});
