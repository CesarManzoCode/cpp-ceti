import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "defuzzificacion-centroide",
  title: "Defuzzificación por centroide",
  description:
    "Recorta los conjuntos de salida con la activación de cada regla, agrégalos con máximo y conviértelos en un número con el centroide discreto.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# De grados a un número

Un controlador difuso (tipo **Mamdani**) termina con un número concreto, p. ej. "velocidad 32.5 %". Pasos:

1. **Fuzzificar** las entradas (grados de pertenencia).
2. **Evaluar reglas** (activación de cada una).
3. **Recortar** cada conjunto de salida a la altura de su activación: \`min(activación, μsalida(x))\`.
4. **Agregar** los recortes con **máximo** en cada punto \`x\`.
5. **Defuzzificar** con el **centroide discreto**: muestreas \`x\` en puntos fijos y calculas

\`centroide = Σ x·μ(x) / Σ μ(x)\`

Es el "centro de masa" de la figura. Si \`Σ μ(x) = 0\` ninguna regla se activó y no hay salida.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        double[] xs = { 0, 10, 20, 30, 40 };
        double[] mus = { 0.2, 0.2, 0.6, 1.0, 0.0 };

        double suma = 0;
        double area = 0;
        for (int i = 0; i < xs.Length; i++)
        {
            suma += xs[i] * mus[i];
            area += mus[i];
        }

        Console.WriteLine("Suma de grados: " + area.ToString("F2", CultureInfo.InvariantCulture));
        Console.WriteLine("Centroide: " + (suma / area).ToString("F2", CultureInfo.InvariantCulture));
    }
}`,
      explanation:
        "Σ x·μ = 0 + 2 + 12 + 30 + 0 = 44 y Σ μ = 2, así que el centroide es 22. Queda cargado hacia 30, donde el grado es mayor.",
      runnable: true,
      expectedOutput: `Suma de grados: 2.00
Centroide: 22.00`,
    },
    {
      type: "quiz",
      question: "Al defuzzificar, Σ μ(x) resultó 0. ¿Qué significa?",
      options: [
        "Que la salida es 0.",
        "Que ninguna regla se activó: el centroide no está definido.",
        "Que todas las reglas se activaron por completo.",
        "Que hay que usar el máximo en vez del centroide.",
      ],
      correctIndex: 1,
      explanation:
        "Dividir entre 0 no tiene sentido: hay que tratar ese caso aparte (por ejemplo, reportar \"Sin activación\").",
    },
    {
      type: "fill_blank",
      prompt: "Completa el centroide discreto: acumula el grado en `area` y divide la suma ponderada entre esa misma área.",
      template: `suma += x * mu;
area += {{0}};
...
double centroide = suma / {{1}};`,
      blanks: [
        { answer: "mu", hint: "El grado en ese punto." },
        { answer: "area", hint: "La suma de grados." },
      ],
    },
    {
      type: "code_completion",
      prompt: "Ordena el muestreo del universo de 0 a 100 de 10 en 10.",
      lines: [
        "for (int x = 0; x <= 100; x += 10)",
        "{",
        "    double mu = Agregado(x);",
        "    suma += x * mu;",
        "    area += mu;",
        "}",
        "double centroide = suma / area;",
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Velocidad del ventilador

Recibes la activación de las tres reglas de salida. Los conjuntos de **velocidad** (0 a 100 %) ya están en el código inicial:
- **lenta**: trapecio (0, 0, 20, 40)
- **media**: triángulo (30, 50, 70)
- **rápida**: trapecio (60, 80, 100, 100)

Para cada \`x = 0, 10, 20, …, 100\`:
\`μ(x) = max(min(aLenta, lenta(x)), min(aMedia, media(x)), min(aRapida, rapida(x)))\`

y después el centroide \`Σ x·μ(x) / Σ μ(x)\`.

**Entrada**
- Una línea: \`aLenta aMedia aRapida\`.

**Salida**
- \`Velocidad: v\` con dos decimales, o \`Sin activación\` si \`Σ μ(x) = 0\`.`,
        starterCode: `using System;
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
        string[] p = Console.ReadLine().Split(' ');
        double aLenta = double.Parse(p[0], CultureInfo.InvariantCulture);
        double aMedia = double.Parse(p[1], CultureInfo.InvariantCulture);
        double aRapida = double.Parse(p[2], CultureInfo.InvariantCulture);
        // TODO: recorta, agrega y calcula el centroide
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
        string[] p = Console.ReadLine().Split(' ');
        double aLenta = double.Parse(p[0], CultureInfo.InvariantCulture);
        double aMedia = double.Parse(p[1], CultureInfo.InvariantCulture);
        double aRapida = double.Parse(p[2], CultureInfo.InvariantCulture);

        double suma = 0;
        double area = 0;
        for (int x = 0; x <= 100; x += 10)
        {
            double lenta = Math.Min(aLenta, Trapecio(x, 0, 0, 20, 40));
            double media = Math.Min(aMedia, Triangular(x, 30, 50, 70));
            double rapida = Math.Min(aRapida, Trapecio(x, 60, 80, 100, 100));
            double mu = Math.Max(lenta, Math.Max(media, rapida));
            suma += x * mu;
            area += mu;
        }

        if (area == 0) Console.WriteLine("Sin activación");
        else Console.WriteLine("Velocidad: " + (suma / area).ToString("F2", CultureInfo.InvariantCulture));
    }
}`,
        hints: [
          "¿Qué operación \"recorta\" un conjunto de salida a la altura de la activación?",
          "En cada x: tres `Math.Min` (uno por regla) y un `Math.Max` para agregarlos.",
          "Revisa `area == 0` antes de dividir.",
        ],
        difficulty: "hard",
        xpReward: 32,
        testCases: [
          {
            stdin: "0.5 1 0\n",
            expectedStdout: "Velocidad: 32.50\n",
            visible: true,
            description: "Media completa y lenta a la mitad",
          },
          {
            stdin: "0 0 1\n",
            expectedStdout: "Velocidad: 87.14\n",
            visible: false,
            description: "Sólo rápida",
          },
          {
            stdin: "0 0 0\n",
            expectedStdout: "Sin activación\n",
            visible: false,
            description: "Ninguna regla activa",
          },
          {
            stdin: "0.2 0.4 0.8\n",
            expectedStdout: "Velocidad: 65.92\n",
            visible: false,
            description: "Tres reglas activas",
          },
          {
            stdin: "1 0 0\n",
            expectedStdout: "Velocidad: 12.86\n",
            visible: false,
            description: "Sólo lenta",
          },
        ],
      },
    },
  ],
});
