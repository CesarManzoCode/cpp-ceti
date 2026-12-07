import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "bajar-extraer",
  title: "Extraer el máximo: el último baja",
  description:
    "Saca la raíz, pon el último elemento en su lugar y hazlo bajar intercambiándolo con su hijo mayor.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# ExtraerMax en O(log n)

1. Guarda \`datos[0]\` (el máximo).
2. Mueve el último elemento a la raíz y reduce \`cantidad\`.
3. **Bajar (sift-down):** mientras tenga hijos, compáralo con el **mayor** de sus hijos; si ese hijo es mayor que él, intercámbialos y continúa desde ahí.

\`\`\`
[9, 8, 5, 1, 3] → sale 9, el 3 va a la raíz → [3, 8, 5, 1]
hijos de 3: 8 y 5 → el mayor es 8 → [8, 3, 5, 1]
hijos de 3 (índice 1): sólo 1 → 1 < 3 → listo
\`\`\`

¿Por qué el hijo **mayor**? Porque será el nuevo padre del otro hijo: debe ser mayor o igual que él.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static int[] datos = { 9, 8, 5, 1, 3 };
    static int cantidad = 5;

    static void Bajar(int i)
    {
        while (true)
        {
            int izq = 2 * i + 1, der = 2 * i + 2, mayor = i;
            if (izq < cantidad && datos[izq] > datos[mayor]) mayor = izq;
            if (der < cantidad && datos[der] > datos[mayor]) mayor = der;
            if (mayor == i) return;
            int t = datos[i]; datos[i] = datos[mayor]; datos[mayor] = t;
            i = mayor;
        }
    }

    static void Main()
    {
        int maximo = datos[0];
        datos[0] = datos[cantidad - 1];
        cantidad--;
        Bajar(0);

        Console.WriteLine("Sale: " + maximo);
        Console.Write("Heap:");
        for (int i = 0; i < cantidad; i++) Console.Write(" " + datos[i]);
        Console.WriteLine();
    }
}`,
      explanation:
        "`mayor` empieza siendo el propio nodo; si algún hijo existe (índice < cantidad) y es mayor, lo reemplaza. Si al final `mayor == i`, el nodo ya está en su lugar.",
      runnable: true,
      expectedOutput: `Sale: 9
Heap: 8 3 5 1`,
    },
    {
      type: "quiz",
      question:
        "Al bajar un 4 cuyos hijos son 7 y 9, ¿con cuál se intercambia y por qué?",
      options: [
        "Con el 7, porque es el izquierdo",
        "Con el 9, porque el nuevo padre debe ser mayor que el otro hijo",
        "Con ninguno",
        "Con ambos, uno después del otro",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Si subiera el 7, quedaría como padre del 9: se rompe la propiedad.",
        "",
        "4 es menor que ambos: debe bajar.",
        "Cada paso hace un solo intercambio y continúa más abajo.",
      ],
      explanation: "Al subir el 9 queda como padre del 4 y del 7: la propiedad se conserva.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la elección del hijo: los huecos 0 y 1 verifican que el hijo EXISTA antes de compararlo.",
      template: `int mayor = i;
if ({{0}} && datos[izq] > datos[mayor]) mayor = izq;
if ({{1}} && datos[der] > datos[mayor]) mayor = der;`,
      blanks: [{ answer: "izq < cantidad" }, { answer: "der < cantidad" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Despachar los pedidos más grandes

Implementa \`MonticuloMax\` (campos \`int[] datos\`, \`int cantidad\`; constructor con capacidad) con \`Insertar(int)\` (con subir), \`int ExtraerMax()\` (con bajar), \`private void Subir(int)\`, \`private void Bajar(int)\` y \`string Texto()\`. Sin \`PriorityQueue\`, \`SortedSet\` ni ordenamientos.

Inserta los \`n\` valores en orden y después extrae \`k\` veces. Al bajar, elige el hijo mayor (con \`>\` estricto) y detente si ninguno es mayor.

**Entrada:** línea 1 \`n\`; línea 2 los \`n\` enteros; línea 3 \`k\` (1 ≤ k ≤ n).

**Salida**
\`\`\`
Extraídos: <los k valores en el orden en que salieron>
Quedan: <arreglo del heap restante>
\`\`\`
(\`Quedan:\` sin valores si el heap quedó vacío).`,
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

    public int ExtraerMax()
    {
        // TODO
        return 0;
    }

    private void Subir(int i)
    {
        // TODO
    }

    private void Bajar(int i)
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
        int k = int.Parse(Console.ReadLine());

        string extraidos = "";
        for (int i = 0; i < k; i++) extraidos += " " + heap.ExtraerMax();
        Console.WriteLine("Extraídos:" + extraidos);
        Console.WriteLine("Quedan:" + heap.Texto());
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

    private void Intercambiar(int a, int b)
    {
        int t = datos[a];
        datos[a] = datos[b];
        datos[b] = t;
    }

    public void Insertar(int x)
    {
        datos[cantidad] = x;
        cantidad++;
        Subir(cantidad - 1);
    }

    public int ExtraerMax()
    {
        int maximo = datos[0];
        datos[0] = datos[cantidad - 1];
        cantidad--;
        Bajar(0);
        return maximo;
    }

    private void Subir(int i)
    {
        while (i > 0 && datos[(i - 1) / 2] < datos[i])
        {
            Intercambiar(i, (i - 1) / 2);
            i = (i - 1) / 2;
        }
    }

    private void Bajar(int i)
    {
        while (true)
        {
            int izq = 2 * i + 1;
            int der = 2 * i + 2;
            int mayor = i;
            if (izq < cantidad && datos[izq] > datos[mayor]) mayor = izq;
            if (der < cantidad && datos[der] > datos[mayor]) mayor = der;
            if (mayor == i)
            {
                return;
            }
            Intercambiar(i, mayor);
            i = mayor;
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
        int k = int.Parse(Console.ReadLine());

        string extraidos = "";
        for (int i = 0; i < k; i++) extraidos += " " + heap.ExtraerMax();
        Console.WriteLine("Extraídos:" + extraidos);
        Console.WriteLine("Quedan:" + heap.Texto());
    }
}`,
        hints: [
          "¿Qué elemento ocupa la raíz justo después de sacar el máximo?",
          "En `Bajar`, compara el nodo con sus hijos existentes y quédate con el índice del mayor.",
          "Si el mayor es el propio nodo, termina; si no, intercambia y continúa desde el hijo.",
        ],
        difficulty: "hard",
        xpReward: 34,
        structure: {
          classes: [
            {
              name: "MonticuloMax",
              fields: [
                { name: "datos", type: "int[]" },
                { name: "cantidad", type: "int" },
              ],
              methods: [
                { name: "Insertar", paramCount: 1 },
                { name: "ExtraerMax", returnType: "int", paramCount: 0 },
                { name: "Subir", paramCount: 1 },
                { name: "Bajar", paramCount: 1 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "5\n5 3 8 1 9\n2\n",
            expectedStdout: "Extraídos: 9 8\nQuedan: 5 3 1\n",
          },
          {
            visible: false,
            stdin: "3\n1 2 3\n3\n",
            expectedStdout: "Extraídos: 3 2 1\nQuedan:\n",
            description: "Se vacía",
          },
          {
            visible: false,
            stdin: "5\n10 20 30 40 50\n1\n",
            expectedStdout: "Extraídos: 50\nQuedan: 40 30 20 10\n",
          },
        ],
      },
    },
  ],
});
