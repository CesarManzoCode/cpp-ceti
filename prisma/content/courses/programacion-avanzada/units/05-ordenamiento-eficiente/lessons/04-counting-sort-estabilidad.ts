import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "counting-sort-estabilidad",
  title: "Counting sort, estabilidad y comparación de costos",
  description:
    "Ordena enteros de un rango pequeño en O(n + k) sin comparar, conserva el orden de los empates y elige el algoritmo adecuado.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Ordenar sin comparar

Si los valores son enteros en un rango chico (calificaciones 0–10, edades 0–120), cuenta cuántas veces aparece cada uno y reescribe en orden: **O(n + k)**, con k = tamaño del rango.

**Estabilidad:** un ordenamiento es *estable* si dos registros con la misma clave quedan en el mismo orden en que llegaron. Importa cuando ordenas por una clave y ya había un orden previo (p. ej. lista por apellido y luego por calificación).

Para un counting sort estable con registros:
1. \`conteo[c]\` = cuántos tienen la clave c.
2. \`inicio[c]\` = suma de los conteos de las claves menores (primera posición de la clave c).
3. Recorre la entrada **en orden** y coloca cada registro en \`inicio[c]++\`.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int[] datos = { 3, 1, 2, 3, 0 };
        int[] conteo = new int[4];
        foreach (int x in datos)
        {
            conteo[x]++;
        }

        int k = 0;
        for (int v = 0; v < conteo.Length; v++)
        {
            for (int c = 0; c < conteo[v]; c++)
            {
                datos[k++] = v;
            }
        }
        Console.WriteLine(string.Join(" ", datos));
    }
}`,
      explanation:
        "conteo queda [1, 1, 1, 2]: un 0, un 1, un 2 y dos 3. No se comparó ningún par de elementos. Esta versión sirve para números sueltos; con registros necesitas las posiciones `inicio` para no perder sus datos.",
      runnable: true,
      expectedOutput: `0 1 2 3 3`,
    },
    {
      type: "matching",
      prompt: "Relaciona cada algoritmo con su costo característico.",
      pairs: [
        { left: "Merge sort", right: "O(n log n) siempre, estable, usa memoria extra" },
        { left: "Quick sort", right: "O(n log n) promedio, O(n²) en el peor caso" },
        { left: "Counting sort", right: "O(n + k), sólo claves enteras en un rango" },
        { left: "Burbuja", right: "O(n²), sólo para datos muy pequeños" },
      ],
    },
    {
      type: "quiz",
      question:
        "Una lista de alumnos ya está en orden alfabético. La ordenas por calificación y quieres que, en cada calificación, sigan en orden alfabético. ¿Qué propiedad necesitas?",
      options: ["Que sea in-place", "Que sea estable", "Que sea recursivo", "Que sea O(n²)"],
      correctIndex: 1,
      feedbackPerOption: [
        "In-place habla de memoria extra, no del orden de los empates.",
        "",
        "La recursión no garantiza nada sobre los empates.",
        "El costo no tiene que ver con conservar el orden previo.",
      ],
      explanation:
        "Un ordenamiento estable respeta el orden previo entre registros con la misma clave.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el cálculo de posiciones: el hueco 0 es la primera posición de la calificación c y el hueco 1 coloca al alumno i y avanza esa posición.",
      template: `for (int c = 1; c <= 10; c++)
{
    inicio[c] = {{0}};
}
for (int i = 0; i < n; i++)
{
    int pos = {{1}};
    ordenados[pos] = alumnos[i];
}`,
      blanks: [{ answer: "inicio[c - 1] + conteo[c - 1]" }, { answer: "inicio[cal[i]]++" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Lista de calificaciones estable

Ordena a los alumnos por calificación ascendente con un **counting sort estable** (sin \`Array.Sort\`, LINQ ni comparaciones entre alumnos). Si dos alumnos tienen la misma calificación, conservan el orden en que llegaron.

**Entrada:** línea 1 \`n\` (n ≥ 1); luego \`n\` líneas \`nombre calificacion\`, con calificación entera de 0 a 10.

**Salida:** \`n\` líneas \`nombre calificacion\` ya ordenadas.`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] nombres = new string[n];
        int[] cal = new int[n];
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            nombres[i] = partes[0];
            cal[i] = int.Parse(partes[1]);
        }

        int[] conteo = new int[11];
        int[] inicio = new int[11];
        string[] nombresOrd = new string[n];
        int[] calOrd = new int[n];
        // TODO: cuenta, calcula posiciones y coloca en orden

        for (int i = 0; i < n; i++)
        {
            Console.WriteLine(nombresOrd[i] + " " + calOrd[i]);
        }
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] nombres = new string[n];
        int[] cal = new int[n];
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            nombres[i] = partes[0];
            cal[i] = int.Parse(partes[1]);
        }

        int[] conteo = new int[11];
        int[] inicio = new int[11];
        string[] nombresOrd = new string[n];
        int[] calOrd = new int[n];

        for (int i = 0; i < n; i++)
        {
            conteo[cal[i]]++;
        }
        for (int c = 1; c <= 10; c++)
        {
            inicio[c] = inicio[c - 1] + conteo[c - 1];
        }
        for (int i = 0; i < n; i++)
        {
            int pos = inicio[cal[i]]++;
            nombresOrd[pos] = nombres[i];
            calOrd[pos] = cal[i];
        }

        for (int i = 0; i < n; i++)
        {
            Console.WriteLine(nombresOrd[i] + " " + calOrd[i]);
        }
    }
}`,
        hints: [
          "¿En qué posición va el primer alumno con calificación 8 si hay 3 alumnos con calificación menor?",
          "`inicio[c]` es la suma de los conteos de todas las calificaciones menores que c.",
          "Recorre la entrada de principio a fin para que los empates conserven su orden.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            visible: true,
            stdin: "5\nAna 8\nBeto 6\nCarla 8\nDani 10\nEli 6\n",
            expectedStdout: "Beto 6\nEli 6\nAna 8\nCarla 8\nDani 10\n",
          },
          { visible: false, stdin: "1\nZoe 0\n", expectedStdout: "Zoe 0\n" },
          {
            visible: false,
            stdin: "4\nA 10\nB 10\nC 0\nD 10\n",
            expectedStdout: "C 0\nA 10\nB 10\nD 10\n",
            description: "Empates conservan su orden",
          },
        ],
      },
    },
  ],
});
