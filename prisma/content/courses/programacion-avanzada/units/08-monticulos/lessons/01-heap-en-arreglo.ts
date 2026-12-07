import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "heap-en-arreglo",
  title: "Un montículo guardado en un arreglo",
  description:
    "Representa un árbol binario completo en un arreglo y comprueba la propiedad de max-heap con las fórmulas de padre e hijos.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Un árbol sin nodos ni referencias

Un **montículo binario (heap)** es un árbol binario **completo** (se llena nivel por nivel, de izquierda a derecha) que cumple:

- **Max-heap:** cada padre es mayor o igual que sus hijos → el máximo está en la raíz.

Como el árbol es completo, se guarda en un arreglo sin huecos:

| Relación | Índice |
| --- | --- |
| Hijo izquierdo de i | 2i + 1 |
| Hijo derecho de i | 2i + 2 |
| Padre de i | (i − 1) / 2 |

\`[90, 15, 10, 7, 12, 2]\` es el árbol con raíz 90, hijos 15 y 10, y nietos 7, 12 (de 15) y 2 (de 10).`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int[] heap = { 90, 15, 10, 7, 12, 2 };
        int i = 1;
        Console.WriteLine("Hijos de " + heap[i] + ": " + heap[2 * i + 1] + " y " + heap[2 * i + 2]);
        int j = 5;
        Console.WriteLine("Padre de " + heap[j] + ": " + heap[(j - 1) / 2]);
    }
}`,
      explanation:
        "El 15 (índice 1) tiene hijos en 3 y 4: 7 y 12. El 2 (índice 5) tiene a su padre en (5 − 1) / 2 = 2: el 10. Sin referencias, sólo aritmética.",
      runnable: true,
      expectedOutput: `Hijos de 15: 7 y 12
Padre de 2: 10`,
    },
    {
      type: "quiz",
      question: "En un heap guardado en arreglo, ¿cuál es el índice del padre del elemento en la posición 8?",
      options: ["4", "3", "16", "7"],
      correctIndex: 1,
      feedbackPerOption: [
        "4 sería el padre de 9 o 10: revisa la fórmula (i − 1) / 2.",
        "",
        "16 y 17 son los HIJOS de 8 (2·8 + 1 = 17).",
        "Los índices vecinos no son padres.",
      ],
      explanation: "(8 − 1) / 2 = 7 / 2 = 3 con división entera. Los hijos de 3 son 7 y 8.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada índice (en un arreglo de 10 elementos) con su relación.",
      pairs: [
        { left: "Hijo izquierdo de 2", right: "5" },
        { left: "Hijo derecho de 2", right: "6" },
        { left: "Padre de 6", right: "2" },
        { left: "Padre de 1", right: "0" },
      ],
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la verificación de max-heap: el hueco 0 calcula el índice del padre de `i` y el hueco 1 es la condición que ROMPE la propiedad.",
      template: `for (int i = 1; i < n; i++)
{
    int padre = {{0}};
    if ({{1}}) return i;
}
return -1;`,
      blanks: [{ answer: "(i - 1) / 2" }, { answer: "a[padre] < a[i]" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿Es un max-heap?

Revisa los índices \`i = 1, 2, …, n − 1\` en orden y compara cada elemento con su padre \`(i − 1) / 2\`. Si algún padre es **menor** que su hijo, no es max-heap: reporta el **primer** índice \`i\` donde falla.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` enteros del arreglo.

**Salida:** \`Max-heap: SI\` o \`Max-heap: NO (falla en <i>)\`.`,
        starterCode: `using System;

class Program
{
    static int PrimeraFalla(int[] a)
    {
        // TODO: regresa el primer índice que rompe la propiedad, o -1
        return -1;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = int.Parse(partes[i]);

        int falla = PrimeraFalla(a);
        // TODO: imprime el resultado
    }
}`,
        solutionCode: `using System;

class Program
{
    static int PrimeraFalla(int[] a)
    {
        for (int i = 1; i < a.Length; i++)
        {
            int padre = (i - 1) / 2;
            if (a[padre] < a[i])
            {
                return i;
            }
        }
        return -1;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = int.Parse(partes[i]);

        int falla = PrimeraFalla(a);
        if (falla == -1)
        {
            Console.WriteLine("Max-heap: SI");
        }
        else
        {
            Console.WriteLine("Max-heap: NO (falla en " + falla + ")");
        }
    }
}`,
        hints: [
          "¿Desde qué índice tiene sentido preguntar por el padre?",
          "Cada elemento, salvo la raíz, tiene exactamente un padre: `(i - 1) / 2`.",
          "Los valores iguales no rompen la propiedad: falla sólo si el padre es estrictamente menor.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          { visible: true, stdin: "6\n90 15 10 7 12 2\n", expectedStdout: "Max-heap: SI\n" },
          { visible: false, stdin: "5\n9 4 7 5 1\n", expectedStdout: "Max-heap: NO (falla en 3)\n" },
          { visible: false, stdin: "1\n3\n", expectedStdout: "Max-heap: SI\n" },
          { visible: false, stdin: "3\n1 2 3\n", expectedStdout: "Max-heap: NO (falla en 1)\n" },
          { visible: false, stdin: "4\n5 5 5 5\n", expectedStdout: "Max-heap: SI\n" },
        ],
      },
    },
  ],
});
