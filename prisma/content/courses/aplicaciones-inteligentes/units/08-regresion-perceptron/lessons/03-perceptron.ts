import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "perceptron",
  title: "El perceptrón: una neurona artificial",
  description:
    "Calcula la suma ponderada de un perceptrón y aplica la función escalón para decidir 0 o 1.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Una neurona de juguete

El **perceptrón** (Rosenblatt, 1958) es la unidad básica de las redes neuronales. Con dos entradas:

1. **Suma ponderada**: \`z = w1·x1 + w2·x2 + b\`
2. **Activación escalón**: \`y = 1\` si \`z ≥ 0\`; si no, \`y = 0\`.

- Los **pesos** \`w1\`, \`w2\` dicen cuánto importa cada entrada.
- El **sesgo** \`b\` mueve el umbral: con \`b\` muy negativo cuesta más activarse.

Geométricamente, \`z = 0\` es una **recta** que separa el plano en dos lados. Por eso un perceptrón sólo resuelve problemas **linealmente separables** como AND y OR.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static int Escalon(double z)
    {
        return z >= 0 ? 1 : 0;
    }

    static void Main()
    {
        double w1 = 1, w2 = 1, b = -1.5;
        int[,] entradas = { { 0, 0 }, { 0, 1 }, { 1, 0 }, { 1, 1 } };
        for (int i = 0; i < 4; i++)
        {
            int x1 = entradas[i, 0];
            int x2 = entradas[i, 1];
            double z = w1 * x1 + w2 * x2 + b;
            Console.WriteLine(x1 + " " + x2 + " -> " + Escalon(z));
        }
    }
}`,
      explanation:
        "Con w = (1, 1) y b = −1.5 sólo la entrada (1, 1) supera el umbral: z = 0.5. Es la compuerta AND. Si cambias b a −0.5 obtienes OR.",
      runnable: true,
      expectedOutput: `0 0 -> 0
0 1 -> 0
1 0 -> 0
1 1 -> 1`,
    },
    {
      type: "quiz",
      question: "w1 = 2, w2 = −1, b = 0. ¿Qué devuelve el perceptrón para x = (1, 2)?",
      options: ["0, porque z es negativo", "1, porque z = 0 y la activación usa ≥", "1, porque z = 4", "No se puede calcular"],
      correctIndex: 1,
      explanation: "z = 2·1 + (−1)·2 + 0 = 0, y con el escalón del curso z ≥ 0 da 1.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada parte del perceptrón.",
      pairs: [
        { left: "w1, w2", right: "Pesos: importancia de cada entrada" },
        { left: "b", right: "Sesgo: desplaza el umbral" },
        { left: "z", right: "Suma ponderada" },
        { left: "Escalón", right: "Convierte z en 0 o 1" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Completa la suma ponderada y la activación escalón (se activa con **mayor o igual** a 0).",
      template: `double z = w1 * x1 + w2 * x2 + {{0}};
int y = z {{1}} 0 ? 1 : 0;`,
      blanks: [
        { answer: "b", hint: "El sesgo." },
        { answer: ">=", hint: "Mayor o igual." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Evalúa un perceptrón

**Entrada**
- Línea 1: \`w1 w2 b\` (pueden tener decimales).
- Línea 2: \`n\`.
- Siguientes \`n\` líneas: \`x1 x2\`.

**Salida**
- Por entrada: \`z y\`, con \`z\` a dos decimales y \`y\` (0 o 1) según el escalón \`z ≥ 0\`.`,
        starterCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        string[] w = Console.ReadLine().Split(' ');
        double w1 = double.Parse(w[0], CultureInfo.InvariantCulture);
        double w2 = double.Parse(w[1], CultureInfo.InvariantCulture);
        double b = double.Parse(w[2], CultureInfo.InvariantCulture);
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            // TODO
        }
    }
}`,
        solutionCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        string[] w = Console.ReadLine().Split(' ');
        double w1 = double.Parse(w[0], CultureInfo.InvariantCulture);
        double w2 = double.Parse(w[1], CultureInfo.InvariantCulture);
        double b = double.Parse(w[2], CultureInfo.InvariantCulture);
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            double x1 = double.Parse(p[0], CultureInfo.InvariantCulture);
            double x2 = double.Parse(p[1], CultureInfo.InvariantCulture);
            double z = w1 * x1 + w2 * x2 + b;
            int y = z >= 0 ? 1 : 0;
            Console.WriteLine(z.ToString("F2", CultureInfo.InvariantCulture) + " " + y);
        }
    }
}`,
        hints: [
          "¿Qué dos valores calculas por cada entrada?",
          "z = w1·x1 + w2·x2 + b.",
          "Usa `>=`: z = 0 activa la neurona.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          {
            stdin: "1 1 -1.5\n4\n0 0\n0 1\n1 0\n1 1\n",
            expectedStdout: "-1.50 0\n-0.50 0\n-0.50 0\n0.50 1\n",
            visible: true,
            description: "Compuerta AND",
          },
          {
            stdin: "1 1 -0.5\n4\n0 0\n0 1\n1 0\n1 1\n",
            expectedStdout: "-0.50 0\n0.50 1\n0.50 1\n1.50 1\n",
            visible: false,
            description: "Compuerta OR",
          },
          {
            stdin: "2 -1 0\n3\n1 2\n3 1\n0 1\n",
            expectedStdout: "0.00 1\n5.00 1\n-1.00 0\n",
            visible: false,
            description: "z = 0 activa",
          },
          {
            stdin: "0.5 0.25 -1\n2\n2 0\n1 1\n",
            expectedStdout: "0.00 1\n-0.25 0\n",
            visible: false,
            description: "Pesos fraccionarios",
          },
        ],
      },
    },
  ],
});
