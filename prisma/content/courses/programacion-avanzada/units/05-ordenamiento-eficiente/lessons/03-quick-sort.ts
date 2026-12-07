import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "quick-sort",
  title: "Quick sort y la partición",
  description:
    "Elige un pivote, acomoda los menores a su izquierda y los mayores a su derecha, y repite en cada lado.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Un pivote en su lugar definitivo

**Partición de Lomuto** sobre \`a[inicio..fin]\` con pivote \`a[fin]\`:

\`\`\`
i = inicio - 1
para j de inicio a fin - 1:
    si a[j] <= pivote: i++, intercambia a[i] y a[j]
intercambia a[i + 1] y a[fin]   → el pivote queda en i + 1
\`\`\`

Después, el pivote ya está en su posición final. Ordena recursivamente la parte izquierda y la derecha.

- Promedio: **O(n log n)**, y en la práctica es muy rápido.
- Peor caso: **O(n²)**, cuando el pivote siempre es el mayor o el menor (p. ej. un arreglo ya ordenado con pivote al final).`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static int Particionar(int[] a, int inicio, int fin)
    {
        int pivote = a[fin];
        int i = inicio - 1;
        for (int j = inicio; j < fin; j++)
        {
            if (a[j] <= pivote)
            {
                i++;
                int t = a[i]; a[i] = a[j]; a[j] = t;
            }
        }
        int tmp = a[i + 1]; a[i + 1] = a[fin]; a[fin] = tmp;
        return i + 1;
    }

    static void Main()
    {
        int[] a = { 8, 1, 6, 3, 5 };
        int p = Particionar(a, 0, a.Length - 1);
        Console.WriteLine("Pivote en: " + p);
        Console.WriteLine(string.Join(" ", a));
    }
}`,
      explanation:
        "Pivote 5. Los menores o iguales (1 y 3) se van acomodando al inicio: [1 8 6 3 5] → [1 3 6 8 5]. Al final el 5 se intercambia con a[2]: [1 3 5 8 6]. A su izquierda todo es ≤ 5 y a su derecha todo es > 5.",
      runnable: true,
      expectedOutput: `Pivote en: 2
1 3 5 8 6`,
    },
    {
      type: "quiz",
      question:
        "Con la partición de Lomuto (pivote = último), ¿qué entrada provoca el peor caso de quick sort?",
      options: [
        "Un arreglo revuelto al azar",
        "Un arreglo que ya está ordenado",
        "Un arreglo con valores negativos",
        "Un arreglo de tamaño par",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Al azar el pivote suele partir en dos lados razonables: O(n log n).",
        "",
        "El signo de los valores no importa.",
        "El tamaño par o impar no cambia el reparto.",
      ],
      explanation:
        "Si ya está ordenado, el pivote siempre es el mayor: un lado queda vacío y el otro con n − 1. Son n niveles: O(n²).",
    },
    {
      type: "matching",
      prompt: "Relaciona cada paso de quick sort con lo que logra.",
      pairs: [
        { left: "Elegir a[fin] como pivote", right: "Fijar el valor de referencia" },
        { left: "Intercambiar a[i] y a[j] cuando a[j] <= pivote", right: "Juntar los menores al inicio" },
        { left: "Intercambiar a[i + 1] y a[fin]", right: "Poner el pivote en su lugar final" },
        { left: "Llamar recursivamente a cada lado", right: "Ordenar lo que falta" },
      ],
    },
    {
      type: "fill_blank",
      prompt:
        "Completa `QuickSort`: el hueco 0 es la condición para seguir (el rango tiene al menos 2 elementos) y los huecos 1 y 2 son los extremos de las llamadas recursivas, sin incluir al pivote.",
      template: `static void QuickSort(int[] a, int inicio, int fin)
{
    if ({{0}})
    {
        int p = Particionar(a, inicio, fin);
        QuickSort(a, inicio, {{1}});
        QuickSort(a, {{2}}, fin);
    }
}`,
      blanks: [{ answer: "inicio < fin" }, { answer: "p - 1" }, { answer: "p + 1" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Ordenar con quick sort

Implementa \`Particionar\` (Lomuto, pivote = último elemento del rango, condición \`a[j] <= pivote\`) y \`QuickSort\` recursivo. Sin \`Array.Sort\` ni LINQ.

Haz primero UNA partición sobre todo el arreglo e imprime cómo quedó; después ordena la parte izquierda y la derecha con \`QuickSort\`.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` enteros.

