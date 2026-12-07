import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "ai-regresion-pronostico",
    title: "Ajusta y pronostica",
    description: "Ajusta una recta por mínimos cuadrados y úsala para pronosticar valores nuevos.",
    prompt: `## Pronóstico de inscripciones

**Entrada**
- Línea 1: \`n\`.
- Siguientes \`n\` líneas: \`x y\`.
- Línea siguiente: \`q\`.
- Siguientes \`q\` líneas: un valor \`x\` a pronosticar.

Se garantiza que no todos los \`x\` de entrenamiento son iguales.

**Salida**
\`\`\`
m = valor
b = valor
\`\`\`
y luego una línea por pronóstico con \`m·x + b\`. Todo con dos decimales.`,
    starterCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        double sx = 0, sy = 0, sxy = 0, sx2 = 0;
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
        int n = int.Parse(Console.ReadLine());
        double sx = 0, sy = 0, sxy = 0, sx2 = 0;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            double x = double.Parse(p[0], CultureInfo.InvariantCulture);
            double y = double.Parse(p[1], CultureInfo.InvariantCulture);
            sx += x;
            sy += y;
            sxy += x * y;
            sx2 += x * x;
        }
        double m = (n * sxy - sx * sy) / (n * sx2 - sx * sx);
        double b = (sy - m * sx) / n;
        Console.WriteLine("m = " + F(m));
        Console.WriteLine("b = " + F(b));

        int q = int.Parse(Console.ReadLine());
        for (int i = 0; i < q; i++)
        {
            double x = double.Parse(Console.ReadLine(), CultureInfo.InvariantCulture);
            Console.WriteLine(F(m * x + b));
        }
    }
}`,
    hints: [
      "¿Qué parte del programa ya resolviste en la lección de regresión?",
      "Primero ajusta con las cuatro sumas; después lee las consultas.",
      "Cada pronóstico es `m * x + b`.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "4\n1 3\n2 5\n3 7\n4 9\n2\n5\n10\n",
        expectedStdout: "m = 2.00\nb = 1.00\n11.00\n21.00\n",
        visible: true,
        description: "Recta exacta",
      },
      {
        stdin: "5\n1 2\n2 4\n3 5\n4 4\n5 5\n1\n6\n",
        expectedStdout: "m = 0.60\nb = 2.20\n5.80\n",
        visible: false,
        description: "Puntos dispersos",
      },
      {
        stdin: "2\n0 100\n10 50\n1\n4\n",
        expectedStdout: "m = -5.00\nb = 100.00\n80.00\n",
        visible: false,
        description: "Tendencia a la baja",
      },
    ],
  },
  {
    slug: "ai-comparar-modelos-ecm",
    title: "¿Qué modelo ajusta mejor?",
    description: "Compara dos rectas sobre los mismos datos usando el error cuadrático medio.",
    prompt: `## Dos modelos, un ganador

