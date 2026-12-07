import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "prediccion-y-ecm",
  title: "Predicción y error cuadrático medio",
  description:
    "Usa la recta para predecir y mide qué tan bien ajusta con el error cuadrático medio (ECM).",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# ¿Qué tan buena es la recta?

Para cada punto, el **residuo** es \`y − ŷ\`: lo real menos lo predicho.

El **error cuadrático medio** promedia los residuos al cuadrado:

\`ECM = (1/n) · Σ (yᵢ − ŷᵢ)²\`

¿Por qué al cuadrado?

- Los errores positivos y negativos **no se cancelan**.
- Los errores grandes **pesan más** que muchos pequeños.

Un ECM de 0 significa ajuste perfecto. El ECM sirve para **comparar modelos** sobre los mismos datos: gana el menor.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        double m = 2, b = 1;
        double[] x = { 1, 2, 3 };
        double[] y = { 3, 6, 7 };

        double suma = 0;
        for (int i = 0; i < x.Length; i++)
        {
            double pred = m * x[i] + b;
            Console.WriteLine("Predicción para x=" + x[i] + ": " + pred.ToString("F2", CultureInfo.InvariantCulture));
            suma += (y[i] - pred) * (y[i] - pred);
        }
        double ecm = suma / x.Length;
        Console.WriteLine("ECM: " + ecm.ToString("F2", CultureInfo.InvariantCulture));
    }
}`,
      explanation:
        "Las predicciones son 3, 5 y 7. Sólo el segundo punto falla, por 1: ECM = (0 + 1 + 0) / 3 ≈ 0.33.",
      runnable: true,
      expectedOutput: `Predicción para x=1: 3.00
Predicción para x=2: 5.00
Predicción para x=3: 7.00
ECM: 0.33`,
    },
    {
      type: "quiz",
      question: "Un modelo tiene residuos 2 y −2. ¿Cuál es su ECM?",
      options: ["0", "2", "4", "8"],
      correctIndex: 2,
      explanation: "(2² + (−2)²) / 2 = (4 + 4) / 2 = 4. Si no se elevaran al cuadrado, se cancelarían y parecería un modelo perfecto.",
    },
    {
      type: "fill_blank",
      prompt: "Completa: la predicción es `m * x + b` y al ECM se suma el residuo **al cuadrado**.",
      template: `double pred = m * x[i] + {{0}};
double residuo = y[i] - {{1}};
suma += residuo * residuo;`,
      blanks: [
        { answer: "b", hint: "La ordenada al origen." },
        { answer: "pred", hint: "Lo que predijo el modelo." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Evalúa un modelo de consumo

**Entrada**
- Línea 1: \`m b\` (pueden tener decimales).
- Línea 2: \`n\`.
- Siguientes \`n\` líneas: \`x y\`.

**Salida**
- \`n\` líneas con la predicción \`m·x + b\` de cada punto (dos decimales).
- Al final: \`ECM: valor\` con dos decimales.`,
        starterCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        string[] mb = Console.ReadLine().Split(' ');
        double m = double.Parse(mb[0], CultureInfo.InvariantCulture);
        double b = double.Parse(mb[1], CultureInfo.InvariantCulture);
        int n = int.Parse(Console.ReadLine());
        double suma = 0;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            // TODO
        }
        // TODO
    }
}`,
        solutionCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        string[] mb = Console.ReadLine().Split(' ');
        double m = double.Parse(mb[0], CultureInfo.InvariantCulture);
        double b = double.Parse(mb[1], CultureInfo.InvariantCulture);
        int n = int.Parse(Console.ReadLine());
        double suma = 0;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            double x = double.Parse(p[0], CultureInfo.InvariantCulture);
            double y = double.Parse(p[1], CultureInfo.InvariantCulture);
            double pred = m * x + b;
            Console.WriteLine(pred.ToString("F2", CultureInfo.InvariantCulture));
            suma += (y - pred) * (y - pred);
        }
        Console.WriteLine("ECM: " + (suma / n).ToString("F2", CultureInfo.InvariantCulture));
    }
}`,
        hints: [
          "¿Qué tienes que acumular mientras imprimes cada predicción?",
          "El residuo es `y - pred`; súmalo al cuadrado.",
          "Divide la suma entre `n` al final.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: "0.5 10\n4\n0 10\n2 12\n4 11\n10 15\n",
            expectedStdout: "10.00\n11.00\n12.00\n15.00\nECM: 0.50\n",
            visible: true,
            description: "Pendiente fraccionaria",
          },
          {
            stdin: "2 0\n2\n1 2\n3 6\n",
            expectedStdout: "2.00\n6.00\nECM: 0.00\n",
            visible: false,
            description: "Ajuste perfecto",
          },
          {
            stdin: "-1 5\n3\n0 4\n1 4\n2 6\n",
            expectedStdout: "5.00\n4.00\n3.00\nECM: 3.33\n",
            visible: false,
            description: "Un error grande domina",
          },
          {
            stdin: "1.5 -2\n1\n4 1\n",
            expectedStdout: "4.00\nECM: 9.00\n",
            visible: false,
            description: "Un solo punto",
          },
        ],
      },
    },
  ],
});