**Salida**
\`\`\`
Primera pasada: <arreglo tras la primera partición>
Pivote en: <índice final del pivote>
Ordenado: <arreglo ordenado>
\`\`\``,
        starterCode: `using System;

class Program
{
    static int Particionar(int[] a, int inicio, int fin)
    {
        // TODO: Lomuto
        return inicio;
    }

    static void QuickSort(int[] a, int inicio, int fin)
    {
        // TODO
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = int.Parse(partes[i]);

        int p = Particionar(a, 0, n - 1);
        Console.WriteLine("Primera pasada: " + string.Join(" ", a));
        Console.WriteLine("Pivote en: " + p);
        QuickSort(a, 0, p - 1);
        QuickSort(a, p + 1, n - 1);
        Console.WriteLine("Ordenado: " + string.Join(" ", a));
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Intercambiar(int[] a, int x, int y)
    {
        int t = a[x];
        a[x] = a[y];
        a[y] = t;
    }

    static int Particionar(int[] a, int inicio, int fin)
    {
        int pivote = a[fin];
        int i = inicio - 1;
        for (int j = inicio; j < fin; j++)
        {
            if (a[j] <= pivote)
            {
                i++;
                Intercambiar(a, i, j);
            }
        }
        Intercambiar(a, i + 1, fin);
        return i + 1;
    }

    static void QuickSort(int[] a, int inicio, int fin)
    {
        if (inicio < fin)
        {
            int p = Particionar(a, inicio, fin);
            QuickSort(a, inicio, p - 1);
            QuickSort(a, p + 1, fin);
        }
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = int.Parse(partes[i]);

        int p = Particionar(a, 0, n - 1);
        Console.WriteLine("Primera pasada: " + string.Join(" ", a));
        Console.WriteLine("Pivote en: " + p);
        QuickSort(a, 0, p - 1);
        QuickSort(a, p + 1, n - 1);
        Console.WriteLine("Ordenado: " + string.Join(" ", a));
    }
}`,
        hints: [
          "¿Qué representa `i` durante la partición?",
          "`i` marca el final de la zona de los menores o iguales al pivote; empieza en `inicio - 1`.",
          "El caso base de `QuickSort` es un rango con menos de 2 elementos (`inicio >= fin`).",
        ],
        difficulty: "hard",
        xpReward: 35,
        testCases: [
          {
            visible: true,
            stdin: "6\n7 2 9 4 3 5\n",
            expectedStdout: "Primera pasada: 2 4 3 5 9 7\nPivote en: 3\nOrdenado: 2 3 4 5 7 9\n",
          },
          {
            visible: false,
            stdin: "1\n4\n",
            expectedStdout: "Primera pasada: 4\nPivote en: 0\nOrdenado: 4\n",
          },
          {
            visible: false,
            stdin: "5\n1 2 3 4 5\n",
            expectedStdout: "Primera pasada: 1 2 3 4 5\nPivote en: 4\nOrdenado: 1 2 3 4 5\n",
            description: "Ya ordenado: pivote al final",
          },
          {
            visible: false,
            stdin: "5\n9 8 7 6 1\n",
            expectedStdout: "Primera pasada: 1 8 7 6 9\nPivote en: 0\nOrdenado: 1 6 7 8 9\n",
            description: "Pivote es el menor",
          },
          {
            visible: false,
            stdin: "4\n3 3 3 3\n",
            expectedStdout: "Primera pasada: 3 3 3 3\nPivote en: 3\nOrdenado: 3 3 3 3\n",
            description: "Todos iguales",
          },
        ],
      },
    },
  ],
});
