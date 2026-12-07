import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "ai-kmeans-1d",
    title: "k-means en una dimensión",
    description: "Agrupa calificaciones o tiempos en una sola dimensión con k-means y centroides iniciales dados.",
    prompt: `## Agrupa calificaciones

**Entrada**
- Línea 1: \`k maxIter\`.
- Línea 2: los \`k\` centroides iniciales separados por espacio.
- Línea 3: \`n\`.
- Línea 4: los \`n\` valores separados por espacio.

**Algoritmo**: el de la lección, en una dimensión (distancia \`|x − c|\`; empate → menor índice; grupo vacío → su centroide no se mueve).

**Salida**
- \`Convergió en la iteración t\` o \`Sin convergencia (máximo de iteraciones: maxIter)\`.
- \`Centroides: c0 c1 …\` con dos decimales.`,
    starterCode: `using System;
using System.Globalization;
using System.Linq;

class Program
{
    static void Main()
    {
        string[] cfg = Console.ReadLine().Split(' ');
        int k = int.Parse(cfg[0]);
        int maxIter = int.Parse(cfg[1]);
        double[] c = Console.ReadLine().Split(' ').Select(x => double.Parse(x, CultureInfo.InvariantCulture)).ToArray();
        int n = int.Parse(Console.ReadLine());
        double[] datos = Console.ReadLine().Split(' ').Select(x => double.Parse(x, CultureInfo.InvariantCulture)).ToArray();
        // TODO
    }
}`,
    solutionCode: `using System;
using System.Globalization;
using System.Linq;

class Program
{
    static void Main()
    {
        string[] cfg = Console.ReadLine().Split(' ');
        int k = int.Parse(cfg[0]);
        int maxIter = int.Parse(cfg[1]);
        double[] c = Console.ReadLine().Split(' ').Select(x => double.Parse(x, CultureInfo.InvariantCulture)).ToArray();
        int n = int.Parse(Console.ReadLine());
        double[] datos = Console.ReadLine().Split(' ').Select(x => double.Parse(x, CultureInfo.InvariantCulture)).ToArray();

        int[] grupo = new int[n];
        for (int i = 0; i < n; i++) grupo[i] = -1;
        int convergio = 0;
        for (int it = 1; it <= maxIter; it++)
        {
            bool cambio = false;
            for (int i = 0; i < n; i++)
            {
                int mejor = 0;
                for (int j = 1; j < k; j++)
                {
                    if (Math.Abs(datos[i] - c[j]) < Math.Abs(datos[i] - c[mejor])) mejor = j;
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
            for (int j = 0; j < k; j++)
            {
                double suma = 0;
                int cuenta = 0;
                for (int i = 0; i < n; i++)
                {
                    if (grupo[i] == j)
                    {
                        suma += datos[i];
                        cuenta++;
                    }
                }
                if (cuenta > 0) c[j] = suma / cuenta;
            }
        }

        if (convergio > 0) Console.WriteLine("Convergió en la iteración " + convergio);
        else Console.WriteLine("Sin convergencia (máximo de iteraciones: " + maxIter + ")");
        Console.WriteLine("Centroides: " + string.Join(" ", c.Select(v => v.ToString("F2", CultureInfo.InvariantCulture))));
    }
}`,
    hints: [
      "¿Qué cambia respecto al k-means en el plano? Sólo la distancia.",
      "Inicia la asignación en −1 para que la primera iteración siempre cuente como cambio.",
      "Recuerda: si un grupo queda vacío, su centroide no se mueve.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: "2 10\n1 2\n4\n1 2 10 11\n",
        expectedStdout: "Convergió en la iteración 3\nCentroides: 1.50 10.50\n",
        visible: true,
        description: "Centroides iniciales juntos",
      },
      {
        stdin: "2 10\n0 100\n5\n10 20 30 70 90\n",
        expectedStdout: "Convergió en la iteración 2\nCentroides: 20.00 80.00\n",
        visible: false,
        description: "Calificaciones altas y bajas",
      },
      {
        stdin: "3 1\n1 5 9\n3\n1 5 9\n",
        expectedStdout: "Sin convergencia (máximo de iteraciones: 1)\nCentroides: 1.00 5.00 9.00\n",
        visible: false,
        description: "Máximo de una iteración",
      },
      {
        stdin: "2 10\n0 10\n3\n5 6 0\n",
        expectedStdout: "Convergió en la iteración 3\nCentroides: 0.00 5.50\n",
        visible: false,
        description: "Empate en la primera asignación",
      },
    ],
  },
  {
    slug: "ai-ruleta",
    title: "Selección por ruleta",
    description: "Implementa la selección proporcional a la aptitud con números de \"azar\" dados en la entrada.",
    prompt: `## Gira la ruleta

En la **selección por ruleta**, cada individuo recibe una rebanada proporcional a su aptitud (OneMax: número de unos).

Calcula las **sumas acumuladas** de aptitud en orden. Para un número \`r\` (entre 0 y el total − 1), el elegido es el **primer** individuo cuya suma acumulada es **mayor que** \`r\`.

**Entrada**
- Línea 1: \`p\`.
- Siguientes \`p\` líneas: cromosomas.
- Línea siguiente: \`t\`, número de giros.
- Siguientes \`t\` líneas: un entero \`r\`.

**Salida**
- Por giro: \`índice cromosoma\` del elegido.`,
    starterCode: `using System;
using System.Linq;

class Program
{
    static void Main()
    {
        int p = int.Parse(Console.ReadLine());
        string[] pob = new string[p];
        for (int i = 0; i < p; i++) pob[i] = Console.ReadLine().Trim();
        int[] acumulada = new int[p];
        // TODO: sumas acumuladas
        int t = int.Parse(Console.ReadLine());
        for (int j = 0; j < t; j++)
        {
            int r = int.Parse(Console.ReadLine());
            // TODO
        }
    }
}`,
    solutionCode: `using System;
using System.Linq;

class Program
{
    static void Main()
    {
        int p = int.Parse(Console.ReadLine());
        string[] pob = new string[p];
        for (int i = 0; i < p; i++) pob[i] = Console.ReadLine().Trim();
        int[] acumulada = new int[p];
        int total = 0;
        for (int i = 0; i < p; i++)
        {
            total += pob[i].Count(ch => ch == '1');
            acumulada[i] = total;
        }
        int t = int.Parse(Console.ReadLine());
        for (int j = 0; j < t; j++)
        {
            int r = int.Parse(Console.ReadLine());
            int elegido = 0;
            while (acumulada[elegido] <= r) elegido++;
            Console.WriteLine(elegido + " " + pob[elegido]);
        }
    }
}`,
    hints: [
      "¿Qué arreglo te permite saber dónde termina la rebanada de cada individuo?",
      "La suma acumulada en i es la aptitud de los individuos 0 a i.",
      "Avanza mientras `acumulada[elegido] <= r`.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "4\n1100\n1110\n0001\n1111\n3\n0\n5\n9\n",
        expectedStdout: "0 1100\n2 0001\n3 1111\n",
        visible: true,
        description: "Tres giros",
      },
      {
        stdin: "2\n0000\n1010\n2\n0\n1\n",
        expectedStdout: "1 1010\n1 1010\n",
        visible: false,
        description: "Aptitud cero nunca se elige",
      },
      {
        stdin: "3\n1\n1\n1\n3\n2\n1\n0\n",
        expectedStdout: "2 1\n1 1\n0 1\n",
        visible: false,
        description: "Rebanadas iguales",
      },
    ],
  },
  {
    slug: "ai-genetico-generaciones",
    title: "Evolución con un solo individuo",
    description: "Simula varias generaciones de un algoritmo (1+1): muta, compara y conserva al mejor.",
    prompt: `## Acércate al objetivo

El algoritmo evolutivo más simple, **(1+1)**, mantiene un solo individuo. En cada generación lo muta y conserva al mutante si su aptitud es **mayor o igual**.

Aptitud = número de posiciones donde el cromosoma coincide con el **objetivo**.

**Entrada**
- Línea 1: el objetivo.
- Línea 2: el individuo inicial.
- Línea 3: \`g\`, número de generaciones.
- Siguientes \`g\` líneas: la posición a invertir en esa generación.

**Salida**
- Por generación: \`número: mutante aptitud ACEPTADO\` o \`… RECHAZADO\` (generaciones numeradas desde 1).
- \`Final: cromosoma (aptitud f)\`.`,
    starterCode: `using System;

class Program
{
    static int Aptitud(string s, string objetivo)
    {
        // TODO
        return 0;
    }

    static void Main()
    {
        string objetivo = Console.ReadLine().Trim();
        string actual = Console.ReadLine().Trim();
        int g = int.Parse(Console.ReadLine());
        for (int gen = 1; gen <= g; gen++)
        {
            int pos = int.Parse(Console.ReadLine());
            // TODO
        }
        // TODO
    }
}`,
    solutionCode: `using System;

class Program
{
    static int Aptitud(string s, string objetivo)
    {
        int a = 0;
        for (int i = 0; i < s.Length; i++)
        {
            if (s[i] == objetivo[i]) a++;
        }
        return a;
    }

    static void Main()
    {
        string objetivo = Console.ReadLine().Trim();
        string actual = Console.ReadLine().Trim();
        int g = int.Parse(Console.ReadLine());
        for (int gen = 1; gen <= g; gen++)
        {
            int pos = int.Parse(Console.ReadLine());
            char[] bits = actual.ToCharArray();
            bits[pos] = bits[pos] == '1' ? '0' : '1';
            string mutante = new string(bits);
            int am = Aptitud(mutante, objetivo);
            bool acepta = am >= Aptitud(actual, objetivo);
            Console.WriteLine(gen + ": " + mutante + " " + am + " " + (acepta ? "ACEPTADO" : "RECHAZADO"));
            if (acepta) actual = mutante;
        }
        Console.WriteLine("Final: " + actual + " (aptitud " + Aptitud(actual, objetivo) + ")");
    }
}`,
    hints: [
      "¿Contra qué aptitud comparas al mutante?",
      "Muta una copia (`char[]`), no al individuo actual, hasta saber si se acepta.",
      "Acepta con `>=`: así el algoritmo puede moverse entre soluciones igual de buenas.",
    ],
    difficulty: "medium",
    xpReward: 26,
    testCases: [
      {
        stdin: "10110\n00000\n4\n0\n1\n2\n3\n",
        expectedStdout: "1: 10000 3 ACEPTADO\n2: 11000 2 RECHAZADO\n3: 10100 4 ACEPTADO\n4: 10110 5 ACEPTADO\nFinal: 10110 (aptitud 5)\n",
        visible: true,
        description: "Llega al objetivo",
      },
      {
        stdin: "111\n111\n2\n0\n0\n",
        expectedStdout: "1: 011 2 RECHAZADO\n2: 011 2 RECHAZADO\nFinal: 111 (aptitud 3)\n",
        visible: false,
        description: "Ya era óptimo",
      },
      {
        stdin: "0101\n1111\n3\n0\n0\n2\n",
        expectedStdout: "1: 0111 3 ACEPTADO\n2: 1111 2 RECHAZADO\n3: 0101 4 ACEPTADO\nFinal: 0101 (aptitud 4)\n",
        visible: false,
        description: "Una mutación que empeora",
      },
      {
        stdin: "1\n0\n1\n0\n",
        expectedStdout: "1: 1 1 ACEPTADO\nFinal: 1 (aptitud 1)\n",
        visible: false,
        description: "Un solo bit",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
