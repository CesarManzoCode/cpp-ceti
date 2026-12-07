import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "busqueda-binaria-recursiva",
  title: "Búsqueda binaria recursiva y repetidos",
  description:
    "Expresa la búsqueda binaria con recursión y adáptala para encontrar la primera y la última aparición de un valor.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# El rango es el problema

La versión recursiva recibe el rango \`[izq, der]\` donde todavía puede estar el valor:

- Caso base: \`izq > der\` → no está (−1).
- Si \`a[medio] == x\` → encontrado.
- Si no, llámate sobre la mitad que corresponda.

**Con repetidos** (\`1 2 2 2 3\`), encontrar "un" 2 no basta para contar cuántos hay. Para la **primera** aparición: al encontrarlo, guarda \`medio\` y **sigue buscando a la izquierda**. Para la **última**, sigue a la derecha. Cada búsqueda sigue siendo O(log n).`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static int Buscar(int[] a, int x, int izq, int der)
    {
        if (izq > der) return -1;
        int medio = (izq + der) / 2;
        if (a[medio] == x) return medio;
        if (a[medio] < x) return Buscar(a, x, medio + 1, der);
        return Buscar(a, x, izq, medio - 1);
    }

    static void Main()
    {
        int[] a = { 3, 6, 9, 12, 15 };
        Console.WriteLine("Buscar 12: " + Buscar(a, 12, 0, a.Length - 1));
        Console.WriteLine("Buscar 4: " + Buscar(a, 4, 0, a.Length - 1));
    }
}`,
      explanation:
        "Cada llamada recibe la mitad del rango anterior. Para el 4: [0, 4] → [0, 1] → [1, 1] → [1, 0], rango vacío: −1.",
      runnable: true,
      expectedOutput: `Buscar 12: 3
Buscar 4: -1`,
    },
    {
      type: "quiz",
      question:
        "En `1 2 2 2 3 5 5 9`, la búsqueda binaria normal del 2 cae primero en el índice 3. ¿Qué debe hacer la versión que busca la PRIMERA aparición?",
      options: [
        "Regresar 3",
        "Guardar 3 como candidato y seguir buscando en [0, 2]",
        "Seguir buscando en [4, 7]",
        "Recorrer hacia la izquierda uno por uno",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Hay 2 más a la izquierda: 3 no es la primera aparición.",
        "",
        "A la derecha sólo encontrarías apariciones posteriores.",
        "Funciona, pero con muchos repetidos se vuelve O(n).",
      ],
      explanation:
        "Seguir la binaria sobre la izquierda mantiene O(log n) aunque haya miles de repetidos.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa `Primera`: el hueco 0 busca más apariciones a la izquierda de `medio` y el hueco 1 decide qué regresar si no hubo ninguna más.",
      template: `if (a[medio] == x)
{
    int antes = Primera(a, x, izq, {{0}});
    return {{1}};
}`,
      blanks: [{ answer: "medio - 1" }, { answer: "antes == -1 ? medio : antes" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿Cuántas veces se vendió ese precio?

Implementa de forma **recursiva** (sin ciclos de búsqueda, \`Array.BinarySearch\` ni LINQ):
- \`static int Primera(int[] a, int x, int izq, int der)\`
- \`static int Ultima(int[] a, int x, int izq, int der)\`

**Entrada:** línea 1 \`n\`; línea 2 los \`n\` enteros **ordenados** (puede haber repetidos); línea 3 el valor \`x\`.

**Salida:** si \`x\` aparece,
\`\`\`
Desde: <primera posición>
Hasta: <última posición>
Veces: <hasta - desde + 1>
\`\`\`
y si no aparece, sólo \`No aparece\`.`,
        starterCode: `using System;

class Program
{
    static int Primera(int[] a, int x, int izq, int der)
    {
        // TODO
        return -1;
    }

    static int Ultima(int[] a, int x, int izq, int der)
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

        int desde = Primera(a, x, 0, n - 1);
        // TODO: imprime el resultado
    }
}`,
        solutionCode: `using System;

class Program
{
    static int Primera(int[] a, int x, int izq, int der)
    {
        if (izq > der)
        {
            return -1;
        }
        int medio = (izq + der) / 2;
        if (a[medio] == x)
        {
            int antes = Primera(a, x, izq, medio - 1);
            return antes == -1 ? medio : antes;
        }
        if (a[medio] < x)
        {
            return Primera(a, x, medio + 1, der);
        }
        return Primera(a, x, izq, medio - 1);
    }

    static int Ultima(int[] a, int x, int izq, int der)
    {
        if (izq > der)
        {
            return -1;
        }
        int medio = (izq + der) / 2;
        if (a[medio] == x)
        {
            int despues = Ultima(a, x, medio + 1, der);
            return despues == -1 ? medio : despues;
        }
        if (a[medio] < x)
        {
            return Ultima(a, x, medio + 1, der);
        }
        return Ultima(a, x, izq, medio - 1);
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = int.Parse(partes[i]);
        int x = int.Parse(Console.ReadLine());

        int desde = Primera(a, x, 0, n - 1);
        if (desde == -1)
        {
            Console.WriteLine("No aparece");
            return;
        }
        int hasta = Ultima(a, x, 0, n - 1);
        Console.WriteLine("Desde: " + desde);
        Console.WriteLine("Hasta: " + hasta);
        Console.WriteLine("Veces: " + (hasta - desde + 1));
    }
}`,
        hints: [
          "¿Cuál es el caso base de una búsqueda sobre un rango vacío?",
          "Al encontrar x en `Primera`, busca otra vez en `[izq, medio - 1]`; en `Ultima`, en `[medio + 1, der]`.",
          "Si la búsqueda extra regresa -1, el `medio` actual es la respuesta.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            visible: true,
            stdin: "8\n1 2 2 2 3 5 5 9\n2\n",
            expectedStdout: "Desde: 1\nHasta: 3\nVeces: 3\n",
          },
          { visible: false, stdin: "3\n4 4 4\n4\n", expectedStdout: "Desde: 0\nHasta: 2\nVeces: 3\n" },
          { visible: false, stdin: "5\n1 3 5 7 9\n4\n", expectedStdout: "No aparece\n" },
          { visible: false, stdin: "1\n6\n6\n", expectedStdout: "Desde: 0\nHasta: 0\nVeces: 1\n" },
        ],
      },
    },
  ],
});
