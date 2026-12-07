import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "triangular-y-trapezoidal",
  title: "Funciones triangular y trapezoidal",
  description:
    "Programa las dos funciones de pertenencia más usadas y evalúalas en cualquier punto, incluidos los bordes.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Dos formas que casi todo controlador usa

**Triangular** \`(a, b, c)\`: vale 0 fuera de \`[a, c]\`, sube de \`a\` a \`b\` (donde vale 1) y baja de \`b\` a \`c\`.

**Trapezoidal** \`(a, b, c, d)\`: vale 1 en toda la meseta \`[b, c]\`, sube de \`a\` a \`b\` y baja de \`c\` a \`d\`.

\`\`\`
  1 |      /\\               ______
    |     /  \\             /      \\
  0 |____/    \\____   ____/        \\____
         a  b  c          a  b    c  d
\`\`\`

Si \`a = b\` el trapecio es un **hombro izquierdo** (vale 1 desde el inicio); si \`c = d\`, un hombro derecho. Por eso conviene revisar **primero la meseta** y después los bordes: así no se divide entre cero.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Globalization;

class Program
{
    static double Triangular(double x, double a, double b, double c)
    {
        if (x == b) return 1;
        if (x <= a || x >= c) return 0;
        if (x < b) return (x - a) / (b - a);
        return (c - x) / (c - b);
    }

    static void Main()
    {
        // "templada": triangular (15, 22, 29) en grados Celsius
        double[] xs = { 15, 18.5, 22, 25.5 };
        foreach (double x in xs)
        {
            double mu = Triangular(x, 15, 22, 29);
            Console.WriteLine("templada(" + x.ToString(CultureInfo.InvariantCulture) + ") = "
                + mu.ToString("F2", CultureInfo.InvariantCulture));
        }
    }
}`,
      explanation:
        "18.5 está a la mitad de la subida (15→22) y 25.5 a la mitad de la bajada (22→29): ambos valen 0.50. En 15 el grado es 0 porque es el borde izquierdo.",
      runnable: true,
      expectedOutput: `templada(15) = 0.00
templada(18.5) = 0.50
templada(22) = 1.00
templada(25.5) = 0.50`,
    },
    {
      type: "quiz",
      question: "Un trapecio `(a, b, c, d)` con `b = c`, ¿a qué se reduce?",
      options: [
        "A un triángulo con vértice en b.",
        "A una línea recta en 1.",
        "A un conjunto vacío.",
        "A un hombro izquierdo.",
      ],
      correctIndex: 0,
      explanation: "Sin meseta, sube hasta 1 en un solo punto y vuelve a bajar: un triángulo (a, b, d).",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa los dos tramos del triángulo: en la subida se divide entre `b - a`; en la bajada el numerador es la distancia de `x` a `c`.",
      template: `if (x < b) return (x - a) / ({{0}});
return ({{1}}) / (c - b);`,
      blanks: [
        { answer: "b - a", pattern: "\\s*b\\s*-\\s*a\\s*", hint: "Ancho de la subida." },
        { answer: "c - x", pattern: "\\s*c\\s*-\\s*x\\s*", hint: "Cuánto falta para c." },
      ],
    },
    {
      type: "code_completion",
      prompt: "Ordena la función trapezoidal: primero la meseta, luego lo de afuera, luego las rampas.",
      lines: [
        "static double Trapecio(double x, double a, double b, double c, double d)",
        "{",
        "    if (x >= b && x <= c) return 1;",
        "    if (x <= a || x >= d) return 0;",
        "    if (x < b) return (x - a) / (b - a);",
        "    return (d - x) / (d - c);",
        "}",
      ],
      explanation: "Revisar la meseta primero evita dividir entre cero en los hombros (a = b o c = d).",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Evaluador de pertenencia

Lee la definición de un conjunto difuso y evalúa varios puntos.

**Entrada**
- Línea 1: \`TRI a b c\` o \`TRAP a b c d\`.
- Línea 2: \`n\`.
- Siguientes \`n\` líneas: un valor \`x\`.

Reglas: en el triángulo, \`x = b\` vale 1. En el trapecio, toda la meseta \`b ≤ x ≤ c\` vale 1 (revísala primero). Fuera de \`(a, c)\` o \`(a, d)\` vale 0.

**Salida**
- Una línea por valor con el grado a dos decimales.`,
        starterCode: `using System;
using System.Globalization;

class Program
{
    static double Triangular(double x, double a, double b, double c)
    {
        // TODO
        return 0;
    }

    static double Trapecio(double x, double a, double b, double c, double d)
    {
        // TODO
        return 0;
    }

    static void Main()
    {
        string[] def = Console.ReadLine().Split(' ');
        string tipo = def[0];
        double[] p = new double[def.Length - 1];
        for (int i = 1; i < def.Length; i++) p[i - 1] = double.Parse(def[i], CultureInfo.InvariantCulture);
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            double x = double.Parse(Console.ReadLine(), CultureInfo.InvariantCulture);
            // TODO: evalúa según el tipo e imprime
        }
    }
}`,
        solutionCode: `using System;
using System.Globalization;

class Program
{
    static double Triangular(double x, double a, double b, double c)
    {
        if (x == b) return 1;
        if (x <= a || x >= c) return 0;
        if (x < b) return (x - a) / (b - a);
        return (c - x) / (c - b);
    }

    static double Trapecio(double x, double a, double b, double c, double d)
    {
        if (x >= b && x <= c) return 1;
        if (x <= a || x >= d) return 0;
        if (x < b) return (x - a) / (b - a);
        return (d - x) / (d - c);
    }

    static void Main()
    {
        string[] def = Console.ReadLine().Split(' ');
        string tipo = def[0];
        double[] p = new double[def.Length - 1];
        for (int i = 1; i < def.Length; i++) p[i - 1] = double.Parse(def[i], CultureInfo.InvariantCulture);
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            double x = double.Parse(Console.ReadLine(), CultureInfo.InvariantCulture);
            double mu = tipo == "TRI"
                ? Triangular(x, p[0], p[1], p[2])
                : Trapecio(x, p[0], p[1], p[2], p[3]);
            Console.WriteLine(mu.ToString("F2", CultureInfo.InvariantCulture));
        }
    }
}`,
        hints: [
          "¿Qué caso del trapecio debes revisar antes que los demás para no dividir entre cero?",
          "En el triángulo revisa `x == b` primero; luego `x <= a || x >= c`.",
          "Elige la función con `tipo == \"TRI\"`.",
        ],
        difficulty: "medium",
        xpReward: 25,
        testCases: [
          {
            stdin: "TRI 0 5 10\n4\n0\n2.5\n5\n8\n",
            expectedStdout: "0.00\n0.50\n1.00\n0.40\n",
            visible: true,
            description: "Triángulo simétrico",
          },
          {
            stdin: "TRAP 0 10 20 30\n5\n-5\n5\n15\n25\n30\n",
            expectedStdout: "0.00\n0.50\n1.00\n0.50\n0.00\n",
            visible: false,
            description: "Trapecio completo",
          },
          {
            stdin: "TRAP 0 0 2 4\n3\n0\n3\n1\n",
            expectedStdout: "1.00\n0.50\n1.00\n",
            visible: false,
            description: "Hombro izquierdo (a = b)",
          },
          {
            stdin: "TRI 10 20 40\n3\n15\n30\n36\n",
            expectedStdout: "0.50\n0.50\n0.20\n",
            visible: false,
            description: "Triángulo asimétrico",
          },
          {
            stdin: "TRAP 1 2 3 3\n2\n3\n1.5\n",
            expectedStdout: "1.00\n0.50\n",
            visible: false,
            description: "Hombro derecho (c = d)",
          },
        ],
      },
    },
  ],
});
