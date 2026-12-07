import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "pa1-conteo-ciclos",
    title: "Conteo de ciclos especiales",
    description:
      "Simula un ciclo triangular y uno que duplica su contador, y cuenta sus vueltas.",
    prompt: `## Conteo de ciclos especiales

Lee \`n\` (1 ≤ n ≤ 2000) y cuenta, **simulando los ciclos**, cuántas veces se ejecuta el cuerpo de:

1. \`for (i = 0; i < n; i++) for (j = 0; j < i; j++)\` (triangular).
2. \`for (i = 1; i < n; i *= 2)\` (duplicando).

**Salida**
\`\`\`
Triangular: <conteo 1>
Duplicando: <conteo 2>
\`\`\`

**Ejemplo:** con \`5\` imprime \`Triangular: 10\` y \`Duplicando: 3\`.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int triangular = 0;
        int duplicando = 0;

        // TODO: simula ambos ciclos

        Console.WriteLine("Triangular: " + triangular);
        Console.WriteLine("Duplicando: " + duplicando);
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int triangular = 0;
        int duplicando = 0;

        for (int i = 0; i < n; i++)
        {
            for (int j = 0; j < i; j++)
            {
                triangular++;
            }
        }

        for (int i = 1; i < n; i *= 2)
        {
            duplicando++;
        }

        Console.WriteLine("Triangular: " + triangular);
        Console.WriteLine("Duplicando: " + duplicando);
    }
}`,
    hints: [
      "¿Cuántas vueltas da el ciclo interno cuando i vale 0? ¿Y cuando vale 3?",
      "El triangular suma 0 + 1 + 2 + … + (n − 1): sigue siendo O(n²).",
      "El ciclo que duplica es O(log n): con n = 16 los valores de i son 1, 2, 4 y 8.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      { visible: true, stdin: "5\n", expectedStdout: "Triangular: 10\nDuplicando: 3\n" },
      { visible: false, stdin: "1\n", expectedStdout: "Triangular: 0\nDuplicando: 0\n" },
      { visible: false, stdin: "16\n", expectedStdout: "Triangular: 120\nDuplicando: 4\n" },
      { visible: false, stdin: "17\n", expectedStdout: "Triangular: 136\nDuplicando: 5\n" },
    ],
  },
  {
    slug: "pa1-duplicados-fuerza-bruta",
    title: "Duplicados por fuerza bruta",
    description:
      "Detecta si hay folios repetidos comparando todos los pares y cuenta el trabajo hasta encontrarlo.",
    prompt: `## ¿Hay folios repetidos?

Revisa los pares \`(i, j)\` con \`i < j\` en este orden: \`i\` de 0 a n−1 y, para cada \`i\`, \`j\` de \`i + 1\` a n−1. Cuenta una comparación por par revisado y **detente en cuanto encuentres dos iguales**.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` folios enteros.

**Salida**
\`\`\`
Duplicado: <SI|NO>
Comparaciones: <conteo>
\`\`\`

**Ejemplo:** \`5\` y \`4 1 3 1 2\` → \`Duplicado: SI\` y \`Comparaciones: 6\`.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] folios = new int[n];
        for (int i = 0; i < n; i++)
        {
            folios[i] = int.Parse(partes[i]);
        }

        bool encontrado = false;
        int comparaciones = 0;
        // TODO: revisa los pares y detente al primer duplicado

        Console.WriteLine("Duplicado: " + (encontrado ? "SI" : "NO"));
        Console.WriteLine("Comparaciones: " + comparaciones);
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] folios = new int[n];
        for (int i = 0; i < n; i++)
        {
            folios[i] = int.Parse(partes[i]);
        }

        bool encontrado = false;
        int comparaciones = 0;
        for (int i = 0; i < n && !encontrado; i++)
        {
            for (int j = i + 1; j < n; j++)
            {
                comparaciones++;
                if (folios[i] == folios[j])
                {
                    encontrado = true;
                    break;
                }
            }
        }

        Console.WriteLine("Duplicado: " + (encontrado ? "SI" : "NO"));
        Console.WriteLine("Comparaciones: " + comparaciones);
    }
}`,
    hints: [
      "¿Cómo sales de DOS ciclos anidados cuando encuentras el duplicado?",
      "Un `break` sólo rompe el ciclo interno: agrega `!encontrado` a la condición del externo.",
      "Sin duplicados se revisan n(n−1)/2 pares.",
    ],
    difficulty: "medium",
    xpReward: 26,
    testCases: [
      {
        visible: true,
        stdin: "5\n4 1 3 1 2\n",
        expectedStdout: "Duplicado: SI\nComparaciones: 6\n",
      },
      { visible: false, stdin: "3\n1 2 3\n", expectedStdout: "Duplicado: NO\nComparaciones: 3\n" },
      { visible: false, stdin: "2\n7 7\n", expectedStdout: "Duplicado: SI\nComparaciones: 1\n" },
      { visible: false, stdin: "1\n9\n", expectedStdout: "Duplicado: NO\nComparaciones: 0\n" },
    ],
  },
  {
    slug: "pa1-sumas-por-rango",
    title: "Sumas por rango con prefijos",
    description:
      "Responde muchas consultas de suma en O(1) cada una precalculando sumas acumuladas.",
    prompt: `## Ventas por rango de días

Sumar el rango \`[a, b]\` con un ciclo cuesta O(n) por consulta. Precalcula un arreglo de **sumas prefijo** \`pref[i + 1] = pref[i] + ventas[i]\` y responde cada consulta como \`pref[b + 1] - pref[a]\`: O(1).

**Entrada**
- Línea 1: \`n\`. Línea 2: \`n\` enteros.
- Línea 3: \`q\` (número de consultas).
- Siguientes \`q\` líneas: \`a b\` (base 0, \`a ≤ b\`).

**Salida:** una línea por consulta con la suma.

**Ejemplo**
\`\`\`
5
3 1 4 1 5
3
0 4
1 3
2 2
\`\`\`
imprime \`14\`, \`6\` y \`4\`.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        long[] pref = new long[n + 1];
        // TODO: llena pref

        int q = int.Parse(Console.ReadLine());
        for (int k = 0; k < q; k++)
        {
            string[] consulta = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            int a = int.Parse(consulta[0]);
            int b = int.Parse(consulta[1]);
            // TODO: imprime la suma de a a b
        }
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        long[] pref = new long[n + 1];
        for (int i = 0; i < n; i++)
        {
            pref[i + 1] = pref[i] + int.Parse(partes[i]);
        }

        int q = int.Parse(Console.ReadLine());
        for (int k = 0; k < q; k++)
        {
            string[] consulta = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            int a = int.Parse(consulta[0]);
            int b = int.Parse(consulta[1]);
            Console.WriteLine(pref[b + 1] - pref[a]);
        }
    }
}`,
    hints: [
      "¿Qué guarda `pref[i]`? La suma de los primeros i elementos.",
      "La suma de a a b es todo hasta b menos todo antes de a.",
      "Fíjate en el desfase: `pref` tiene n + 1 posiciones y `pref[0]` vale 0.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        visible: true,
        stdin: "5\n3 1 4 1 5\n3\n0 4\n1 3\n2 2\n",
        expectedStdout: "14\n6\n4\n",
      },
      { visible: false, stdin: "1\n-7\n1\n0 0\n", expectedStdout: "-7\n" },
      {
        visible: false,
        stdin: "6\n10 20 30 40 50 60\n2\n2 5\n0 0\n",
        expectedStdout: "180\n10\n",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
