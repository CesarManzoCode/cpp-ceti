import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "subir-insertar",
  title: "Insertar: el nuevo elemento sube",
  description:
    "Inserta al final del arreglo y haz que el elemento suba intercambiándose con su padre mientras sea mayor.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Insertar en O(log n)

1. Coloca el valor en la primera casilla libre: \`datos[cantidad]\`. El árbol sigue completo.
2. **Subir (sift-up):** mientras no sea la raíz y su padre sea **menor**, intercámbialo con el padre.

\`\`\`
insertar 9 en [8, 3, 5, 1]
[8, 3, 5, 1, 9]     9 está en 4; su padre (1) es 3 → intercambia
[8, 9, 5, 1, 3]     9 está en 1; su padre (0) es 8 → intercambia
[9, 8, 5, 1, 3]     9 es la raíz → listo
\`\`\`

Sube a lo más la altura del árbol: **O(log n)**.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static int[] datos = new int[10];
    static int cantidad = 0;

    static void Insertar(int x)
    {
        datos[cantidad] = x;
        int i = cantidad;
        cantidad++;
        while (i > 0 && datos[(i - 1) / 2] < datos[i])
        {
            int padre = (i - 1) / 2;
            int t = datos[padre]; datos[padre] = datos[i]; datos[i] = t;
            i = padre;
        }
    }

    static void Main()
    {
        Insertar(5);
        Insertar(3);
        Insertar(8);
        Console.Write("Heap:");
        for (int i = 0; i < cantidad; i++) Console.Write(" " + datos[i]);
        Console.WriteLine();
    }
}`,
      explanation:
        "El 8 entra en la posición 2; su padre es el 5 (posición 0) y es menor, así que se intercambian: [8, 3, 5].",
      runnable: true,
      expectedOutput: `Heap: 8 3 5`,
    },
    {
      type: "quiz",
      question: "¿Cuántos intercambios, como máximo, hace una inserción en un heap de 1,000 elementos?",
      options: ["Alrededor de 10", "500", "1,000", "Ninguno"],
      correctIndex: 0,
      feedbackPerOption: [
        "",
        "Sólo sube por un camino, no recorre la mitad del arreglo.",
        "No compara contra todos: sólo contra sus ancestros.",
        "Si el valor nuevo es el mayor, debe subir hasta la raíz.",
      ],
      explanation: "La altura de un árbol completo de 1,000 nodos es ⌊log₂ 1000⌋ + 1 = 10 niveles.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa `Subir`: el hueco 0 es la condición para seguir subiendo y el hueco 1 mueve `i` a la posición del padre.",
      template: `void Subir(int i)
{
    while ({{0}})
    {
        int padre = (i - 1) / 2;
        Intercambiar(i, padre);
        i = {{1}};
    }
}`,
      blanks: [{ answer: "i > 0 && datos[(i - 1) / 2] < datos[i]" }, { answer: "padre" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Construir el montículo de pedidos

Implementa \`class MonticuloMax\` con los campos \`int[] datos\` e \`int cantidad\`, un constructor que recibe la capacidad, y los métodos \`void Insertar(int x)\`, \`private void Subir(int i)\` y \`string Texto()\` (el arreglo de 0 a cantidad − 1, cada valor precedido por un espacio). **No uses** \`SortedSet\`, \`PriorityQueue\` ni ordenes.

Inserta los valores uno por uno en el orden dado. Intercambia sólo si el padre es **estrictamente menor**.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` enteros.

**Salida:** \`Heap:\` seguido de \`Texto()\`.`,
        starterCode: `using System;

class MonticuloMax
{
    private int[] datos;
    private int cantidad = 0;

    public MonticuloMax(int capacidad)
    {
        datos = new int[capacidad];
    }

    public void Insertar(int x)
    {
        // TODO
    }

    private void Subir(int i)
    {
        // TODO
    }

    public string Texto()
    {
        string s = "";
        for (int i = 0; i < cantidad; i++) s += " " + datos[i];
        return s;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        MonticuloMax heap = new MonticuloMax(n);
        for (int i = 0; i < n; i++) heap.Insertar(int.Parse(partes[i]));
        Console.WriteLine("Heap:" + heap.Texto());
    }
}`,
        solutionCode: `using System;

class MonticuloMax
{
    private int[] datos;
    private int cantidad = 0;

    public MonticuloMax(int capacidad)
    {
        datos = new int[capacidad];
    }

    public void Insertar(int x)
    {
        datos[cantidad] = x;
        cantidad++;
        Subir(cantidad - 1);
    }

    private void Subir(int i)
    {
        while (i > 0)
        {
            int padre = (i - 1) / 2;
            if (datos[padre] >= datos[i])
            {
                break;
            }
            int t = datos[padre];
            datos[padre] = datos[i];
            datos[i] = t;
            i = padre;
        }
    }

    public string Texto()
    {
        string s = "";
        for (int i = 0; i < cantidad; i++) s += " " + datos[i];
        return s;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        MonticuloMax heap = new MonticuloMax(n);
        for (int i = 0; i < n; i++) heap.Insertar(int.Parse(partes[i]));
        Console.WriteLine("Heap:" + heap.Texto());
    }
}`,
        hints: [
          "¿En qué índice queda el valor recién insertado?",
          "Tras guardarlo en `datos[cantidad]` e incrementar `cantidad`, llama `Subir(cantidad - 1)`.",
          "Detente cuando llegues a la raíz o cuando el padre sea mayor o igual.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "MonticuloMax",
              fields: [
                { name: "datos", type: "int[]" },
                { name: "cantidad", type: "int" },
              ],
              constructors: [{ paramCount: 1 }],
              methods: [
                { name: "Insertar", paramCount: 1 },
                { name: "Subir", paramCount: 1 },
                { name: "Texto", returnType: "string", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          { visible: true, stdin: "5\n5 3 8 1 9\n", expectedStdout: "Heap: 9 8 5 1 3\n" },
          { visible: false, stdin: "3\n1 2 3\n", expectedStdout: "Heap: 3 1 2\n" },
          { visible: false, stdin: "4\n4 4 4 4\n", expectedStdout: "Heap: 4 4 4 4\n" },
          { visible: false, stdin: "5\n10 20 30 40 50\n", expectedStdout: "Heap: 50 40 20 10 30\n" },
        ],
      },
    },
  ],
});
