import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "operadores-y-reglas-difusas",
  title: "Operadores y reglas difusas",
  description:
    "Combina grados con Y (mínimo), O (máximo) y NO (complemento) y calcula la activación de reglas difusas.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Y, O, NO con grados

Con grados de pertenencia, los operadores lógicos se generalizan (operadores de Zadeh):

| Operador | Fórmula | Ejemplo con 0.7 y 0.4 |
| --- | --- | --- |
| \`A Y B\` | \`min(μA, μB)\` | 0.4 |
| \`A O B\` | \`max(μA, μB)\` | 0.7 |
| \`NO A\` | \`1 - μA\` | 0.3 |

Una **regla difusa** se ve así:

*SI temperatura es caliente Y humedad es alta ENTONCES ventilador rápido*

Su **activación** es el grado de su antecedente: \`min(μcaliente, μalta)\`. A diferencia de las reglas clásicas, aquí **varias reglas se activan a la vez**, cada una con su fuerza.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Globalization;

class Program
{
    static string F(double v)
    {
        return v.ToString("F2", CultureInfo.InvariantCulture);
    }

    static void Main()
    {
        double caliente = 0.7;
        double alta = 0.4;

        Console.WriteLine("Y (min): " + F(Math.Min(caliente, alta)));
        Console.WriteLine("O (max): " + F(Math.Max(caliente, alta)));
        Console.WriteLine("NO caliente: " + F(1 - caliente));
    }
}`,
      explanation:
        "Un método auxiliar `F` evita repetir el formato. `1 - 0.7` en `double` da 0.30000000000000004, pero con dos decimales se imprime 0.30: por eso el formato es obligatorio.",
      runnable: true,
      expectedOutput: `Y (min): 0.40
O (max): 0.70
NO caliente: 0.30`,
    },
    {
      type: "quiz",
      question: "Una regla \"SI servicio es bueno Y comida es rica\" tiene μbueno = 0.8 y μrica = 0.3. ¿Cuál es su activación?",
      options: ["0.3", "0.8", "0.55", "1.1"],
      correctIndex: 0,
      feedbackPerOption: [
        "",
        "Eso sería O (máximo).",
        "El promedio no es el operador Y de Zadeh.",
        "La suma puede pasar de 1; no es un grado válido.",
      ],
      explanation: "Y difuso = mínimo: la regla es tan verdadera como su condición más débil.",
    },
    {
      type: "fill_blank",
      prompt: "Completa los operadores: `Y` usa el **mínimo** y `O` el **máximo**.",
      template: `double y = Math.{{0}}(a, b);
double o = Math.{{1}}(a, b);
double no = 1 - a;`,
      blanks: [
        { answer: "Min", hint: "El más débil." },
        { answer: "Max", hint: "El más fuerte." },
      ],
    },
    {
      type: "matching",
      prompt: "Relaciona cada pieza con su operación.",
      pairs: [
        { left: "Y difuso", right: "Mínimo de los grados" },
        { left: "O difuso", right: "Máximo de los grados" },
        { left: "NO difuso", right: "1 menos el grado" },
        { left: "Activación de una regla", right: "Grado de su antecedente" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Ventilador del laboratorio

Conjuntos de entrada (rampas como en la lección 1):
- **caliente**: 0 si \`t ≤ 25\`, 1 si \`t ≥ 35\`, \`(t - 25) / 10\` en medio.
- **alta** (humedad): 0 si \`h ≤ 50\`, 1 si \`h ≥ 90\`, \`(h - 50) / 40\` en medio.

Reglas:
1. SI caliente Y alta → **rápido**.
2. SI caliente Y NO alta → **medio**.
3. SI NO caliente → **lento**.

**Entrada**
- Una línea: \`temperatura humedad\` (pueden tener decimales).

**Salida** (activaciones a dos decimales)
\`\`\`
Rápido: x
Medio: y
Lento: z
\`\`\``,
        starterCode: `using System;
using System.Globalization;

class Program
{
    static double Rampa(double x, double a, double b)
    {
        if (x <= a) return 0;
        if (x >= b) return 1;
        return (x - a) / (b - a);
    }

    static string F(double v)
    {
        return v.ToString("F2", CultureInfo.InvariantCulture);
    }

    static void Main()
    {
        string[] p = Console.ReadLine().Split(' ');
        double t = double.Parse(p[0], CultureInfo.InvariantCulture);
        double h = double.Parse(p[1], CultureInfo.InvariantCulture);
        // TODO: fuzzifica y calcula las tres activaciones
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

    static string F(double v)
    {
        return v.ToString("F2", CultureInfo.InvariantCulture);
    }

    static void Main()
    {
        string[] p = Console.ReadLine().Split(' ');
        double t = double.Parse(p[0], CultureInfo.InvariantCulture);
        double h = double.Parse(p[1], CultureInfo.InvariantCulture);

        double caliente = Rampa(t, 25, 35);
        double alta = Rampa(h, 50, 90);

        double rapido = Math.Min(caliente, alta);
        double medio = Math.Min(caliente, 1 - alta);
        double lento = 1 - caliente;

        Console.WriteLine("Rápido: " + F(rapido));
        Console.WriteLine("Medio: " + F(medio));
        Console.WriteLine("Lento: " + F(lento));
    }
}`,
        hints: [
          "¿Cuáles son los dos grados que necesitas antes de evaluar cualquier regla?",
          "Calcula `caliente = Rampa(t, 25, 35)` y `alta = Rampa(h, 50, 90)`.",
          "La regla 2 es `Math.Min(caliente, 1 - alta)`.",
        ],
        difficulty: "medium",
        xpReward: 25,
        testCases: [
          {
            stdin: "32 60\n",
            expectedStdout: "Rápido: 0.25\nMedio: 0.70\nLento: 0.30\n",
            visible: true,
            description: "Caliente y algo húmedo",
          },
          {
            stdin: "20 95\n",
            expectedStdout: "Rápido: 0.00\nMedio: 0.00\nLento: 1.00\n",
            visible: false,
            description: "Fresco aunque muy húmedo",
          },
          {
            stdin: "40 80\n",
            expectedStdout: "Rápido: 0.75\nMedio: 0.25\nLento: 0.00\n",
            visible: false,
            description: "Muy caliente",
          },
          {
            stdin: "27.5 50\n",
            expectedStdout: "Rápido: 0.00\nMedio: 0.25\nLento: 0.75\n",
            visible: false,
            description: "Seco y apenas tibio",
          },
          {
            stdin: "30 70\n",
            expectedStdout: "Rápido: 0.50\nMedio: 0.50\nLento: 0.50\n",
            visible: false,
            description: "Todo a la mitad",
          },
        ],
      },
    },
  ],
});
