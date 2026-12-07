import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "ai-edad-difusa",
    title: "Etapas de la vida difusas",
    description: "Evalúa tres trapecios sobre la misma variable y elige la etiqueta de mayor grado.",
    prompt: `## Joven, adulto o mayor

Variable **edad** con tres conjuntos trapezoidales:
- **J** (joven): (0, 0, 20, 30)
- **A** (adulto): (20, 30, 50, 60)
- **M** (mayor): (50, 60, 120, 120)

Trapecio: primero la meseta \`b ≤ x ≤ c\` → 1; luego \`x ≤ a\` o \`x ≥ d\` → 0; luego las rampas.

**Entrada**
- Línea 1: \`n\`.
- Siguientes \`n\` líneas: una edad entera.

**Salida**
- Por edad: \`J=x A=y M=z ETIQUETA\` (grados con dos decimales) donde ETIQUETA es \`JOVEN\`, \`ADULTO\` o \`MAYOR\` según el mayor grado; empate → la primera en el orden J, A, M.`,
    starterCode: `using System;
using System.Globalization;

class Program
{
    static double Trapecio(double x, double a, double b, double c, double d)
    {
        // TODO
        return 0;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            double edad = int.Parse(Console.ReadLine());
            // TODO
        }
    }
}`,
    solutionCode: `using System;
using System.Globalization;

class Program
{
    static double Trapecio(double x, double a, double b, double c, double d)
    {
        if (x >= b && x <= c) return 1;
        if (x <= a || x >= d) return 0;
        if (x < b) return (x - a) / (b - a);
        return (d - x) / (d - c);
    }

    static string F(double v)
    {
        return v.ToString("F2", CultureInfo.InvariantCulture);
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            double edad = int.Parse(Console.ReadLine());
            double j = Trapecio(edad, 0, 0, 20, 30);
            double a = Trapecio(edad, 20, 30, 50, 60);
            double m = Trapecio(edad, 50, 60, 120, 120);
            string etiqueta = "JOVEN";
            double mejor = j;
            if (a > mejor) { etiqueta = "ADULTO"; mejor = a; }
            if (m > mejor) { etiqueta = "MAYOR"; mejor = m; }
            Console.WriteLine("J=" + F(j) + " A=" + F(a) + " M=" + F(m) + " " + etiqueta);
        }
    }
}`,
    hints: [
      "¿Cuántas veces llamas a la misma función de trapecio por cada edad?",
      "Para el empate, empieza con JOVEN y sólo cambia si el siguiente grado es estrictamente mayor.",
      "La edad 25 está a la mitad entre joven y adulto.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "3\n25\n40\n55\n",
        expectedStdout: "J=0.50 A=0.50 M=0.00 JOVEN\nJ=0.00 A=1.00 M=0.00 ADULTO\nJ=0.00 A=0.50 M=0.50 ADULTO\n",
        visible: true,
        description: "Transiciones y empates",
      },
      {
        stdin: "2\n10\n70\n",
        expectedStdout: "J=1.00 A=0.00 M=0.00 JOVEN\nJ=0.00 A=0.00 M=1.00 MAYOR\n",
        visible: false,
        description: "Pertenencias completas",
      },
      {
        stdin: "2\n28\n58\n",
        expectedStdout: "J=0.20 A=0.80 M=0.00 ADULTO\nJ=0.00 A=0.20 M=0.80 MAYOR\n",
        visible: false,
        description: "Casi en la siguiente etapa",
      },
    ],
  },
  {
    slug: "ai-centroide-discreto",
    title: "Centroide discreto",
    description: "Calcula el centro de masa de un conjunto difuso muestreado.",
    prompt: `## Centroide de puntos muestreados

**Entrada**
- Línea 1: \`n\`.
- Siguientes \`n\` líneas: \`x mu\` (decimales con punto).

**Salida**
- \`Centroide: c\` con dos decimales, donde \`c = Σ x·mu / Σ mu\`.
- Si \`Σ mu = 0\`: \`Sin activación\`.`,
    starterCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        double suma = 0;
        double area = 0;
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
        int n = int.Parse(Console.ReadLine());
        double suma = 0;
        double area = 0;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            double x = double.Parse(p[0], CultureInfo.InvariantCulture);
            double mu = double.Parse(p[1], CultureInfo.InvariantCulture);
            suma += x * mu;
            area += mu;
        }
        if (area == 0) Console.WriteLine("Sin activación");
        else Console.WriteLine("Centroide: " + (suma / area).ToString("F2", CultureInfo.InvariantCulture));
    }
}`,
    hints: [
      "¿Qué dos sumas necesitas acumular?",
      "Lee con `double.Parse(..., CultureInfo.InvariantCulture)` para que `0.5` se lea bien en cualquier servidor.",
      "Revisa la división entre cero antes de calcular.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: "4\n0 0.5\n10 1\n20 1\n30 0.5\n",
        expectedStdout: "Centroide: 15.00\n",
        visible: true,
        description: "Figura simétrica",
      },
      {
        stdin: "3\n10 0\n20 0\n30 0\n",
        expectedStdout: "Sin activación\n",
        visible: false,
        description: "Todo en cero",
      },
      {
        stdin: "3\n1 0.2\n2 0.3\n6 0.5\n",
        expectedStdout: "Centroide: 3.80\n",
        visible: false,
        description: "Carga a la derecha",
      },
      {
        stdin: "2\n100 1\n0 0.25\n",
        expectedStdout: "Centroide: 80.00\n",
        visible: false,
        description: "Puntos desordenados",
      },
    ],
  },
  {
    slug: "ai-propina-difusa",
    title: "Controlador difuso de propina",
    description: "Un controlador Mamdani completo: fuzzificar, evaluar reglas, agregar y defuzzificar.",
    prompt: `## ¿Cuánta propina dejar?

