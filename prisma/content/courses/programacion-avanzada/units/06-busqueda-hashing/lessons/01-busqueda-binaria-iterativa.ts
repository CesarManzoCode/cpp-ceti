import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "busqueda-binaria-iterativa",
  title: "Búsqueda binaria iterativa",
  description:
    "En un arreglo ordenado, descarta la mitad de los candidatos en cada paso: O(log n).",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Partir a la mitad en cada paso

Si el arreglo está **ordenado**, mira el elemento del centro:

- Si es el buscado → listo.
- Si es menor → el buscado sólo puede estar a la derecha: \`izq = medio + 1\`.
- Si es mayor → sólo puede estar a la izquierda: \`der = medio - 1\`.

Repite mientras \`izq <= der\`. Con 1,000,000 de matrículas bastan unos **20 pasos**, contra hasta 1,000,000 de la búsqueda lineal.

⚠️ Sólo funciona si los datos están ordenados.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int[] a = { 2, 5, 8, 12, 16, 23, 38 };
        int x = 16;
        int izq = 0, der = a.Length - 1;
        int pasos = 0, posicion = -1;

        while (izq <= der)
        {
            pasos++;
            int medio = (izq + der) / 2;
            if (a[medio] == x) { posicion = medio; break; }
            if (a[medio] < x) izq = medio + 1;
            else der = medio - 1;
        }

        Console.WriteLine("Posición: " + posicion);
        Console.WriteLine("Pasos: " + pasos);
    }
}`,
      explanation:
        "Paso 1: medio = 3 (12 < 16) → izq = 4. Paso 2: medio = 5 (23 > 16) → der = 4. Paso 3: medio = 4 → encontrado.",
      runnable: true,
      expectedOutput: `Posición: 4
Pasos: 3`,
    },
    {
      type: "quiz",
      question: "¿Cuántos pasos necesita, como máximo, la búsqueda binaria en 1,024 elementos?",
      options: ["10 u 11", "32", "512", "1,024"],
      correctIndex: 0,
      feedbackPerOption: [
        "",
        "√1024 = 32, pero la binaria divide entre 2, no saca raíz.",
        "Eso sería revisar la mitad de forma lineal.",
        "Eso es la búsqueda lineal en su peor caso.",
      ],
      explanation:
        "log₂ 1024 = 10: tras unas 10 divisiones queda un solo candidato (y a lo más un paso más para confirmarlo).",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: el hueco 0 es la condición del ciclo, el hueco 1 el nuevo `izq` cuando el centro es menor y el hueco 2 el nuevo `der` cuando es mayor.",
      template: `while ({{0}})
{
    int medio = (izq + der) / 2;
    if (a[medio] == x) return medio;
    if (a[medio] < x) izq = {{1}};
    else der = {{2}};
}
return -1;`,
      blanks: [{ answer: "izq <= der" }, { answer: "medio + 1" }, { answer: "medio - 1" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Buscador de matrículas

Implementa la búsqueda binaria **iterativa** (sin \`Array.BinarySearch\`, \`IndexOf\` ni LINQ) y cuenta los pasos: uno por cada vuelta del ciclo. Usa \`medio = (izq + der) / 2\`.

**Entrada:** línea 1 \`n\`; línea 2 los \`n\` enteros **ordenados y sin repetir**; línea 3 el valor buscado.

**Salida**
\`\`\`
Posición: <índice o -1>
Pasos: <vueltas del ciclo>
\`\`\``,
        starterCode: `using System;

class Program
{
    static int pasos = 0;

    static int BusquedaBinaria(int[] a, int x)
    {
        // TODO
        return -1;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = int.Parse(partes[i]);
        int x = int.Parse(Console.ReadLine());

        int posicion = BusquedaBinaria(a, x);
        Console.WriteLine("Posición: " + posicion);
        Console.WriteLine("Pasos: " + pasos);
    }
}`,
        solutionCode: `using System;

class Program
{
    static int pasos = 0;

    static int BusquedaBinaria(int[] a, int x)
    {
        int izq = 0;
        int der = a.Length - 1;
        while (izq <= der)
        {
            pasos++;
            int medio = (izq + der) / 2;
            if (a[medio] == x)
            {
                return medio;
            }
            if (a[medio] < x)
            {
                izq = medio + 1;
            }
            else
            {
                der = medio - 1;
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
        int x = int.Parse(Console.ReadLine());

        int posicion = BusquedaBinaria(a, x);
        Console.WriteLine("Posición: " + posicion);
        Console.WriteLine("Pasos: " + pasos);
    }
}`,
        hints: [
          "¿Qué valores iniciales tienen `izq` y `der`?",
          "Cuenta el paso al inicio de cada vuelta, antes de comparar.",
          "Si el ciclo termina sin encontrarlo, regresa -1.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            visible: true,
            stdin: "7\n2 5 8 12 16 23 38\n23\n",
            expectedStdout: "Posición: 5\nPasos: 2\n",
          },
          {
            visible: false,
            stdin: "7\n2 5 8 12 16 23 38\n4\n",
            expectedStdout: "Posición: -1\nPasos: 3\n",
            description: "No está",
          },
          { visible: false, stdin: "1\n10\n10\n", expectedStdout: "Posición: 0\nPasos: 1\n" },
          {
            visible: false,
            stdin: "8\n1 2 3 4 5 6 7 8\n8\n",
            expectedStdout: "Posición: 7\nPasos: 4\n",
            description: "Último elemento",
          },
        ],
      },
    },
  ],
});
