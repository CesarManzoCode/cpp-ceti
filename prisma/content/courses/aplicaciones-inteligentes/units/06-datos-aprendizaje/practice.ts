import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "ai-minmax-tabla",
    title: "Normaliza una tabla",
    description: "Aplica min‑max columna por columna a una tabla de dos características.",
    prompt: `## Normalización por columna

Cada columna se normaliza con **su propio** mínimo y máximo.

**Entrada**
- Línea 1: \`n\`.
- Siguientes \`n\` líneas: \`x y\`.

**Salida**
- \`n\` líneas \`x' y'\` con dos decimales. Si una columna no varía, sus valores normalizados son \`0.00\`.`,
    starterCode: `using System;
using System.Globalization;
using System.Linq;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        double[] x = new double[n];
        double[] y = new double[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            x[i] = double.Parse(p[0], CultureInfo.InvariantCulture);
            y[i] = double.Parse(p[1], CultureInfo.InvariantCulture);
        }
        // TODO
    }
}`,
    solutionCode: `using System;
using System.Globalization;
using System.Linq;

class Program
{
    static double[] Normalizar(double[] v)
    {
        double min = v.Min();
        double max = v.Max();
        return v.Select(a => max == min ? 0 : (a - min) / (max - min)).ToArray();
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        double[] x = new double[n];
        double[] y = new double[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            x[i] = double.Parse(p[0], CultureInfo.InvariantCulture);
            y[i] = double.Parse(p[1], CultureInfo.InvariantCulture);
        }
        double[] nx = Normalizar(x);
        double[] ny = Normalizar(y);
        for (int i = 0; i < n; i++)
        {
            Console.WriteLine(nx[i].ToString("F2", CultureInfo.InvariantCulture) + " "
                + ny[i].ToString("F2", CultureInfo.InvariantCulture));
        }
    }
}`,
    hints: [
      "¿Puedes escribir una función que normalice un arreglo y usarla dos veces?",
      "Cada columna tiene su propio min y max.",
      "Protege la división cuando `max == min`.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "3\n150 20\n170 40\n190 30\n",
        expectedStdout: "0.00 0.00\n0.50 1.00\n1.00 0.50\n",
        visible: true,
        description: "Estatura y peso",
      },
      {
        stdin: "2\n5 5\n5 9\n",
        expectedStdout: "0.00 0.00\n0.00 1.00\n",
        visible: false,
        description: "Una columna constante",
      },
      {
        stdin: "4\n0 100\n10 0\n20 50\n40 25\n",
        expectedStdout: "0.00 1.00\n0.25 0.00\n0.50 0.50\n1.00 0.25\n",
        visible: false,
        description: "Columnas en sentido opuesto",
      },
    ],
  },
  {
    slug: "ai-matriz-multiclase",
    title: "Matriz de confusión multiclase",
    description: "Construye la matriz de confusión para cualquier número de clases.",
    prompt: `## Matriz de confusión con varias clases

**Entrada**
- Línea 1: \`n\`.
- Siguientes \`n\` líneas: \`real predicho\`.

**Salida**
- Las clases son todas las que aparecen (reales o predichas), en orden **ordinal**.
- Encabezado: \`real/pred c1 c2 ...\`
- Una fila por clase real: \`ci k1 k2 ...\` (cuántas veces esa clase real se predijo como cada clase).
- Al final: \`Exactitud: x\` con dos decimales (diagonal / total).`,
    starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] reales = new string[n];
        string[] predichos = new string[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            reales[i] = p[0];
            predichos[i] = p[1];
        }
        // TODO
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] reales = new string[n];
        string[] predichos = new string[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            reales[i] = p[0];
            predichos[i] = p[1];
        }

        List<string> clases = reales.Concat(predichos).Distinct().OrderBy(x => x, StringComparer.Ordinal).ToList();
        int k = clases.Count;
        int[,] matriz = new int[k, k];
        int aciertos = 0;
        for (int i = 0; i < n; i++)
        {
            int r = clases.IndexOf(reales[i]);
            int c = clases.IndexOf(predichos[i]);
            matriz[r, c]++;
            if (r == c) aciertos++;
        }

        Console.WriteLine("real/pred " + string.Join(" ", clases));
        for (int r = 0; r < k; r++)
        {
            List<string> fila = new List<string>();
            fila.Add(clases[r]);
            for (int c = 0; c < k; c++) fila.Add(matriz[r, c].ToString());
            Console.WriteLine(string.Join(" ", fila));
        }
        double exactitud = (double)aciertos / n;
        Console.WriteLine("Exactitud: " + exactitud.ToString("F2", CultureInfo.InvariantCulture));
    }
}`,
    hints: [
      "¿Cómo obtienes la lista de clases sin repetir y ordenada?",
      "`Concat`, `Distinct` y `OrderBy(c => c, StringComparer.Ordinal)` de LINQ.",
      "Usa `IndexOf` para convertir cada clase en fila o columna de una matriz `int[,]`.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: "6\ngato gato\ngato perro\nperro perro\ngato gato\nperro perro\nperro perro\n",
        expectedStdout: "real/pred gato perro\ngato 2 1\nperro 0 3\nExactitud: 0.83\n",
        visible: true,
        description: "Dos clases",
      },
      {
        stdin: "5\nA B\nB B\nC A\nA A\nC C\n",
        expectedStdout: "real/pred A B C\nA 1 1 0\nB 0 1 0\nC 1 0 1\nExactitud: 0.60\n",
        visible: false,
        description: "Tres clases",
      },
      {
        stdin: "2\nX X\nX Y\n",
        expectedStdout: "real/pred X Y\nX 1 1\nY 0 0\nExactitud: 0.50\n",
        visible: false,
        description: "Clase que sólo aparece como predicción",
      },
    ],
  },
  {
    slug: "ai-f1",
    title: "Puntaje F1",
    description: "Resume precisión y exhaustividad en una sola métrica con la media armónica.",
    prompt: `## Precisión, exhaustividad y F1

