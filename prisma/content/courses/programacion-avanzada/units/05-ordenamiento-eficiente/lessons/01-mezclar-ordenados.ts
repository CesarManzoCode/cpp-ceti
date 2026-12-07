import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "mezclar-ordenados",
  title: "Mezclar dos listas ordenadas",
  description:
    "Une dos arreglos ya ordenados en uno solo en tiempo lineal: la pieza clave de merge sort.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Dos filas ordenadas, una sola fila

Tienes dos listas de calificaciones ya ordenadas. Para unirlas en orden no hace falta reordenar todo:

1. Pon un índice \`i\` al inicio de A y otro \`j\` al inicio de B.
2. Compara \`A[i]\` con \`B[j]\` y copia el menor; avanza ese índice.
3. Cuando una lista se acaba, copia el resto de la otra.

Cada elemento se copia una vez: **O(n + m)**. Con \`<=\` (tomar de A en un empate) la mezcla es **estable**: los iguales conservan su orden original.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static int[] Mezclar(int[] a, int[] b)
    {
        int[] r = new int[a.Length + b.Length];
        int i = 0, j = 0, k = 0;
        while (i < a.Length && j < b.Length)
        {
            if (a[i] <= b[j]) r[k++] = a[i++];
            else r[k++] = b[j++];
        }
        while (i < a.Length) r[k++] = a[i++];
        while (j < b.Length) r[k++] = b[j++];
        return r;
    }

    static void Main()
    {
        int[] a = { 1, 4, 9 };
        int[] b = { 2, 3, 10 };
        Console.WriteLine(string.Join(" ", Mezclar(a, b)));
    }
}`,
      explanation:
        "`r[k++] = a[i++]` copia y avanza ambos índices en una línea. Los dos ciclos finales copian lo que sobra; sólo uno de ellos llega a ejecutarse.",
      runnable: true,
      expectedOutput: `1 2 3 4 9 10`,
    },
    {
      type: "quiz",
      question: "Mezclas una lista de 1,000 elementos con otra de 1,000. ¿Cuántas copias al arreglo resultado se hacen?",
      options: ["1,000", "2,000", "1,000,000", "Depende de los valores"],
      correctIndex: 1,
      feedbackPerOption: [
        "Hay que copiar los elementos de AMBAS listas.",
        "",
        "Eso sería comparar todos contra todos: O(n²).",
        "Las comparaciones pueden variar, pero cada elemento se copia exactamente una vez.",
      ],
      explanation: "Cada uno de los 2,000 elementos se copia exactamente una vez: O(n + m).",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la mezcla: el hueco 0 es la condición para seguir comparando (quedan elementos en ambas) y el hueco 1 es el operador que hace la mezcla estable.",
      template: `while ({{0}})
{
    if (a[i] {{1}} b[j]) r[k++] = a[i++];
    else r[k++] = b[j++];
}`,
      blanks: [{ answer: "i < a.Length && j < b.Length" }, { answer: "<=" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Unir dos grupos ordenados

Los grupos 3A y 3B entregaron sus promedios ya ordenados de menor a mayor. Mézclalos en una sola lista ordenada **sin usar** \`Array.Sort\`, LINQ ni \`List.Sort\`, y cuenta las comparaciones \`a[i] <= b[j]\` que hiciste (una por vuelta del ciclo principal).

**Entrada**
- Línea 1: \`n\` (n ≥ 1). Línea 2: \`n\` enteros ordenados.
- Línea 3: \`m\` (m ≥ 1). Línea 4: \`m\` enteros ordenados.

**Salida**
\`\`\`
Mezcla: <valores separados por espacio>
Comparaciones: <conteo>
\`\`\``,
        starterCode: `using System;

class Program
{
    static int comparaciones = 0;

    static int[] Leer()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] r = new int[n];
        for (int i = 0; i < n; i++) r[i] = int.Parse(partes[i]);
        return r;
    }

    static int[] Mezclar(int[] a, int[] b)
    {
        int[] r = new int[a.Length + b.Length];
        // TODO
        return r;
    }

    static void Main()
    {
        int[] a = Leer();
        int[] b = Leer();
        int[] r = Mezclar(a, b);
        Console.WriteLine("Mezcla: " + string.Join(" ", r));
        Console.WriteLine("Comparaciones: " + comparaciones);
    }
}`,
        solutionCode: `using System;

class Program
{
    static int comparaciones = 0;

    static int[] Leer()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] r = new int[n];
        for (int i = 0; i < n; i++) r[i] = int.Parse(partes[i]);
        return r;
    }

    static int[] Mezclar(int[] a, int[] b)
    {
        int[] r = new int[a.Length + b.Length];
        int i = 0;
        int j = 0;
        int k = 0;
        while (i < a.Length && j < b.Length)
        {
            comparaciones++;
            if (a[i] <= b[j])
            {
                r[k++] = a[i++];
            }
            else
            {
                r[k++] = b[j++];
            }
        }
        while (i < a.Length)
        {
            r[k++] = a[i++];
        }
        while (j < b.Length)
        {
            r[k++] = b[j++];
        }
        return r;
    }

    static void Main()
    {
        int[] a = Leer();
        int[] b = Leer();
        int[] r = Mezclar(a, b);
        Console.WriteLine("Mezcla: " + string.Join(" ", r));
        Console.WriteLine("Comparaciones: " + comparaciones);
    }
}`,
        hints: [
          "¿Qué haces cuando una de las dos listas ya se terminó?",
          "Cuenta la comparación dentro del `while` principal, antes del `if`.",
          "Los sobrantes se copian sin comparar.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            visible: true,
            stdin: "3\n1 4 9\n3\n2 3 10\n",
            expectedStdout: "Mezcla: 1 2 3 4 9 10\nComparaciones: 5\n",
          },
          {
            visible: false,
            stdin: "1\n5\n4\n1 2 3 4\n",
            expectedStdout: "Mezcla: 1 2 3 4 5\nComparaciones: 4\n",
          },
          {
            visible: false,
            stdin: "3\n2 2 2\n2\n2 2\n",
            expectedStdout: "Mezcla: 2 2 2 2 2\nComparaciones: 3\n",
          },
          {
            visible: false,
            stdin: "2\n-5 0\n3\n-7 -1 8\n",
            expectedStdout: "Mezcla: -7 -5 -1 0 8\nComparaciones: 4\n",
          },
        ],
      },
    },
  ],
});
