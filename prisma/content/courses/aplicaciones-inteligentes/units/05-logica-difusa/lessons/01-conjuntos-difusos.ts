import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "conjuntos-difusos",
  title: "Conjuntos difusos y grado de pertenencia",
  description:
    "Pasa del sí/no clásico a grados entre 0 y 1 y programa una función de pertenencia en rampa.",
  estimatedMinutes: 13,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# ¿Qué tan "alta" es la temperatura?

En un conjunto **clásico** un elemento pertenece o no: si "alta" es \`t ≥ 25\`, entonces 24.9 °C **no** es alta y 25 °C **sí**. Un salto brusco.

En un conjunto **difuso** cada valor tiene un **grado de pertenencia** \`μ\` entre 0 y 1:

- 20 °C o menos → \`μ = 0\` (nada alta)
- 30 °C o más → \`μ = 1\` (totalmente alta)
- en medio, sube en línea recta: \`μ(t) = (t - 20) / 10\`

Así 24 °C es "alta" en grado 0.40. Las personas razonamos así ("algo caliente", "muy caliente"), y los controladores difusos aprovechan esa suavidad.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Globalization;

class Program
{
    static double Alta(double t)
    {
        if (t <= 20) return 0;
        if (t >= 30) return 1;
        return (t - 20) / 10;
    }

    static void Main()
    {
        int[] temperaturas = { 18, 24, 27, 31 };
        foreach (int t in temperaturas)
        {
            string clasico = t >= 25 ? "SI" : "NO";
            string difuso = Alta(t).ToString("F2", CultureInfo.InvariantCulture);
            Console.WriteLine(t + ": clasico=" + clasico + " difuso=" + difuso);
        }
    }
}`,
      explanation:
        "24 y 27 °C quedan en lados distintos del umbral clásico, pero difusamente sólo difieren 0.30. `ToString(\"F2\", CultureInfo.InvariantCulture)` imprime dos decimales con punto, sin importar la configuración regional del servidor.",
      runnable: true,
      expectedOutput: `18: clasico=NO difuso=0.00
24: clasico=NO difuso=0.40
27: clasico=SI difuso=0.70
31: clasico=SI difuso=1.00`,
    },
    {
      type: "quiz",
      question: "Si μ_alta(26 °C) = 0.6, ¿qué significa?",
      options: [
        "Hay 60 % de probabilidad de que la temperatura sea alta.",
        "26 °C pertenece al conjunto \"alta\" en grado 0.6: es bastante alta, sin serlo del todo.",
        "El 60 % de las lecturas fueron altas.",
        "La temperatura real es 0.6 veces 26 °C.",
      ],
      correctIndex: 1,
      explanation:
        "El grado de pertenencia no es probabilidad: no hay incertidumbre sobre el valor, sino vaguedad en el concepto \"alta\".",
    },
    {
      type: "matching",
      prompt: "Relaciona cada concepto.",
      pairs: [
        { left: "Conjunto clásico", right: "Pertenece (1) o no pertenece (0)" },
        { left: "Conjunto difuso", right: "Pertenece en un grado entre 0 y 1" },
        { left: "Función de pertenencia", right: "Regla que asigna μ a cada valor" },
        { left: "Universo de discurso", right: "Rango de valores posibles, p. ej. 0 a 50 °C" },
      ],
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la rampa: a partir de 30 el grado es **1**, y entre 20 y 30 se divide entre el ancho del intervalo (**10**).",
      template: `static double Alta(double t)
{
    if (t <= 20) return 0;
    if (t >= 30) return {{0}};
    return (t - 20) / {{1}};
}`,
      blanks: [
        { answer: "1", pattern: "1(\\.0)?", hint: "Pertenencia total." },
        { answer: "10", pattern: "10(\\.0)?", hint: "30 - 20." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿Qué tan lleno va el camión?

Define el conjunto difuso "lleno" con una rampa: \`μ = 0\` si \`x ≤ a\`, \`μ = 1\` si \`x ≥ b\`, y \`μ = (x - a) / (b - a)\` en medio.

**Entrada**
- Línea 1: \`a b\` (con \`a < b\`).
- Línea 2: \`n\`.
- Siguientes \`n\` líneas: un valor \`x\` (puede tener decimales, con punto).

**Salida**
- Una línea por valor con \`μ\` a **dos decimales** (\`ToString("F2", CultureInfo.InvariantCulture)\`).`,
        starterCode: `using System;
using System.Globalization;

class Program
{
    static double Rampa(double x, double a, double b)
    {
        // TODO
        return 0;
    }

    static void Main()
    {
        string[] ab = Console.ReadLine().Split(' ');
        double a = double.Parse(ab[0], CultureInfo.InvariantCulture);
        double b = double.Parse(ab[1], CultureInfo.InvariantCulture);
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            double x = double.Parse(Console.ReadLine(), CultureInfo.InvariantCulture);
            // TODO: imprime el grado con dos decimales
        }
    }
}`,
        solutionCode: `using System;
using System.Globalization;

class Program
{
    static double Rampa(double x, double a, double b)
    {
        if (x <= a) return 0;
        if (x >= b) return 1;
        return (x - a) / (b - a);
    }

    static void Main()
    {
        string[] ab = Console.ReadLine().Split(' ');
        double a = double.Parse(ab[0], CultureInfo.InvariantCulture);
        double b = double.Parse(ab[1], CultureInfo.InvariantCulture);
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            double x = double.Parse(Console.ReadLine(), CultureInfo.InvariantCulture);
            Console.WriteLine(Rampa(x, a, b).ToString("F2", CultureInfo.InvariantCulture));
        }
    }
}`,
        hints: [
          "¿Qué dos casos extremos se revisan antes de la fórmula?",
          "Entre `a` y `b` el grado es `(x - a) / (b - a)`.",
          "Imprime con `ToString(\"F2\", CultureInfo.InvariantCulture)`.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          {
            stdin: "10 40\n4\n5\n10\n25\n40\n",
            expectedStdout: "0.00\n0.00\n0.50\n1.00\n",
            visible: true,
            description: "Debajo, en el borde, en medio y lleno",
          },
          {
            stdin: "0 4\n3\n1\n3\n10\n",
            expectedStdout: "0.25\n0.75\n1.00\n",
            visible: false,
            description: "Rampa corta",
          },
          {
            stdin: "20 30\n2\n22.5\n29\n",
            expectedStdout: "0.25\n0.90\n",
            visible: false,
            description: "Valores con decimales",
          },
          {
            stdin: "-10 10\n2\n0\n-20\n",
            expectedStdout: "0.50\n0.00\n",
            visible: false,
            description: "Límites negativos",
          },
        ],
      },
    },
  ],
});
