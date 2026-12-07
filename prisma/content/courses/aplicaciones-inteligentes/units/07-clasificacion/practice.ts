import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "ai-1nn-manhattan",
    title: "1‑NN con distancia Manhattan",
    description: "Clasifica varias consultas de tres características con el vecino más cercano y distancia Manhattan.",
    prompt: `## ¿Aprueba o reprueba?

Cada alumno se describe con tres números enteros (asistencia, tareas, examen). Usa la **distancia Manhattan**: \`|a1 - b1| + |a2 - b2| + |a3 - b3|\`.

**Entrada**
- Línea 1: \`n\`.
- Siguientes \`n\` líneas: \`a b c etiqueta\` (enteros).
- Línea siguiente: \`m\`.
- Siguientes \`m\` líneas: \`a b c\` (consultas).

**Salida**
- Por consulta: \`etiqueta (d=N)\` del ejemplo más cercano; empate → el que aparece **primero**.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int[][] datos = new int[n][];
        string[] etiquetas = new string[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            datos[i] = new int[] { int.Parse(p[0]), int.Parse(p[1]), int.Parse(p[2]) };
            etiquetas[i] = p[3];
        }
        int m = int.Parse(Console.ReadLine());
        for (int j = 0; j < m; j++)
        {
            string[] q = Console.ReadLine().Split(' ');
            // TODO
        }
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int[][] datos = new int[n][];
        string[] etiquetas = new string[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            datos[i] = new int[] { int.Parse(p[0]), int.Parse(p[1]), int.Parse(p[2]) };
            etiquetas[i] = p[3];
        }
        int m = int.Parse(Console.ReadLine());
        for (int j = 0; j < m; j++)
        {
            string[] q = Console.ReadLine().Split(' ');
            int[] consulta = { int.Parse(q[0]), int.Parse(q[1]), int.Parse(q[2]) };
            int mejor = int.MaxValue;
            string etiqueta = "";
            for (int i = 0; i < n; i++)
            {
                int d = 0;
                for (int c = 0; c < 3; c++) d += Math.Abs(datos[i][c] - consulta[c]);
                if (d < mejor)
                {
                    mejor = d;
                    etiqueta = etiquetas[i];
                }
            }
            Console.WriteLine(etiqueta + " (d=" + mejor + ")");
        }
    }
}`,
    hints: [
      "¿En qué cambia el algoritmo de 1‑NN si sólo cambias la fórmula de distancia?",
      "Suma `Math.Abs(diferencia)` de las tres coordenadas.",
      "Usa `<` estricto para conservar al primero en un empate.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "4\n8 9 90 APRUEBA\n2 3 60 REPRUEBA\n6 7 85 APRUEBA\n3 2 70 REPRUEBA\n2\n7 8 88\n2 2 65\n",
        expectedStdout: "APRUEBA (d=4)\nREPRUEBA (d=6)\n",
        visible: true,
        description: "Dos alumnos nuevos",
      },
      {
        stdin: "1\n0 0 0 X\n1\n5 5 5\n",
        expectedStdout: "X (d=15)\n",
        visible: false,
        description: "Un solo ejemplo",
      },
      {
        stdin: "2\n1 1 1 A\n3 3 3 B\n2\n2 2 2\n3 3 4\n",
        expectedStdout: "A (d=3)\nB (d=1)\n",
        visible: false,
        description: "Empate y consulta cercana",
      },
    ],
  },
  {
    slug: "ai-knn-normalizado",
    title: "k‑NN con y sin normalizar",
    description: "Compara la predicción de k‑NN con datos crudos y con datos normalizados con min‑max.",
    prompt: `## La escala importa

Una característica con valores grandes domina la distancia. Compara k‑NN antes y después de normalizar.

**Entrada**
- Línea 1: \`n k\`.
- Siguientes \`n\` líneas: \`x y etiqueta\`.
- Última línea: \`x y\` (consulta).

**Reglas**
- Distancia euclidiana; desempates: distancia → orden de entrada; votos → clase del vecino más cercano.
- Normaliza **cada** columna con el mínimo y máximo **del entrenamiento**; la consulta se normaliza con esos mismos valores (sin recortar). Si una columna no varía, todos sus valores normalizados (incluida la consulta) son 0.

**Salida**
\`\`\`
Sin normalizar: etiqueta
Normalizado: etiqueta
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Program
{
    static string Knn(double[] xs, double[] ys, string[] etiquetas, double qx, double qy, int k)
    {
        // TODO
        return "";
    }

    static void Main()
    {
        string[] nk = Console.ReadLine().Split(' ');
        int n = int.Parse(nk[0]);
        int k = int.Parse(nk[1]);
        double[] xs = new double[n];
        double[] ys = new double[n];
        string[] etiquetas = new string[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            xs[i] = double.Parse(p[0], CultureInfo.InvariantCulture);
            ys[i] = double.Parse(p[1], CultureInfo.InvariantCulture);
            etiquetas[i] = p[2];
        }
        string[] q = Console.ReadLine().Split(' ');
        double qx = double.Parse(q[0], CultureInfo.InvariantCulture);
        double qy = double.Parse(q[1], CultureInfo.InvariantCulture);
        // TODO
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Program
{
    static string Knn(double[] xs, double[] ys, string[] etiquetas, double qx, double qy, int k)
    {
        int n = xs.Length;
        double[] dist = new double[n];
        for (int i = 0; i < n; i++)
        {
            dist[i] = Math.Sqrt((xs[i] - qx) * (xs[i] - qx) + (ys[i] - qy) * (ys[i] - qy));
        }
        List<int> vecinos = Enumerable.Range(0, n).OrderBy(i => dist[i]).ThenBy(i => i).Take(k).ToList();
        Dictionary<string, int> votos = new Dictionary<string, int>();
        foreach (int v in vecinos)
        {
            if (!votos.ContainsKey(etiquetas[v])) votos[etiquetas[v]] = 0;
            votos[etiquetas[v]]++;
        }
        string ganador = null;
        foreach (int v in vecinos)
        {
            if (ganador == null || votos[etiquetas[v]] > votos[ganador]) ganador = etiquetas[v];
        }
        return ganador;
    }

    static double Escalar(double v, double min, double max)
    {
        return max == min ? 0 : (v - min) / (max - min);
    }

    static void Main()
    {
        string[] nk = Console.ReadLine().Split(' ');
        int n = int.Parse(nk[0]);
        int k = int.Parse(nk[1]);
        double[] xs = new double[n];
        double[] ys = new double[n];
        string[] etiquetas = new string[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            xs[i] = double.Parse(p[0], CultureInfo.InvariantCulture);
            ys[i] = double.Parse(p[1], CultureInfo.InvariantCulture);
            etiquetas[i] = p[2];
        }
        string[] q = Console.ReadLine().Split(' ');
        double qx = double.Parse(q[0], CultureInfo.InvariantCulture);
        double qy = double.Parse(q[1], CultureInfo.InvariantCulture);

        Console.WriteLine("Sin normalizar: " + Knn(xs, ys, etiquetas, qx, qy, k));

        double minX = xs.Min(), maxX = xs.Max(), minY = ys.Min(), maxY = ys.Max();
        double[] nx = xs.Select(v => Escalar(v, minX, maxX)).ToArray();
        double[] ny = ys.Select(v => Escalar(v, minY, maxY)).ToArray();
        Console.WriteLine("Normalizado: " + Knn(nx, ny, etiquetas, Escalar(qx, minX, maxX), Escalar(qy, minY, maxY), k));
    }
}`,
    hints: [
      "¿Puedes escribir k‑NN una sola vez y llamarlo con datos crudos y con datos normalizados?",
      "Calcula min y max de cada columna **antes** de transformar, y úsalos también para la consulta.",
      "Protege la división cuando `max == min`.",
    ],
    difficulty: "hard",
    xpReward: 32,
    testCases: [
      {
        stdin: "3 1\n0 10 A\n30 0 B\n60 10 A\n10 0\n",
        expectedStdout: "Sin normalizar: A\nNormalizado: B\n",
        visible: true,
        description: "La normalización cambia la respuesta",
      },
      {
        stdin: "2 1\n0 0 X\n10 10 Y\n9 9\n",
        expectedStdout: "Sin normalizar: Y\nNormalizado: Y\n",
        visible: false,
        description: "Misma escala",
      },
      {
        stdin: "4 3\n0 0 P\n100 1 Q\n100 2 Q\n0 2 P\n50 2\n",
        expectedStdout: "Sin normalizar: Q\nNormalizado: Q\n",
        visible: false,
        description: "Empates de distancia con k = 3",
      },
      {
        stdin: "2 1\n5 0 A\n5 10 B\n5 4\n",
        expectedStdout: "Sin normalizar: A\nNormalizado: A\n",
        visible: false,
        description: "Columna constante",
      },
    ],
  },
  {
    slug: "ai-bayes-laplace-multi",
    title: "Naive Bayes con f características",
    description: "Generaliza Naive Bayes con suavizado de Laplace a cualquier número de características y varias consultas.",
    prompt: `## Naive Bayes general

**Entrada**
- Línea 1: \`n f\`.
- Siguientes \`n\` líneas: \`v1 v2 ... vf clase\`.
- Línea siguiente: \`m\`.
- Siguientes \`m\` líneas: \`v1 ... vf\` (consultas).

**Reglas**
- \`puntaje(c) = P(c) · Π (conteo(xᵢ = vᵢ, c) + 1) / (conteo(c) + Kᵢ)\`, con \`Kᵢ\` = valores distintos de la característica \`i\` en el entrenamiento.
- Multiplica primero la a priori y después las características en orden.
- Mayor puntaje; empate → la clase primera en orden **ordinal**.

**Salida**
- Una línea por consulta con la clase predicha.`,
    starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        string[] nf = Console.ReadLine().Split(' ');
        int n = int.Parse(nf[0]);
        int f = int.Parse(nf[1]);
        List<string[]> filas = new List<string[]>();
        for (int i = 0; i < n; i++) filas.Add(Console.ReadLine().Split(' '));
        int m = int.Parse(Console.ReadLine());
        for (int j = 0; j < m; j++)
        {
            string[] q = Console.ReadLine().Split(' ');
            // TODO
        }
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        string[] nf = Console.ReadLine().Split(' ');
        int n = int.Parse(nf[0]);
        int f = int.Parse(nf[1]);
        List<string[]> filas = new List<string[]>();
        for (int i = 0; i < n; i++) filas.Add(Console.ReadLine().Split(' '));

        List<string> clases = filas.Select(r => r[f]).Distinct().OrderBy(x => x, StringComparer.Ordinal).ToList();
        int[] distintos = new int[f];
        for (int i = 0; i < f; i++)
        {
            int col = i;
            distintos[i] = filas.Select(r => r[col]).Distinct().Count();
        }

        int m = int.Parse(Console.ReadLine());
        for (int j = 0; j < m; j++)
        {
            string[] q = Console.ReadLine().Split(' ');
            string mejor = null;
            double mejorPuntaje = -1;
            foreach (string clase in clases)
            {
                List<string[]> deClase = filas.Where(r => r[f] == clase).ToList();
                int nc = deClase.Count;
                double puntaje = (double)nc / n;
                for (int i = 0; i < f; i++)
                {
                    int col = i;
                    int conteo = deClase.Count(r => r[col] == q[col]);
                    puntaje *= (conteo + 1) / (double)(nc + distintos[i]);
                }
                if (puntaje > mejorPuntaje)
                {
                    mejorPuntaje = puntaje;
                    mejor = clase;
                }
            }
            Console.WriteLine(mejor);
        }
    }
}`,
    hints: [
      "¿Qué se calcula una vez con el entrenamiento y qué por cada consulta?",
      "La columna de la clase es la posición `f` de cada fila.",
      "Dentro de una lambda copia el índice del ciclo a una variable local (`int col = i;`).",
    ],
    difficulty: "hard",
    xpReward: 35,
    testCases: [
      {
        stdin: "6 2\nsoleado fuerte NO\nsoleado debil SI\nnublado debil SI\nlluvioso fuerte NO\nlluvioso debil SI\nnublado fuerte SI\n2\nlluvioso fuerte\nnublado debil\n",
        expectedStdout: "NO\nSI\n",
        visible: true,
        description: "Clima y viento",
      },
      {
        stdin: "6 2\nsoleado fuerte NO\nsoleado debil SI\nnublado debil SI\nlluvioso fuerte NO\nlluvioso debil SI\nnublado fuerte SI\n2\nsoleado debil\nsoleado fuerte\n",
        expectedStdout: "SI\nNO\n",
        visible: false,
        description: "Otras consultas",
      },
      {
        stdin: "4 3\na x 1 P\na y 1 P\nb x 2 Q\nb y 2 Q\n3\na x 2\nb y 2\nc z 3\n",
        expectedStdout: "P\nQ\nP\n",
        visible: false,
        description: "Tres características y empates exactos",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