**Entradas** (0 a 10): calidad del **servicio** y de la **comida**.

Conjuntos de entrada:
- servicio **malo**: trapecio (0, 0, 2, 6); **bueno**: triángulo (2, 6, 10); **excelente**: trapecio (6, 10, 10, 10)
- comida **rancia**: trapecio (0, 0, 2, 6); **deliciosa**: trapecio (4, 8, 10, 10)

Reglas:
1. SI servicio malo O comida rancia → propina **baja**
2. SI servicio bueno → propina **media**
3. SI servicio excelente O comida deliciosa → propina **alta**

Conjuntos de salida (propina en %, de 0 a 30):
- **baja**: trapecio (0, 0, 5, 10); **media**: triángulo (5, 15, 25); **alta**: trapecio (20, 25, 30, 30)

Agrega con máximo los conjuntos recortados y calcula el centroide en \`y = 0, 5, 10, …, 30\`.

**Entrada**
- Una línea: \`servicio comida\`.

**Salida**
\`\`\`
Baja: a1
Media: a2
Alta: a3
Propina: p%
\`\`\`
(activaciones y propina con dos decimales).`,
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

    static string F(double v)
    {
        return v.ToString("F2", CultureInfo.InvariantCulture);
    }

    static void Main()
    {
        string[] p = Console.ReadLine().Split(' ');
        double servicio = double.Parse(p[0], CultureInfo.InvariantCulture);
        double comida = double.Parse(p[1], CultureInfo.InvariantCulture);
        // TODO: fuzzificar, reglas, agregación y centroide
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

    static string F(double v)
    {
        return v.ToString("F2", CultureInfo.InvariantCulture);
    }

    static void Main()
    {
        string[] p = Console.ReadLine().Split(' ');
        double servicio = double.Parse(p[0], CultureInfo.InvariantCulture);
        double comida = double.Parse(p[1], CultureInfo.InvariantCulture);

        double malo = Trapecio(servicio, 0, 0, 2, 6);
        double bueno = Triangular(servicio, 2, 6, 10);
        double excelente = Trapecio(servicio, 6, 10, 10, 10);
        double rancia = Trapecio(comida, 0, 0, 2, 6);
        double deliciosa = Trapecio(comida, 4, 8, 10, 10);

        double baja = Math.Max(malo, rancia);
        double media = bueno;
        double alta = Math.Max(excelente, deliciosa);

        double suma = 0;
        double area = 0;
        for (int y = 0; y <= 30; y += 5)
        {
            double mu = Math.Max(
                Math.Min(baja, Trapecio(y, 0, 0, 5, 10)),
                Math.Max(
                    Math.Min(media, Triangular(y, 5, 15, 25)),
                    Math.Min(alta, Trapecio(y, 20, 25, 30, 30))));
            suma += y * mu;
            area += mu;
        }

        Console.WriteLine("Baja: " + F(baja));
        Console.WriteLine("Media: " + F(media));
        Console.WriteLine("Alta: " + F(alta));
        Console.WriteLine("Propina: " + F(suma / area) + "%");
    }
}`,
    hints: [
      "¿Qué operador corresponde a la O de las reglas 1 y 3?",
      "Primero calcula los cinco grados de entrada; luego las tres activaciones con `Math.Max`.",
      "En cada y: recorta cada salida con `Math.Min(activación, conjunto(y))` y agrega con `Math.Max`.",
    ],
    difficulty: "hard",
    xpReward: 35,
    testCases: [
      {
        stdin: "4 8\n",
        expectedStdout: "Baja: 0.50\nMedia: 0.50\nAlta: 1.00\nPropina: 17.78%\n",
        visible: true,
        description: "Servicio regular, comida deliciosa",
      },
      {
        stdin: "10 10\n",
        expectedStdout: "Baja: 0.00\nMedia: 0.00\nAlta: 1.00\nPropina: 27.50%\n",
        visible: false,
        description: "Todo excelente",
      },
      {
        stdin: "0 0\n",
        expectedStdout: "Baja: 1.00\nMedia: 0.00\nAlta: 0.00\nPropina: 2.50%\n",
        visible: false,
        description: "Todo pésimo",
      },
      {
        stdin: "6 2\n",
        expectedStdout: "Baja: 1.00\nMedia: 1.00\nAlta: 0.00\nPropina: 8.75%\n",
        visible: false,
        description: "Buen servicio, comida rancia",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