El **F1** combina ambas métricas con la media armónica: \`F1 = 2·P·R / (P + R)\` (0 si \`P + R = 0\`).

**Entrada**
- Línea 1: \`n positiva\` (número de filas y nombre de la clase positiva).
- Siguientes \`n\` líneas: \`real predicho\`. Cualquier etiqueta distinta de la positiva es negativa.

**Salida** (dos decimales; denominador 0 → 0.00)
\`\`\`
Precisión: p
Exhaustividad: r
F1: f
\`\`\``,
    starterCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        string[] linea = Console.ReadLine().Split(' ');
        int n = int.Parse(linea[0]);
        string positiva = linea[1];
        int vp = 0, fp = 0, fn = 0;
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
    static string F(double v)
    {
        return v.ToString("F2", CultureInfo.InvariantCulture);
    }

    static void Main()
    {
        string[] linea = Console.ReadLine().Split(' ');
        int n = int.Parse(linea[0]);
        string positiva = linea[1];
        int vp = 0, fp = 0, fn = 0;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            bool realPos = p[0] == positiva;
            bool predPos = p[1] == positiva;
            if (realPos && predPos) vp++;
            else if (!realPos && predPos) fp++;
            else if (realPos && !predPos) fn++;
        }
        double precision = (vp + fp) == 0 ? 0 : (double)vp / (vp + fp);
        double exhaustividad = (vp + fn) == 0 ? 0 : (double)vp / (vp + fn);
        double f1 = (precision + exhaustividad) == 0 ? 0 : 2 * precision * exhaustividad / (precision + exhaustividad);
        Console.WriteLine("Precisión: " + F(precision));
        Console.WriteLine("Exhaustividad: " + F(exhaustividad));
        Console.WriteLine("F1: " + F(f1));
    }
}`,
    hints: [
      "¿Necesitas contar los verdaderos negativos para estas tres métricas?",
      "Compara cada etiqueta contra `positiva` para decidir si es positiva.",
      "Calcula P y R primero; F1 se arma con ellos.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: "6 SPAM\nSPAM SPAM\nSPAM SPAM\nOK SPAM\nOK SPAM\nOK OK\nOK OK\n",
        expectedStdout: "Precisión: 0.50\nExhaustividad: 1.00\nF1: 0.67\n",
        visible: true,
        description: "Muchas falsas alarmas",
      },
      {
        stdin: "4 SI\nSI NO\nSI NO\nNO NO\nNO NO\n",
        expectedStdout: "Precisión: 0.00\nExhaustividad: 0.00\nF1: 0.00\n",
        visible: false,
        description: "Nunca acierta un positivo",
      },
      {
        stdin: "5 A\nA A\nA A\nA A\nA B\nB A\n",
        expectedStdout: "Precisión: 0.75\nExhaustividad: 0.75\nF1: 0.75\n",
        visible: false,
        description: "Equilibrado",
      },
      {
        stdin: "3 POS\nPOS POS\nNEG POS\nNEG POS\n",
        expectedStdout: "Precisión: 0.33\nExhaustividad: 1.00\nF1: 0.50\n",
        visible: false,
        description: "Precisión baja",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
