import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "pa1-mcd-recursivo",
    title: "MCD y MCM con Euclides",
    description: "Calcula el máximo común divisor de forma recursiva y úsalo para el mínimo común múltiplo.",
    prompt: `## Turnos que coinciden

Dos rutas de camión salen cada \`a\` y cada \`b\` minutos. Implementa \`static long Mcd(long a, long b)\` **recursivo** con el algoritmo de Euclides (\`Mcd(a, b) = Mcd(b, a % b)\`, caso base \`b == 0\`) y calcula el MCM como \`a / Mcd(a, b) * b\`.

**Entrada:** una línea \`a b\` (enteros positivos).

**Salida**
\`\`\`
MCD: <mcd>
MCM: <mcm>
\`\`\`

**Ejemplo:** \`48 18\` → \`MCD: 6\` y \`MCM: 144\`.`,
    starterCode: `using System;

class Program
{
    static long Mcd(long a, long b)
    {
        // TODO: Euclides recursivo
        return 1;
    }

    static void Main()
    {
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        long a = long.Parse(partes[0]);
        long b = long.Parse(partes[1]);
        // TODO: imprime MCD y MCM
    }
}`,
    solutionCode: `using System;

class Program
{
    static long Mcd(long a, long b)
    {
        if (b == 0)
        {
            return a;
        }
        return Mcd(b, a % b);
    }

    static void Main()
    {
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        long a = long.Parse(partes[0]);
        long b = long.Parse(partes[1]);
        long mcd = Mcd(a, b);
        Console.WriteLine("MCD: " + mcd);
        Console.WriteLine("MCM: " + (a / mcd * b));
    }
}`,
    hints: [
      "¿Cuál es el MCD de a y 0?",
      "Mcd(48, 18) → Mcd(18, 12) → Mcd(12, 6) → Mcd(6, 0).",
      "Divide antes de multiplicar para no desbordar: `a / mcd * b`.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      { visible: true, stdin: "48 18\n", expectedStdout: "MCD: 6\nMCM: 144\n" },
      { visible: false, stdin: "7 13\n", expectedStdout: "MCD: 1\nMCM: 91\n" },
      { visible: false, stdin: "100 25\n", expectedStdout: "MCD: 25\nMCM: 100\n" },
      { visible: false, stdin: "12 12\n", expectedStdout: "MCD: 12\nMCM: 12\n" },
    ],
  },
  {
    slug: "pa1-binario-recursivo",
    title: "Decimal a binario recursivo",
    description: "Convierte un entero a binario construyendo la cadena desde la recursión.",
    prompt: `## Decimal a binario

Implementa \`static string Binario(int n)\` **recursivo**, sin ciclos ni \`Convert.ToString(n, 2)\`:
- Caso base: \`n < 2\` → \`n.ToString()\`.
- Caso recursivo: \`Binario(n / 2) + (n % 2)\`.

**Entrada:** un entero \`n\` (0 ≤ n ≤ 1,000,000).

**Salida:** su representación en binario, sin ceros a la izquierda.

**Ejemplo:** \`10\` → \`1010\`.`,
    starterCode: `using System;

class Program
{
    static string Binario(int n)
    {
        // TODO
        return "";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        Console.WriteLine(Binario(n));
    }
}`,
    solutionCode: `using System;

class Program
{
    static string Binario(int n)
    {
        if (n < 2)
        {
            return n.ToString();
        }
        return Binario(n / 2) + (n % 2);
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        Console.WriteLine(Binario(n));
    }
}`,
    hints: [
      "¿Qué cifra binaria aporta `n % 2`: la primera o la última?",
      "La última cifra se pega al FINAL de lo que regresa la llamada recursiva.",
      "Con 0 y 1 el binario es el mismo número.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      { visible: true, stdin: "10\n", expectedStdout: "1010\n" },
      { visible: false, stdin: "0\n", expectedStdout: "0\n" },
      { visible: false, stdin: "1\n", expectedStdout: "1\n" },
      { visible: false, stdin: "255\n", expectedStdout: "11111111\n" },
      { visible: false, stdin: "6\n", expectedStdout: "110\n" },
    ],
  },
  {
    slug: "pa1-extremos-recursivos",
    title: "Mayor y menor recursivos",
    description: "Encuentra el máximo y el mínimo de un arreglo sin ciclos, con un índice que avanza.",
    prompt: `## Temperaturas extremas

Implementa **recursivamente** (sin ciclos para buscar y sin LINQ):
- \`static int Maximo(int[] a, int i)\`: el mayor desde la posición \`i\` hasta el final.
- \`static int Minimo(int[] a, int i)\`: el menor desde \`i\` hasta el final.

Caso base: \`i == a.Length - 1\`.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` enteros.

**Salida**
\`\`\`
Máximo: <valor>
Mínimo: <valor>
\`\`\``,
    starterCode: `using System;

class Program
{
    static int Maximo(int[] a, int i)
    {
        // TODO
        return 0;
    }

    static int Minimo(int[] a, int i)
    {
        // TODO
        return 0;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] a = new int[n];
        for (int i = 0; i < n; i++)
        {
            a[i] = int.Parse(partes[i]);
        }
        Console.WriteLine("Máximo: " + Maximo(a, 0));
        Console.WriteLine("Mínimo: " + Minimo(a, 0));
    }
}`,
    solutionCode: `using System;

class Program
{
    static int Maximo(int[] a, int i)
    {
        if (i == a.Length - 1)
        {
            return a[i];
        }
        int resto = Maximo(a, i + 1);
        return a[i] > resto ? a[i] : resto;
    }

    static int Minimo(int[] a, int i)
    {
        if (i == a.Length - 1)
        {
            return a[i];
        }
        int resto = Minimo(a, i + 1);
        return a[i] < resto ? a[i] : resto;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] a = new int[n];
        for (int i = 0; i < n; i++)
        {
            a[i] = int.Parse(partes[i]);
        }
        Console.WriteLine("Máximo: " + Maximo(a, 0));
        Console.WriteLine("Mínimo: " + Minimo(a, 0));
    }
}`,
    hints: [
      "¿Cuál es el máximo de un arreglo de un solo elemento?",
      "Pide a la recursión el máximo del RESTO y compáralo con `a[i]`.",
      "Usa el mismo esqueleto para el mínimo cambiando la comparación.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      { visible: true, stdin: "5\n3 9 -2 7 9\n", expectedStdout: "Máximo: 9\nMínimo: -2\n" },
      { visible: false, stdin: "1\n4\n", expectedStdout: "Máximo: 4\nMínimo: 4\n" },
      { visible: false, stdin: "4\n-1 -5 -3 -2\n", expectedStdout: "Máximo: -1\nMínimo: -5\n" },
    ],
  },
  {
    slug: "pa1-escalones-memo",
    title: "Formas de subir una escalera",
    description: "Cuenta caminos con recursión y memoización para que n = 50 responda al instante.",
    prompt: `## Escaleras del edificio B

Puedes subir 1 o 2 escalones por paso. ¿De cuántas formas distintas subes \`n\` escalones?

\`Formas(1) = 1\`, \`Formas(2) = 2\` y \`Formas(n) = Formas(n - 1) + Formas(n - 2)\`.

Implementa \`static long Formas(int n)\` **recursivo con memoización** (arreglo \`long[]\`). Sin memoria, n = 50 haría miles de millones de llamadas y no terminaría a tiempo.

**Entrada:** \`n\` (1 ≤ n ≤ 80).

**Salida:** el número de formas.

**Ejemplo:** \`4\` → \`5\`.`,
    starterCode: `using System;

class Program
{
    static long[] memo;

    static long Formas(int n)
    {
        // TODO: casos base, memo y caso recursivo
        return 0;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        memo = new long[n + 1];
        Console.WriteLine(Formas(n));
    }
}`,
    solutionCode: `using System;

class Program
{
    static long[] memo;

    static long Formas(int n)
    {
        if (n <= 2)
        {
            return n;
        }
        if (memo[n] != 0)
        {
            return memo[n];
        }
        memo[n] = Formas(n - 1) + Formas(n - 2);
        return memo[n];
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        memo = new long[n + 1];
        Console.WriteLine(Formas(n));
    }
}`,
    hints: [
      "¿De cuántas formas subes 1 escalón? ¿Y 2?",
      "Antes de calcular, revisa si `memo[n]` ya tiene un valor distinto de 0.",
      "Guarda el resultado en `memo[n]` antes de regresarlo.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      { visible: true, stdin: "4\n", expectedStdout: "5\n" },
      { visible: false, stdin: "1\n", expectedStdout: "1\n" },
      { visible: false, stdin: "10\n", expectedStdout: "89\n" },
      { visible: false, stdin: "50\n", expectedStdout: "20365011074\n" },
    ],
  },
] satisfies PracticeExerciseDefinition[];
