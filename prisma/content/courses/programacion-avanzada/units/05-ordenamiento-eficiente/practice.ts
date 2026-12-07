import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "pa1-merge-sort-descendente",
    title: "Merge sort descendente",
    description: "Adapta merge sort para ordenar de mayor a menor.",
    prompt: `## Ranking de ventas

Ordena las ventas de **mayor a menor** con merge sort recursivo. No uses \`Array.Sort\`, \`Array.Reverse\`, LINQ ni \`List.Sort\`.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` enteros.

**Salida:** los valores ordenados de mayor a menor, separados por un espacio.

**Ejemplo:** \`6\` y \`5 2 9 1 5 6\` → \`9 6 5 5 2 1\`.`,
    starterCode: `using System;

class Program
{
    static void MergeSort(int[] a, int inicio, int fin)
    {
        // TODO
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = int.Parse(partes[i]);
        MergeSort(a, 0, n);
        Console.WriteLine(string.Join(" ", a));
    }
}`,
    solutionCode: `using System;

class Program
{
    static void MergeSort(int[] a, int inicio, int fin)
    {
        if (fin - inicio <= 1)
        {
            return;
        }
        int medio = (inicio + fin) / 2;
        MergeSort(a, inicio, medio);
        MergeSort(a, medio, fin);

        int[] temp = new int[fin - inicio];
        int i = inicio;
        int j = medio;
        int k = 0;
        while (i < medio && j < fin)
        {
            if (a[i] >= a[j])
            {
                temp[k++] = a[i++];
            }
            else
            {
                temp[k++] = a[j++];
            }
        }
        while (i < medio) temp[k++] = a[i++];
        while (j < fin) temp[k++] = a[j++];
        for (int t = 0; t < temp.Length; t++)
        {
            a[inicio + t] = temp[t];
        }
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = int.Parse(partes[i]);
        MergeSort(a, 0, n);
        Console.WriteLine(string.Join(" ", a));
    }
}`,
    hints: [
      "¿Qué parte de merge sort decide el orden final: dividir o mezclar?",
      "Sólo cambia la comparación de la mezcla.",
      "Con `>=` tomas de la izquierda en los empates y el ordenamiento sigue siendo estable.",
    ],
    difficulty: "easy",
    xpReward: 24,
    testCases: [
      { visible: true, stdin: "6\n5 2 9 1 5 6\n", expectedStdout: "9 6 5 5 2 1\n" },
      { visible: false, stdin: "1\n3\n", expectedStdout: "3\n" },
      { visible: false, stdin: "5\n-1 -3 0 -3 2\n", expectedStdout: "2 0 -1 -3 -3\n" },
    ],
  },
  {
    slug: "pa1-quickselect",
    title: "El k-ésimo menor con quickselect",
    description: "Usa la partición de quick sort para encontrar un elemento sin ordenar todo el arreglo.",
    prompt: `## El k-ésimo tiempo más rápido

En una carrera del CETI quieren el k-ésimo mejor tiempo. Ordenar todo cuesta O(n log n); **quickselect** lo hace en O(n) promedio:

1. Particiona (Lomuto, pivote = último, \`a[j] <= pivote\`).
2. Si el pivote quedó en la posición \`k - 1\`, ésa es la respuesta.
3. Si no, continúa SÓLO en el lado donde está \`k - 1\`.

No uses \`Array.Sort\`, LINQ ni ordenes el arreglo completo.

**Entrada:** línea 1 \`n\`; línea 2 los \`n\` enteros; línea 3 \`k\` (1 ≤ k ≤ n).

**Salida:** el k-ésimo menor valor.`,
    starterCode: `using System;

class Program
{
    static int Particionar(int[] a, int inicio, int fin)
    {
        // TODO
        return inicio;
    }

    static int Seleccionar(int[] a, int inicio, int fin, int indice)
    {
        // TODO
        return a[inicio];
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = int.Parse(partes[i]);
        int k = int.Parse(Console.ReadLine());
        Console.WriteLine(Seleccionar(a, 0, n - 1, k - 1));
    }
}`,
    solutionCode: `using System;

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
                int t = a[i];
                a[i] = a[j];
                a[j] = t;
            }
        }
        int tmp = a[i + 1];
        a[i + 1] = a[fin];
        a[fin] = tmp;
        return i + 1;
    }

    static int Seleccionar(int[] a, int inicio, int fin, int indice)
    {
        if (inicio == fin)
        {
            return a[inicio];
        }
        int p = Particionar(a, inicio, fin);
        if (p == indice)
        {
            return a[p];
        }
        if (indice < p)
        {
            return Seleccionar(a, inicio, p - 1, indice);
        }
        return Seleccionar(a, p + 1, fin, indice);
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = int.Parse(partes[i]);
        int k = int.Parse(Console.ReadLine());
        Console.WriteLine(Seleccionar(a, 0, n - 1, k - 1));
    }
}`,
    hints: [
      "Después de particionar, ¿qué sabes de la posición final del pivote?",
      "Si `indice < p`, la respuesta está a la izquierda del pivote; si es mayor, a la derecha.",
      "A diferencia de quick sort, sólo haces UNA llamada recursiva.",
    ],
    difficulty: "hard",
    xpReward: 34,
    testCases: [
      { visible: true, stdin: "6\n7 2 9 4 3 5\n2\n", expectedStdout: "3\n" },
      { visible: false, stdin: "1\n5\n1\n", expectedStdout: "5\n" },
      { visible: false, stdin: "5\n4 4 1 4 2\n4\n", expectedStdout: "4\n" },
      { visible: false, stdin: "5\n10 -1 7 3 0\n5\n", expectedStdout: "10\n" },
    ],
  },
  {
    slug: "pa1-conteo-edades",
    title: "Frecuencia de edades con conteo",
    description: "Agrupa edades con un arreglo de conteo y repórtalas en orden sin ordenar por comparación.",
    prompt: `## Censo del plantel

Lee edades enteras de 0 a 120 y cuenta cuántas veces aparece cada una con un arreglo de conteo de 121 casillas (counting sort). No uses \`Array.Sort\`, LINQ ni \`Dictionary\`.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 las \`n\` edades.

**Salida:** una línea \`<edad>: <veces>\` por cada edad que aparece, de menor a mayor.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] conteo = new int[121];
        // TODO: cuenta e imprime
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] conteo = new int[121];
        for (int i = 0; i < n; i++)
        {
            conteo[int.Parse(partes[i])]++;
        }
        for (int edad = 0; edad <= 120; edad++)
        {
            if (conteo[edad] > 0)
            {
                Console.WriteLine(edad + ": " + conteo[edad]);
            }
        }
    }
}`,
    hints: [
      "¿Qué índice del arreglo de conteo corresponde a la edad 18?",
      "Recorre las 121 casillas en orden: así la salida ya sale ordenada.",
      "Imprime sólo las edades con conteo mayor que 0.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      { visible: true, stdin: "6\n18 17 18 20 17 18\n", expectedStdout: "17: 2\n18: 3\n20: 1\n" },
      { visible: false, stdin: "1\n0\n", expectedStdout: "0: 1\n" },
      { visible: false, stdin: "4\n120 0 120 5\n", expectedStdout: "0: 1\n5: 1\n120: 2\n" },
    ],
  },
] satisfies PracticeExerciseDefinition[];
