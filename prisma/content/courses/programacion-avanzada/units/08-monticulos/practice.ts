import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "pa1-min-heap-k-menores",
    title: "Los k tiempos más rápidos con un min-heap",
    description: "Invierte la comparación del heap para extraer siempre el mínimo.",
    prompt: `## Podio de la carrera

Implementa \`class MonticuloMin\` (campos \`int[] datos\` e \`int cantidad\`; constructor con capacidad) con \`void Insertar(int)\` y \`int ExtraerMin()\`: el padre siempre es **menor o igual** que sus hijos. Sin \`PriorityQueue\`, \`SortedSet\`, \`Array.Sort\` ni LINQ.

Inserta todos los tiempos y extrae \`k\` veces.

**Entrada:** línea 1 \`n\`; línea 2 los \`n\` enteros; línea 3 \`k\` (1 ≤ k ≤ n).

**Salida:** los \`k\` menores en orden ascendente, separados por un espacio.`,
    starterCode: `using System;

class MonticuloMin
{
    private int[] datos;
    private int cantidad = 0;

    public MonticuloMin(int capacidad)
    {
        datos = new int[capacidad];
    }

    public void Insertar(int x)
    {
        // TODO
    }

    public int ExtraerMin()
    {
        // TODO
        return 0;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        MonticuloMin heap = new MonticuloMin(n);
        for (int i = 0; i < n; i++) heap.Insertar(int.Parse(partes[i]));
        int k = int.Parse(Console.ReadLine());
        // TODO: extrae k veces e imprime
    }
}`,
    solutionCode: `using System;

class MonticuloMin
{
    private int[] datos;
    private int cantidad = 0;

    public MonticuloMin(int capacidad)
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
        int i = cantidad;
        cantidad++;
        while (i > 0 && datos[(i - 1) / 2] > datos[i])
        {
            Intercambiar(i, (i - 1) / 2);
            i = (i - 1) / 2;
        }
    }

    public int ExtraerMin()
    {
        int minimo = datos[0];
        datos[0] = datos[cantidad - 1];
        cantidad--;
        int j = 0;
        while (true)
        {
            int izq = 2 * j + 1;
            int der = 2 * j + 2;
            int menor = j;
            if (izq < cantidad && datos[izq] < datos[menor]) menor = izq;
            if (der < cantidad && datos[der] < datos[menor]) menor = der;
            if (menor == j) break;
            Intercambiar(j, menor);
            j = menor;
        }
        return minimo;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        MonticuloMin heap = new MonticuloMin(n);
        for (int i = 0; i < n; i++) heap.Insertar(int.Parse(partes[i]));
        int k = int.Parse(Console.ReadLine());
        string salida = "";
        for (int i = 0; i < k; i++)
        {
            salida += (i == 0 ? "" : " ") + heap.ExtraerMin();
        }
        Console.WriteLine(salida);
    }
}`,
    hints: [
      "¿Qué comparaciones del max-heap cambian de sentido?",
      "Al subir: intercambia mientras el padre sea MAYOR que el hijo.",
      "Al bajar: elige el hijo MENOR.",
    ],
    difficulty: "medium",
    xpReward: 28,
    structure: {
      classes: [
        {
          name: "MonticuloMin",
          fields: [
            { name: "datos", type: "int[]" },
            { name: "cantidad", type: "int" },
          ],
          methods: [
            { name: "Insertar", paramCount: 1 },
            { name: "ExtraerMin", returnType: "int", paramCount: 0 },
          ],
        },
      ],
    },
    testCases: [
      { visible: true, stdin: "6\n7 2 9 4 3 5\n3\n", expectedStdout: "2 3 4\n" },
      { visible: false, stdin: "1\n5\n1\n", expectedStdout: "5\n" },
      { visible: false, stdin: "5\n4 4 1 4 2\n4\n", expectedStdout: "1 2 4 4\n" },
    ],
  },
  {
    slug: "pa1-unir-cables",
    title: "Unir cables al menor costo",
    description: "Aplica una estrategia voraz con un min-heap: une siempre los dos más cortos.",
    prompt: `## Taller de electricidad

Tienes \`n\` cables y debes unirlos todos en uno solo. Unir dos cables de largos \`a\` y \`b\` cuesta \`a + b\` y produce un cable de largo \`a + b\`. El costo mínimo se obtiene uniendo **siempre los dos más cortos**.

Implementa un **min-heap de \`long\`** propio (clase \`MonticuloMin\` con \`Insertar\`, \`ExtraerMin\` y \`Cantidad\`). Sin \`PriorityQueue\`, \`SortedSet\`, \`Array.Sort\` ni LINQ.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` largos.

**Salida:** \`Costo: <costo total mínimo>\` (con un solo cable el costo es 0).`,
    starterCode: `using System;

class MonticuloMin
{
    private long[] datos;
    private int cantidad = 0;

    public MonticuloMin(int capacidad)
    {
        datos = new long[capacidad];
    }

    public int Cantidad() { return cantidad; }

    public void Insertar(long x)
    {
        // TODO
    }

    public long ExtraerMin()
    {
        // TODO
        return 0;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        MonticuloMin heap = new MonticuloMin(n);
        for (int i = 0; i < n; i++) heap.Insertar(long.Parse(partes[i]));
        long costo = 0;
        // TODO
        Console.WriteLine("Costo: " + costo);
    }
}`,
    solutionCode: `using System;

class MonticuloMin
{
    private long[] datos;
    private int cantidad = 0;

    public MonticuloMin(int capacidad)
    {
        datos = new long[capacidad];
    }

    public int Cantidad() { return cantidad; }

    private void Intercambiar(int a, int b)
    {
        long t = datos[a];
        datos[a] = datos[b];
        datos[b] = t;
    }

    public void Insertar(long x)
    {
        datos[cantidad] = x;
        int i = cantidad;
        cantidad++;
        while (i > 0 && datos[(i - 1) / 2] > datos[i])
        {
            Intercambiar(i, (i - 1) / 2);
            i = (i - 1) / 2;
        }
    }

    public long ExtraerMin()
    {
        long minimo = datos[0];
        datos[0] = datos[cantidad - 1];
        cantidad--;
        int j = 0;
        while (true)
        {
            int izq = 2 * j + 1;
            int der = 2 * j + 2;
            int menor = j;
            if (izq < cantidad && datos[izq] < datos[menor]) menor = izq;
            if (der < cantidad && datos[der] < datos[menor]) menor = der;
            if (menor == j) break;
            Intercambiar(j, menor);
            j = menor;
        }
        return minimo;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        MonticuloMin heap = new MonticuloMin(n);
        for (int i = 0; i < n; i++) heap.Insertar(long.Parse(partes[i]));
        long costo = 0;
        while (heap.Cantidad() > 1)
        {
            long a = heap.ExtraerMin();
            long b = heap.ExtraerMin();
            costo += a + b;
            heap.Insertar(a + b);
        }
        Console.WriteLine("Costo: " + costo);
    }
}`,
    hints: [
      "¿Cuándo debes dejar de unir cables?",
      "Mientras haya más de un cable: extrae dos, suma su costo e inserta el cable nuevo.",
      "El cable unido vuelve al heap: puede ser de los más cortos en la siguiente vuelta.",
    ],
    difficulty: "medium",
    xpReward: 30,
    structure: {
      classes: [
        {
          name: "MonticuloMin",
          methods: [
            { name: "Insertar", paramCount: 1 },
            { name: "ExtraerMin", returnType: "long", paramCount: 0 },
            { name: "Cantidad", returnType: "int", paramCount: 0 },
          ],
        },
      ],
    },
    testCases: [
      { visible: true, stdin: "4\n4 3 2 6\n", expectedStdout: "Costo: 29\n" },
      { visible: false, stdin: "1\n10\n", expectedStdout: "Costo: 0\n" },
      { visible: false, stdin: "3\n1 1 1\n", expectedStdout: "Costo: 5\n" },
      { visible: false, stdin: "5\n5 5 5 5 5\n", expectedStdout: "Costo: 60\n" },
    ],
  },
  {
    slug: "pa1-top-ventas-heap",
    title: "Top k de productos con heap",
    description: "Ordena por un criterio compuesto dentro de un heap de objetos.",
    prompt: `## Lo más vendido de la cafetería

Implementa \`Producto\` (\`string Nombre\`, \`int Ventas\`) y \`MonticuloProductos\` (heap con un arreglo \`Producto[] datos\`) con \`Insertar(Producto)\` y \`Producto ExtraerPrimero()\`. Va primero el de **más ventas**; en empate, el de **nombre menor** según \`string.CompareOrdinal\`. Sin \`PriorityQueue\`, \`SortedSet\`, \`Array.Sort\` ni LINQ.

**Entrada:** línea 1 \`n\`; luego \`n\` líneas \`nombre ventas\` (nombres distintos, en minúsculas); última línea \`k\` (1 ≤ k ≤ n).

**Salida:** \`k\` líneas \`<nombre> <ventas>\` en orden de ranking.`,
    starterCode: `using System;

class Producto
{
    public string Nombre;
    public int Ventas;
    public Producto(string nombre, int ventas) { Nombre = nombre; Ventas = ventas; }
}

class MonticuloProductos
{
    private Producto[] datos;
    private int cantidad = 0;

    public MonticuloProductos(int capacidad)
    {
        datos = new Producto[capacidad];
    }

    public void Insertar(Producto p)
    {
        // TODO
    }

    public Producto ExtraerPrimero()
    {
        // TODO
        return null;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        MonticuloProductos heap = new MonticuloProductos(n);
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            heap.Insertar(new Producto(partes[0], int.Parse(partes[1])));
        }
        int k = int.Parse(Console.ReadLine());
        // TODO
    }
}`,
    solutionCode: `using System;

class Producto
{
    public string Nombre;
    public int Ventas;
    public Producto(string nombre, int ventas) { Nombre = nombre; Ventas = ventas; }
}

class MonticuloProductos
{
    private Producto[] datos;
    private int cantidad = 0;

    public MonticuloProductos(int capacidad)
    {
        datos = new Producto[capacidad];
    }

    private static bool Antes(Producto a, Producto b)
    {
        if (a.Ventas != b.Ventas) return a.Ventas > b.Ventas;
        return string.CompareOrdinal(a.Nombre, b.Nombre) < 0;
    }

    private void Intercambiar(int x, int y)
    {
        Producto t = datos[x];
        datos[x] = datos[y];
        datos[y] = t;
    }

    public void Insertar(Producto p)
    {
        datos[cantidad] = p;
        int i = cantidad;
        cantidad++;
        while (i > 0 && Antes(datos[i], datos[(i - 1) / 2]))
        {
            Intercambiar(i, (i - 1) / 2);
            i = (i - 1) / 2;
        }
    }

    public Producto ExtraerPrimero()
    {
        Producto primero = datos[0];
        datos[0] = datos[cantidad - 1];
        cantidad--;
        int j = 0;
        while (true)
        {
            int izq = 2 * j + 1;
            int der = 2 * j + 2;
            int mejor = j;
            if (izq < cantidad && Antes(datos[izq], datos[mejor])) mejor = izq;
            if (der < cantidad && Antes(datos[der], datos[mejor])) mejor = der;
            if (mejor == j) break;
            Intercambiar(j, mejor);
            j = mejor;
        }
        return primero;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        MonticuloProductos heap = new MonticuloProductos(n);
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            heap.Insertar(new Producto(partes[0], int.Parse(partes[1])));
        }
        int k = int.Parse(Console.ReadLine());
        for (int i = 0; i < k; i++)
        {
            Producto p = heap.ExtraerPrimero();
            Console.WriteLine(p.Nombre + " " + p.Ventas);
        }
    }
}`,
    hints: [
      "¿Qué método decide cuál de dos productos va primero?",
      "Escribe `Antes(a, b)`: primero compara ventas; si empatan, `string.CompareOrdinal(a.Nombre, b.Nombre) < 0`.",
      "Usa `Antes` en lugar de `>` tanto al subir como al bajar.",
    ],
    difficulty: "hard",
    xpReward: 34,
    structure: {
      classes: [
        {
          name: "Producto",
          fields: [
            { name: "Nombre", type: "string" },
            { name: "Ventas", type: "int" },
          ],
        },
        {
          name: "MonticuloProductos",
          fields: [{ name: "datos", type: "Producto[]" }],
          methods: [
            { name: "Insertar", paramCount: 1 },
            { name: "ExtraerPrimero", returnType: "Producto", paramCount: 0 },
          ],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "5\ntortas 30\ntacos 50\nagua 30\npan 10\ncafe 50\n3\n",
        expectedStdout: "cafe 50\ntacos 50\nagua 30\n",
      },
      { visible: false, stdin: "1\nx 1\n1\n", expectedStdout: "x 1\n" },
      { visible: false, stdin: "4\nb 2\na 2\nc 2\nd 3\n2\n", expectedStdout: "d 3\na 2\n" },
    ],
  },
] satisfies PracticeExerciseDefinition[];