**Entrada**
- Línea 1: \`m1 b1\` (modelo 1).
- Línea 2: \`m2 b2\` (modelo 2).
- Línea 3: \`n\`.
- Siguientes \`n\` líneas: \`x y\`.

**Salida**
\`\`\`
ECM 1: valor
ECM 2: valor
Mejor: MODELO 1
\`\`\`
con dos decimales. La última línea es \`Mejor: MODELO 1\`, \`Mejor: MODELO 2\` o \`Mejor: EMPATE\` si los ECM son exactamente iguales.`,
    starterCode: `using System;
using System.Globalization;

class Program
{
    static double Ecm(double m, double b, double[] x, double[] y)
    {
        // TODO
        return 0;
    }

    static void Main()
    {
        string[] a = Console.ReadLine().Split(' ');
        string[] c = Console.ReadLine().Split(' ');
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

class Program
{
    static double Ecm(double m, double b, double[] x, double[] y)
    {
        double suma = 0;
        for (int i = 0; i < x.Length; i++)
        {
            double r = y[i] - (m * x[i] + b);
            suma += r * r;
        }
        return suma / x.Length;
    }

    static void Main()
    {
        string[] a = Console.ReadLine().Split(' ');
        string[] c = Console.ReadLine().Split(' ');
        int n = int.Parse(Console.ReadLine());
        double[] x = new double[n];
        double[] y = new double[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            x[i] = double.Parse(p[0], CultureInfo.InvariantCulture);
            y[i] = double.Parse(p[1], CultureInfo.InvariantCulture);
        }
        double e1 = Ecm(double.Parse(a[0], CultureInfo.InvariantCulture), double.Parse(a[1], CultureInfo.InvariantCulture), x, y);
        double e2 = Ecm(double.Parse(c[0], CultureInfo.InvariantCulture), double.Parse(c[1], CultureInfo.InvariantCulture), x, y);
        Console.WriteLine("ECM 1: " + e1.ToString("F2", CultureInfo.InvariantCulture));
        Console.WriteLine("ECM 2: " + e2.ToString("F2", CultureInfo.InvariantCulture));
        if (e1 < e2) Console.WriteLine("Mejor: MODELO 1");
        else if (e2 < e1) Console.WriteLine("Mejor: MODELO 2");
        else Console.WriteLine("Mejor: EMPATE");
    }
}`,
    hints: [
      "¿Puedes escribir el ECM como una función y llamarla dos veces?",
      "El residuo de cada punto es `y - (m * x + b)`.",
      "Compara los ECM con `<` en ambos sentidos; si ninguno es menor, es empate.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "2 0\n1 1\n3\n1 2\n2 4\n3 5\n",
        expectedStdout: "ECM 1: 0.33\nECM 2: 0.67\nMejor: MODELO 1\n",
        visible: true,
        description: "Gana el primero",
      },
      {
        stdin: "0 5\n1 0\n2\n4 4\n6 6\n",
        expectedStdout: "ECM 1: 1.00\nECM 2: 0.00\nMejor: MODELO 2\n",
        visible: false,
        description: "Modelo constante contra identidad",
      },
      {
        stdin: "1 0\n1 2\n2\n0 1\n2 3\n",
        expectedStdout: "ECM 1: 1.00\nECM 2: 1.00\nMejor: EMPATE\n",
        visible: false,
        description: "Empate",
      },
    ],
  },
  {
    slug: "ai-perceptron-convergencia",
    title: "¿Converge el perceptrón?",
    description: "Entrena un perceptrón época por época y detecta si converge o si el problema no es linealmente separable.",
    prompt: `## Detecta la convergencia

Entrena con η = 1, pesos y sesgo enteros que empiezan en 0, ejemplos en orden y escalón \`z ≥ 0 → 1\`.

Una época **converge** si en ella ningún ejemplo produjo error (no hubo ninguna actualización).

**Entrada**
- Línea 1: \`maxEpocas\`.
- Línea 2: \`n\`.
- Siguientes \`n\` líneas: \`x1 x2 y\`.

**Salida**
- Si alguna época \`t ≤ maxEpocas\` converge (la primera):
\`\`\`
Converge en época t
w1=… w2=… b=…
\`\`\`
  (valores enteros).
- Si no: \`NO CONVERGE tras maxEpocas épocas\`.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int maxEpocas = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        int[] x1 = new int[n];
        int[] x2 = new int[n];
        int[] y = new int[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            x1[i] = int.Parse(p[0]);
            x2[i] = int.Parse(p[1]);
            y[i] = int.Parse(p[2]);
        }
        int w1 = 0, w2 = 0, b = 0;
        // TODO
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        int maxEpocas = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        int[] x1 = new int[n];
        int[] x2 = new int[n];
        int[] y = new int[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            x1[i] = int.Parse(p[0]);
            x2[i] = int.Parse(p[1]);
            y[i] = int.Parse(p[2]);
        }
        int w1 = 0, w2 = 0, b = 0;

        for (int epoca = 1; epoca <= maxEpocas; epoca++)
        {
            int errores = 0;
            for (int i = 0; i < n; i++)
            {
                int pred = w1 * x1[i] + w2 * x2[i] + b >= 0 ? 1 : 0;
                int e = y[i] - pred;
                if (e != 0)
                {
                    errores++;
                    w1 += e * x1[i];
                    w2 += e * x2[i];
                    b += e;
                }
            }
            if (errores == 0)
            {
                Console.WriteLine("Converge en época " + epoca);
                Console.WriteLine("w1=" + w1 + " w2=" + w2 + " b=" + b);
                return;
            }
        }
        Console.WriteLine("NO CONVERGE tras " + maxEpocas + " épocas");
    }
}`,
    hints: [
      "¿Qué tienes que contar dentro de cada época para saber si convergió?",
      "Reinicia el contador de errores al empezar cada época.",
      "Si terminas el ciclo de épocas sin converger, imprime el mensaje de no convergencia.",
    ],
    difficulty: "medium",
    xpReward: 30,
    testCases: [
      {
        stdin: "10\n4\n0 0 0\n0 1 0\n1 0 0\n1 1 1\n",
        expectedStdout: "Converge en época 6\nw1=2 w2=1 b=-3\n",
        visible: true,
        description: "AND",
      },
      {
        stdin: "10\n4\n0 0 0\n0 1 1\n1 0 1\n1 1 1\n",
        expectedStdout: "Converge en época 4\nw1=1 w2=1 b=-1\n",
        visible: false,
        description: "OR",
      },
      {
        stdin: "20\n4\n0 0 0\n0 1 1\n1 0 1\n1 1 0\n",
        expectedStdout: "NO CONVERGE tras 20 épocas\n",
        visible: false,
        description: "XOR no es linealmente separable",
      },
      {
        stdin: "5\n4\n0 0 0\n0 1 0\n1 0 0\n1 1 1\n",
        expectedStdout: "NO CONVERGE tras 5 épocas\n",
        visible: false,
        description: "AND con muy pocas épocas",
      },
      {
        stdin: "3\n2\n0 0 1\n1 1 1\n",
        expectedStdout: "Converge en época 1\nw1=0 w2=0 b=0\n",
        visible: false,
        description: "Ya clasifica bien desde el inicio",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
