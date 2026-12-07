import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "merge-sort",
  title: "Merge sort: divide y vencerás",
  description:
    "Ordena partiendo el arreglo a la mitad, ordenando cada mitad recursivamente y mezclándolas: O(n log n) siempre.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Partir, ordenar, mezclar

\`\`\`
[5 2 4 1]
[5 2] [4 1]          ← partir a la mitad
[5][2] [4][1]        ← caso base: 1 elemento ya está ordenado
[2 5] [1 4]          ← mezclar
[1 2 4 5]            ← mezclar
\`\`\`

- Hay **log₂ n** niveles de división.
- En cada nivel, mezclar todo cuesta **O(n)**.
- Total: **O(n log n)** en el mejor, el promedio y el peor caso.

Comparado con burbuja (O(n²)): con 1,000,000 de datos son ~20 millones de pasos contra ~10¹².`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void MergeSort(int[] a, int inicio, int fin)
    {
        if (fin - inicio <= 1) return;
        int medio = (inicio + fin) / 2;
        MergeSort(a, inicio, medio);
        MergeSort(a, medio, fin);

        int[] temp = new int[fin - inicio];
        int i = inicio, j = medio, k = 0;
        while (i < medio && j < fin)
        {
            if (a[i] <= a[j]) temp[k++] = a[i++];
            else temp[k++] = a[j++];
        }
        while (i < medio) temp[k++] = a[i++];
        while (j < fin) temp[k++] = a[j++];
        for (int t = 0; t < temp.Length; t++) a[inicio + t] = temp[t];
    }

    static void Main()
    {
        int[] datos = { 5, 2, 4, 1 };
        MergeSort(datos, 0, datos.Length);
        Console.WriteLine(string.Join(" ", datos));
    }
}`,
      explanation:
        "El rango es medio abierto `[inicio, fin)`: un rango con 0 o 1 elementos es el caso base. La mezcla usa un arreglo temporal y luego copia de regreso.",
      runnable: true,
      expectedOutput: `1 2 4 5`,
    },
    {
      type: "quiz",
      question: "¿Por qué merge sort hace O(n log n) operaciones?",
      options: [
        "Porque compara cada elemento con todos los demás",
        "Porque hay log n niveles de división y en cada nivel la mezcla cuesta O(n)",
        "Porque usa recursión",
        "Porque sólo funciona con arreglos ya ordenados",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Eso describe un algoritmo O(n²).",
        "",
        "La recursión por sí sola no determina el costo: Fibonacci ingenuo también es recursivo y es exponencial.",
        "Funciona con cualquier arreglo.",
      ],
      explanation: "log₂ n niveles × O(n) por nivel = O(n log n).",
    },
    {
      type: "code_completion",
      prompt: "Ordena las líneas de la parte recursiva de `MergeSort`.",
      lines: [
        "if (fin - inicio <= 1) return;",
        "int medio = (inicio + fin) / 2;",
        "MergeSort(a, inicio, medio);",
        "MergeSort(a, medio, fin);",
        "Mezclar(a, inicio, medio, fin);",
      ],
      explanation: "Caso base, punto medio, ordenar cada mitad y al final mezclarlas.",
    },
    {
      type: "fill_blank",
      prompt:
        "Cuenta inversiones al mezclar: cuando `a[j]` (de la mitad derecha) es menor que `a[i]`, es menor que TODOS los que quedan en la izquierda. Escribe cuántos son.",
      template: `else
{
    inversiones += {{0}};
    temp[k++] = a[j++];
}`,
      blanks: [{ answer: "medio - i" }],
      explanation:
        "En la mitad izquierda quedan los índices i, i + 1, …, medio − 1: son `medio - i` elementos mayores que a[j].",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Qué tan desordenada está la lista

Una **inversión** es un par \`i < j\` con \`a[i] > a[j]\`. Ordena el arreglo con **merge sort** (sin \`Array.Sort\` ni LINQ) y, al mezclar, cuenta las inversiones: cada vez que tomes un elemento de la mitad derecha, suma cuántos quedan en la izquierda. En un empate toma de la izquierda.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` enteros.

**Salida**
\`\`\`
Ordenado: <valores separados por espacio>
Inversiones: <conteo>
\`\`\``,
        starterCode: `using System;

class Program
{
    static long inversiones = 0;

    static void MergeSort(int[] a, int inicio, int fin)
    {
        // TODO: caso base, dividir y mezclar contando inversiones
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = int.Parse(partes[i]);

        MergeSort(a, 0, n);
        Console.WriteLine("Ordenado: " + string.Join(" ", a));
        Console.WriteLine("Inversiones: " + inversiones);
    }
}`,
        solutionCode: `using System;

class Program
{
    static long inversiones = 0;

    static void Mezclar(int[] a, int inicio, int medio, int fin)
    {
        int[] temp = new int[fin - inicio];
        int i = inicio;
        int j = medio;
        int k = 0;
        while (i < medio && j < fin)
        {
            if (a[i] <= a[j])
            {
                temp[k++] = a[i++];
            }
            else
            {
                inversiones += medio - i;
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

    static void MergeSort(int[] a, int inicio, int fin)
    {
        if (fin - inicio <= 1)
        {
            return;
        }
        int medio = (inicio + fin) / 2;
        MergeSort(a, inicio, medio);
        MergeSort(a, medio, fin);
        Mezclar(a, inicio, medio, fin);
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = int.Parse(partes[i]);

        MergeSort(a, 0, n);
        Console.WriteLine("Ordenado: " + string.Join(" ", a));
        Console.WriteLine("Inversiones: " + inversiones);
    }
}`,
        hints: [
          "¿Cuál es el tamaño de rango que ya está ordenado sin hacer nada?",
          "Separa la mezcla en su propio método `Mezclar(a, inicio, medio, fin)`.",
          "Al tomar de la derecha suma `medio - i`; con `<=` los iguales no cuentan como inversión.",
        ],
        difficulty: "hard",
        xpReward: 35,
        testCases: [
          {
            visible: true,
            stdin: "5\n2 4 1 3 5\n",
            expectedStdout: "Ordenado: 1 2 3 4 5\nInversiones: 3\n",
          },
          {
            visible: false,
            stdin: "4\n4 3 2 1\n",
            expectedStdout: "Ordenado: 1 2 3 4\nInversiones: 6\n",
            description: "Al revés",
          },
          {
            visible: false,
            stdin: "3\n1 1 1\n",
            expectedStdout: "Ordenado: 1 1 1\nInversiones: 0\n",
            description: "Iguales",
          },
          {
            visible: false,
            stdin: "1\n8\n",
            expectedStdout: "Ordenado: 8\nInversiones: 0\n",
          },
          {
            visible: false,
            stdin: "6\n3 -1 2 -1 0 5\n",
            expectedStdout: "Ordenado: -1 -1 0 2 3 5\nInversiones: 6\n",
          },
        ],
      },
    },
  ],
});
