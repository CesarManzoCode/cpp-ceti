import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "heap-sort",
  title: "Heap sort",
  description:
    "Convierte el arreglo en un max-heap desde abajo y extrae el máximo al final una y otra vez: O(n log n) sin memoria extra.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Ordenar dentro del mismo arreglo

**Fase 1 — construir el heap (heapify):** los nodos de \`n/2\` en adelante son hojas. Aplica \`Bajar\` a los índices \`n/2 − 1, n/2 − 2, …, 0\` (de abajo hacia arriba). Cuesta O(n).

**Fase 2 — ordenar:** para \`fin = n − 1\` hasta 1:
1. Intercambia \`a[0]\` (el máximo) con \`a[fin]\`: el máximo queda en su lugar definitivo.
2. Aplica \`Bajar(0)\` considerando sólo las posiciones \`0..fin − 1\`.

Total: **O(n log n)** en todos los casos y sin arreglo auxiliar. No es estable.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Bajar(int[] a, int i, int tam)
    {
        while (true)
        {
            int izq = 2 * i + 1, der = 2 * i + 2, mayor = i;
            if (izq < tam && a[izq] > a[mayor]) mayor = izq;
            if (der < tam && a[der] > a[mayor]) mayor = der;
            if (mayor == i) return;
            int t = a[i]; a[i] = a[mayor]; a[mayor] = t;
            i = mayor;
        }
    }

    static void Main()
    {
        int[] a = { 1, 2, 3 };
        for (int i = a.Length / 2 - 1; i >= 0; i--)
        {
            Bajar(a, i, a.Length);
        }
        Console.WriteLine("Heap: " + string.Join(" ", a));
    }
}`,
      explanation:
        "Con n = 3 sólo el índice 0 tiene hijos (2 y 3); el mayor es el 3 y sube: [3, 2, 1]. `Bajar` recibe el tamaño para poder ignorar la zona ya ordenada en la fase 2.",
      runnable: true,
      expectedOutput: `Heap: 3 2 1`,
    },
    {
      type: "quiz",
      question: "¿Por qué la construcción del heap empieza en el índice `n/2 − 1` y no en `n − 1`?",
      options: [
        "Por costumbre",
        "Porque los índices desde n/2 son hojas: ya cumplen la propiedad",
        "Porque la segunda mitad del arreglo no se ordena",
        "Para que sea estable",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Hay una razón concreta: esas posiciones no tienen hijos.",
        "",
        "Toda la segunda mitad sí se ordena en la fase 2.",
        "Heap sort no es estable.",
      ],
      explanation: "Un nodo sin hijos es un heap de un elemento: no hay nada que bajar.",
    },
    {
      type: "code_completion",
      prompt: "Ordena las líneas de la fase de ordenamiento de heap sort.",
      lines: [
        "for (int fin = n - 1; fin > 0; fin--)",
        "{",
        "    int t = a[0]; a[0] = a[fin]; a[fin] = t;",
        "    Bajar(a, 0, fin);",
        "}",
      ],
      explanation:
        "Primero el máximo va a su lugar final y después se repara el heap, que ahora mide `fin`.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la construcción del heap: el hueco 0 es el primer índice con hijos y el hueco 1 la llamada que lo repara.",
      template: `for (int i = {{0}}; i >= 0; i--)
{
    {{1}};
}`,
      blanks: [{ answer: "n / 2 - 1" }, { answer: "Bajar(a, i, n)" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Ordenar inscripciones con heap sort

Implementa \`static void Bajar(int[] a, int i, int tam)\` y \`static void HeapSort(int[] a)\`. Sin \`Array.Sort\`, LINQ ni colecciones.

Construye el heap aplicando \`Bajar\` desde \`n/2 − 1\` hasta 0 e imprime el arreglo; después termina el ordenamiento y vuelve a imprimirlo. Al bajar, elige el hijo mayor con \`>\` estricto.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` enteros.

**Salida**
\`\`\`
Heap: <arreglo tras construir el heap>
Ordenado: <arreglo ascendente>
\`\`\``,
        starterCode: `using System;

class Program
{
    static void Bajar(int[] a, int i, int tam)
    {
        // TODO
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = int.Parse(partes[i]);

        // TODO: fase 1
        Console.WriteLine("Heap: " + string.Join(" ", a));
        // TODO: fase 2
        Console.WriteLine("Ordenado: " + string.Join(" ", a));
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Bajar(int[] a, int i, int tam)
    {
        while (true)
        {
            int izq = 2 * i + 1;
            int der = 2 * i + 2;
            int mayor = i;
            if (izq < tam && a[izq] > a[mayor]) mayor = izq;
            if (der < tam && a[der] > a[mayor]) mayor = der;
            if (mayor == i)
            {
                return;
            }
            int t = a[i];
            a[i] = a[mayor];
            a[mayor] = t;
            i = mayor;
        }
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = int.Parse(partes[i]);

        for (int i = n / 2 - 1; i >= 0; i--)
        {
            Bajar(a, i, n);
        }
        Console.WriteLine("Heap: " + string.Join(" ", a));

        for (int fin = n - 1; fin > 0; fin--)
        {
            int t = a[0];
            a[0] = a[fin];
            a[fin] = t;
            Bajar(a, 0, fin);
        }
        Console.WriteLine("Ordenado: " + string.Join(" ", a));
    }
}`,
        hints: [
          "¿Qué índices del arreglo son hojas y no necesitan bajar?",
          "La fase 1 recorre de `n / 2 - 1` hacia 0, llamando `Bajar(a, i, n)`.",
          "En la fase 2 el tamaño del heap es `fin`: lo que está de `fin` en adelante ya está ordenado.",
        ],
        difficulty: "hard",
        xpReward: 34,
        testCases: [
          {
            visible: true,
            stdin: "6\n4 10 3 5 1 2\n",
            expectedStdout: "Heap: 10 5 3 4 1 2\nOrdenado: 1 2 3 4 5 10\n",
          },
          { visible: false, stdin: "1\n7\n", expectedStdout: "Heap: 7\nOrdenado: 7\n" },
          {
            visible: false,
            stdin: "4\n1 2 3 4\n",
            expectedStdout: "Heap: 4 2 3 1\nOrdenado: 1 2 3 4\n",
          },
          {
            visible: false,
            stdin: "5\n3 3 1 3 2\n",
            expectedStdout: "Heap: 3 3 1 3 2\nOrdenado: 1 2 3 3 3\n",
          },
        ],
      },
    },
  ],
});
