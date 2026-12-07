import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "dijkstra",
  title: "Algoritmo de Dijkstra",
  description:
    "Calcula el costo mínimo desde un origen a todos los vértices fijando, en cada paso, el más cercano.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Fijar al más cercano

**Dijkstra** encuentra el camino de **menor costo** desde un origen cuando los pesos son **no negativos**:

1. \`dist[origen] = 0\`, todos los demás en infinito (\`INF\`). Ningún vértice está fijo.
2. Elige el vértice **no fijo** con la \`dist\` más pequeña (y finita): \`u\`. Fíjalo: su distancia ya es definitiva.
3. **Relaja** sus aristas: si \`dist[u] + peso < dist[w]\`, actualiza \`dist[w]\`.
4. Repite hasta que no queden vértices alcanzables sin fijar.

¿Por qué funciona? Cuando \`u\` es el más cercano no fijo, cualquier otro camino hacia \`u\` pasa por un vértice que ya está igual o más lejos, y con pesos ≥ 0 sólo puede costar más.

Buscando el mínimo con un ciclo cuesta **O(V²)**. En la lección integradora lo bajaremos con un montículo.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        const int INF = int.MaxValue;
        int v = 3;
        int[,] peso = new int[v, v];
        peso[0, 1] = 4; peso[1, 0] = 4;
        peso[0, 2] = 1; peso[2, 0] = 1;
        peso[2, 1] = 2; peso[1, 2] = 2;

        int[] dist = new int[v];
        bool[] fijo = new bool[v];
        for (int i = 0; i < v; i++) dist[i] = INF;
        dist[0] = 0;

        for (int paso = 0; paso < v; paso++)
        {
            int u = -1;
            for (int i = 0; i < v; i++)
            {
                if (!fijo[i] && dist[i] != INF && (u == -1 || dist[i] < dist[u])) u = i;
            }
            if (u == -1) break;
            fijo[u] = true;
            Console.WriteLine("Fijo " + u + " con " + dist[u]);
            for (int w = 0; w < v; w++)
            {
                if (peso[u, w] > 0 && !fijo[w] && dist[u] + peso[u, w] < dist[w])
                {
                    dist[w] = dist[u] + peso[u, w];
                }
            }
        }
        Console.WriteLine("Distancias: " + string.Join(" ", dist));
    }
}`,
      explanation:
        "Al fijar 0 se proponen 1 (costo 4) y 2 (costo 1). Se fija 2 y, desde ahí, llegar a 1 cuesta 1 + 2 = 3 < 4: se relaja. El ejemplo usa una matriz de pesos donde 0 significa \"sin arista\".",
      runnable: true,
      expectedOutput: `Fijo 0 con 0
Fijo 2 con 1
Fijo 1 con 3
Distancias: 0 3 1`,
    },
    {
      type: "quiz",
      question: "¿Por qué Dijkstra exige que los pesos no sean negativos?",
      options: [
        "Porque C# no permite restar en un arreglo",
        "Porque una arista negativa descubierta después podría abaratar un vértice que ya se dio por fijo",
        "Porque con pesos negativos el grafo deja de ser conexo",
        "No lo exige: funciona igual con cualquier peso",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "El lenguaje no tiene nada que ver.",
        "",
        "La conexidad no depende del signo de los pesos.",
        "Sí lo exige: la garantía de \"fijar\" se rompe con pesos negativos.",
      ],
      explanation:
        "Dijkstra confía en que ningún camino posterior mejora a un vértice fijo. Con pesos negativos eso puede pasar.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la relajación de las aristas de `u`: el hueco 0 es la condición de mejora y el hueco 1 la nueva distancia.",
      template: `foreach (Arista x in ady[u])
{
    if ({{0}})
    {
        dist[x.destino] = {{1}};
    }
}`,
      blanks: [
        {
          answer: "dist[u] + x.peso < dist[x.destino]",
          pattern: "dist\\[u\\]\\s*\\+\\s*x\\.peso\\s*<\\s*dist\\[x\\.destino\\]|x\\.peso\\s*\\+\\s*dist\\[u\\]\\s*<\\s*dist\\[x\\.destino\\]",
        },
        {
          answer: "dist[u] + x.peso",
          pattern: "dist\\[u\\]\\s*\\+\\s*x\\.peso|x\\.peso\\s*\\+\\s*dist\\[u\\]",
        },
      ],
      explanation: "`dist[u]` es finito porque `u` ya está fijo, así que la suma no se desborda.",
    },
    {
      type: "code_completion",
      prompt: "Ordena las líneas de una iteración de Dijkstra.",
      lines: [
        "int u = MasCercanoNoFijo(dist, fijo);",
        "if (u == -1) break;",
        "fijo[u] = true;",
        "foreach (Arista x in ady[u])",
        "if (dist[u] + x.peso < dist[x.destino])",
        "dist[x.destino] = dist[u] + x.peso;",
      ],
      explanation:
        "Primero se elige y se fija al más cercano; después se relajan sus aristas.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tiempos desde la estación

Implementa \`class Arista\` (\`int destino\`, \`int peso\`) y \`class GrafoPonderado\` (campo \`List<Arista>[] ady\`, \`AgregarArista\` no dirigida) con \`int[] Dijkstra(int origen)\`, versión **O(V²)**: busca el más cercano no fijo con un ciclo. Regresa \`-1\` para los vértices no alcanzables. Pesos ≥ 0. No uses \`PriorityQueue\`, \`SortedSet\` ni LINQ.

**Entrada:** línea 1 \`V E\`; luego \`E\` líneas \`a b peso\`; última línea el origen.

**Salida:** una línea por vértice de 0 a V − 1 con \`<v>: <distancia>\`, o \`<v>: INF\` si no es alcanzable.`,
        starterCode: `using System;
using System.Collections.Generic;

class Arista
{
    public int destino;
    public int peso;

    public Arista(int destino, int peso)
    {
        this.destino = destino;
        this.peso = peso;
    }
}

class GrafoPonderado
{
    private List<Arista>[] ady;

    public GrafoPonderado(int vertices)
    {
        ady = new List<Arista>[vertices];
        for (int i = 0; i < vertices; i++) ady[i] = new List<Arista>();
    }

    public void AgregarArista(int a, int b, int peso)
    {
        ady[a].Add(new Arista(b, peso));
        ady[b].Add(new Arista(a, peso));
    }

    public int[] Dijkstra(int origen)
    {
        int[] dist = new int[ady.Length];
        // TODO
        return dist;
    }
}

class Program
{
    static void Main()
    {
        string[] cab = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int v = int.Parse(cab[0]);
        int e = int.Parse(cab[1]);
        GrafoPonderado g = new GrafoPonderado(v);
        for (int i = 0; i < e; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            g.AgregarArista(int.Parse(p[0]), int.Parse(p[1]), int.Parse(p[2]));
        }
        int origen = int.Parse(Console.ReadLine());
        int[] dist = g.Dijkstra(origen);
        // TODO: imprime una línea por vértice
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Arista
{
    public int destino;
    public int peso;

    public Arista(int destino, int peso)
    {
        this.destino = destino;
        this.peso = peso;
    }
}

class GrafoPonderado
{
    private List<Arista>[] ady;

    public GrafoPonderado(int vertices)
    {
        ady = new List<Arista>[vertices];
        for (int i = 0; i < vertices; i++) ady[i] = new List<Arista>();
    }

    public void AgregarArista(int a, int b, int peso)
    {
        ady[a].Add(new Arista(b, peso));
        ady[b].Add(new Arista(a, peso));
    }

    public int[] Dijkstra(int origen)
    {
        int n = ady.Length;
        int[] dist = new int[n];
        bool[] fijo = new bool[n];
        for (int i = 0; i < n; i++) dist[i] = -1;
        dist[origen] = 0;

        while (true)
        {
            int u = -1;
            for (int i = 0; i < n; i++)
            {
                if (!fijo[i] && dist[i] != -1 && (u == -1 || dist[i] < dist[u]))
                {
                    u = i;
                }
            }
            if (u == -1) break;
            fijo[u] = true;
            foreach (Arista x in ady[u])
            {
                int nueva = dist[u] + x.peso;
                if (!fijo[x.destino] && (dist[x.destino] == -1 || nueva < dist[x.destino]))
                {
                    dist[x.destino] = nueva;
                }
            }
        }
        return dist;
    }
}

class Program
{
    static void Main()
    {
        string[] cab = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int v = int.Parse(cab[0]);
        int e = int.Parse(cab[1]);
        GrafoPonderado g = new GrafoPonderado(v);
        for (int i = 0; i < e; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            g.AgregarArista(int.Parse(p[0]), int.Parse(p[1]), int.Parse(p[2]));
        }
        int origen = int.Parse(Console.ReadLine());
        int[] dist = g.Dijkstra(origen);
        for (int i = 0; i < v; i++)
        {
            Console.WriteLine(i + ": " + (dist[i] == -1 ? "INF" : dist[i].ToString()));
        }
    }
}`,
        hints: [
          "¿Qué valor usarás para \"todavía no sé cómo llegar\" sin que una suma se desborde?",
          "Si usas -1 como infinito, trátalo aparte en las comparaciones: un vértice con -1 siempre se puede mejorar y nunca se elige como el más cercano.",
          "Termina cuando ya no haya vértices sin fijar con distancia conocida.",
        ],
        difficulty: "hard",
        xpReward: 33,
        structure: {
          classes: [
            {
              name: "Arista",
              fields: [
                { name: "destino", type: "int" },
                { name: "peso", type: "int" },
              ],
            },
            {
              name: "GrafoPonderado",
              fields: [{ name: "ady", type: "List<Arista>[]" }],
              methods: [
                { name: "AgregarArista", paramCount: 3 },
                { name: "Dijkstra", returnType: "int[]", paramCount: 1 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "5 6\n0 1 4\n0 2 1\n2 1 2\n1 3 1\n2 3 5\n3 4 3\n0\n",
            expectedStdout: "0: 0\n1: 3\n2: 1\n3: 4\n4: 7\n",
          },
          {
            visible: false,
            stdin: "3 1\n0 1 10\n2\n",
            expectedStdout: "0: INF\n1: INF\n2: 0\n",
            description: "Origen aislado",
          },
          {
            visible: false,
            stdin: "4 4\n0 1 1\n1 2 1\n2 3 1\n0 3 5\n3\n",
            expectedStdout: "0: 3\n1: 2\n2: 1\n3: 0\n",
            description: "El camino largo es más barato",
          },
        ],
      },
    },
  ],
});
