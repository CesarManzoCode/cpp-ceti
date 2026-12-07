import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "kmeans-iteraciones",
  title: "k-means completo: iterar hasta converger",
  description:
    "Alterna asignación y actualización de centroides hasta que ninguna asignación cambie o se alcance el máximo de iteraciones.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# El ciclo de k-means

Partiendo de centroides iniciales **dados**, repite:

1. **Asigna** cada punto a su centroide más cercano.
2. Si **ninguna** asignación cambió respecto a la iteración anterior, el algoritmo **convergió**: termina.
3. **Actualiza** cada centroide al promedio de sus puntos. Si un grupo quedó **vacío**, su centroide no se mueve.

En la primera iteración todos los puntos "cambian" (antes no tenían grupo), así que la convergencia más temprana posible es en la iteración 2.

Se fija un **máximo de iteraciones** como red de seguridad. k-means siempre converge, pero puede llegar a un óptimo **local**: con otros centroides iniciales el resultado puede ser distinto.`,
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
        double[] datos = { 1, 2, 10, 11 };
        double[] c = { 1, 2 };
        int[] grupo = { -1, -1, -1, -1 };

        for (int it = 1; it <= 10; it++)
        {
            bool cambio = false;
            for (int i = 0; i < datos.Length; i++)
            {
                int g = Math.Abs(datos[i] - c[0]) <= Math.Abs(datos[i] - c[1]) ? 0 : 1;
                if (g != grupo[i])
                {
                    grupo[i] = g;
                    cambio = true;
                }
            }
            if (!cambio)
            {
                Console.WriteLine("Convergió en la iteración " + it);
                break;
            }
            for (int j = 0; j < 2; j++)
            {
                double suma = 0;
                int cuenta = 0;
                for (int i = 0; i < datos.Length; i++)
                {
                    if (grupo[i] == j)
                    {
                        suma += datos[i];
                        cuenta++;
                    }
                }
                if (cuenta > 0) c[j] = suma / cuenta;
            }
            Console.WriteLine("Iteración " + it + ": " + F(c[0]) + " " + F(c[1]));
        }
    }
}`,
      explanation:
        "Con centroides iniciales malos (1 y 2), la iteración 1 manda 2, 10 y 11 al segundo grupo: su promedio es 7.67. En la iteración 2 el 2 se pasa al primer grupo y los centroides quedan en 1.5 y 10.5. En la iteración 3 nada cambia.",
      runnable: true,
      expectedOutput: `Iteración 1: 1.00 7.67
Iteración 2: 1.50 10.50
Convergió en la iteración 3`,
    },
    {
      type: "quiz",
      question: "Durante una actualización, un grupo se queda sin puntos. Según las reglas del curso, ¿qué pasa con su centroide?",
      options: ["Se elimina.", "Se mueve al origen.", "Se queda donde estaba.", "Toma el valor del centroide vecino."],
      correctIndex: 2,
      explanation: "Promediar cero puntos sería dividir entre cero; por eso un grupo vacío conserva su centroide.",
    },
    {
      type: "code_completion",
      prompt: "Ordena una iteración de k-means.",
      lines: [
        "// 1. Asignar cada punto al centroide más cercano",
        "// 2. Si ninguna asignación cambió, terminar (convergió)",
        "// 3. Sumar coordenadas y contar puntos por grupo",
        "// 4. Dividir para obtener el nuevo centroide (si el grupo no está vacío)",
      ],
    },
    {
      type: "fill_blank",
      prompt: "Completa la actualización: sólo promedia si el grupo tiene puntos.",
      template: `if (cuenta[j] {{0}} 0)
{
    cx[j] = sumaX[j] / {{1}};
}`,
      blanks: [
        { answer: ">", pattern: "\\s*(>|!=)\\s*", hint: "Grupo no vacío." },
        { answer: "cuenta[j]", pattern: "\\s*cuenta\\[\\s*j\\s*\\]\\s*", hint: "Cuántos puntos tiene el grupo." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## k-means en el plano

**Entrada**
- Línea 1: \`k maxIter\`.
- Siguientes \`k\` líneas: \`x y\` de los centroides iniciales.
- Línea siguiente: \`n\`.
- Siguientes \`n\` líneas: \`x y\` de los puntos.

**Algoritmo** (para \`it = 1, 2, …, maxIter\`):
1. Asigna cada punto (distancia al cuadrado; empate → menor índice).
2. Si ninguna asignación cambió, convergió en la iteración \`it\`: termina.
3. Actualiza los centroides (grupo vacío → no se mueve).

**Salida**
- \`Convergió en la iteración t\` o, si se agotan las iteraciones, \`Sin convergencia (máximo de iteraciones: maxIter)\`.
- \`k\` líneas \`Ci: x y\` con los centroides finales (dos decimales).
- \`Asignación: a0 a1 …\` con la última asignación calculada.`,
        starterCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        string[] cfg = Console.ReadLine().Split(' ');
        int k = int.Parse(cfg[0]);
        int maxIter = int.Parse(cfg[1]);
        double[] cx = new double[k];
        double[] cy = new double[k];
        for (int c = 0; c < k; c++)
        {
            string[] p = Console.ReadLine().Split(' ');
            cx[c] = double.Parse(p[0], CultureInfo.InvariantCulture);
            cy[c] = double.Parse(p[1], CultureInfo.InvariantCulture);
        }
        int n = int.Parse(Console.ReadLine());
        double[] px = new double[n];
        double[] py = new double[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            px[i] = double.Parse(p[0], CultureInfo.InvariantCulture);
            py[i] = double.Parse(p[1], CultureInfo.InvariantCulture);
        }
        int[] grupo = new int[n];
        for (int i = 0; i < n; i++) grupo[i] = -1;
        // TODO
    }
}`,
        solutionCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        string[] cfg = Console.ReadLine().Split(' ');
        int k = int.Parse(cfg[0]);
        int maxIter = int.Parse(cfg[1]);
        double[] cx = new double[k];
        double[] cy = new double[k];
        for (int c = 0; c < k; c++)
        {
            string[] p = Console.ReadLine().Split(' ');
            cx[c] = double.Parse(p[0], CultureInfo.InvariantCulture);
            cy[c] = double.Parse(p[1], CultureInfo.InvariantCulture);
        }
        int n = int.Parse(Console.ReadLine());
        double[] px = new double[n];
        double[] py = new double[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            px[i] = double.Parse(p[0], CultureInfo.InvariantCulture);
            py[i] = double.Parse(p[1], CultureInfo.InvariantCulture);
        }
        int[] grupo = new int[n];
        for (int i = 0; i < n; i++) grupo[i] = -1;

        int convergio = 0;
        for (int it = 1; it <= maxIter; it++)
        {
            bool cambio = false;
            for (int i = 0; i < n; i++)
            {
                int mejor = 0;
                double mejorD = double.MaxValue;
                for (int c = 0; c < k; c++)
                {
                    double d = (px[i] - cx[c]) * (px[i] - cx[c]) + (py[i] - cy[c]) * (py[i] - cy[c]);
                    if (d < mejorD)
                    {
                        mejorD = d;
                        mejor = c;
                    }
                }
                if (mejor != grupo[i])
                {
                    grupo[i] = mejor;
                    cambio = true;
                }
            }
            if (!cambio)
            {
                convergio = it;
                break;
            }
            for (int c = 0; c < k; c++)
            {
                double sx = 0, sy = 0;
                int cuenta = 0;
                for (int i = 0; i < n; i++)
                {
                    if (grupo[i] == c)
                    {
                        sx += px[i];
                        sy += py[i];
                        cuenta++;
                    }
                }
                if (cuenta > 0)
                {
                    cx[c] = sx / cuenta;
                    cy[c] = sy / cuenta;
                }
            }
        }

        if (convergio > 0) Console.WriteLine("Convergió en la iteración " + convergio);
        else Console.WriteLine("Sin convergencia (máximo de iteraciones: " + maxIter + ")");
        for (int c = 0; c < k; c++)
        {
            Console.WriteLine("C" + c + ": " + cx[c].ToString("F2", CultureInfo.InvariantCulture)
                + " " + cy[c].ToString("F2", CultureInfo.InvariantCulture));
        }
        Console.WriteLine("Asignación: " + string.Join(" ", grupo));
    }
}`,
        hints: [
          "¿Cómo sabes, al terminar el ciclo, si salió por convergencia o por agotar las iteraciones?",
          "Inicia `grupo` en −1: así la primera asignación siempre cuenta como cambio.",
          "Para actualizar, suma x, y y cuenta los puntos de cada grupo; divide sólo si la cuenta es mayor que 0.",
        ],
        difficulty: "hard",
        xpReward: 35,
        testCases: [
          {
            stdin: "2 10\n1 1\n2 1\n4\n1 1\n2 1\n8 9\n10 10\n",
            expectedStdout: "Convergió en la iteración 3\nC0: 1.50 1.00\nC1: 9.00 9.50\nAsignación: 0 0 1 1\n",
            visible: true,
            description: "Centroides iniciales malos",
          },
          {
            stdin: "2 1\n1 1\n2 1\n4\n1 1\n2 1\n8 9\n10 10\n",
            expectedStdout: "Sin convergencia (máximo de iteraciones: 1)\nC0: 1.00 1.00\nC1: 6.67 6.67\nAsignación: 0 1 1 1\n",
            visible: false,
            description: "Una sola iteración",
          },
          {
            stdin: "2 5\n0 0\n50 50\n3\n1 0\n0 1\n1 1\n",
            expectedStdout: "Convergió en la iteración 2\nC0: 0.67 0.67\nC1: 50.00 50.00\nAsignación: 0 0 0\n",
            visible: false,
            description: "Grupo vacío conserva su centroide",
          },
          {
            stdin: "3 10\n0 0\n5 0\n10 0\n6\n0 0\n1 0\n4 0\n6 0\n9 0\n10 0\n",
            expectedStdout: "Convergió en la iteración 2\nC0: 0.50 0.00\nC1: 5.00 0.00\nC2: 9.50 0.00\nAsignación: 0 0 1 1 2 2\n",
            visible: false,
            description: "Tres grupos sobre una línea",
          },
        ],
      },
    },
  ],
});
