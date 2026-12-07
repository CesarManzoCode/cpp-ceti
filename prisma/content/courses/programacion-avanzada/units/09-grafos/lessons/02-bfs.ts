import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "bfs",
  title: "Búsqueda en anchura (BFS)",
  description:
    "Explora un grafo por capas con una cola y obtén la distancia mínima, en número de aristas, desde un origen.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Por capas, como una onda

**BFS** desde un origen \`s\`:

1. Marca \`s\` como visitado, \`dist[s] = 0\` y encólalo.
2. Mientras la cola no esté vacía: saca \`u\`; para cada vecino \`w\` no visitado, márcalo, \`dist[w] = dist[u] + 1\` y encólalo.

Primero salen todos los vértices a distancia 1, luego los de distancia 2… Por eso BFS encuentra el **camino con menos aristas** en un grafo sin pesos. Costo: **O(V + E)**.

Para que el orden sea predecible, recorre los vecinos en orden ascendente. Los no alcanzables se quedan con \`dist = -1\`.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int v = 4;
        List<int>[] ady = new List<int>[v];
        for (int i = 0; i < v; i++) ady[i] = new List<int>();
        int[,] aristas = { { 0, 1 }, { 0, 2 }, { 1, 3 } };
        for (int k = 0; k < 3; k++)
        {
            ady[aristas[k, 0]].Add(aristas[k, 1]);
            ady[aristas[k, 1]].Add(aristas[k, 0]);
        }

        bool[] visitado = new bool[v];
        Queue<int> cola = new Queue<int>();
        visitado[0] = true;
        cola.Enqueue(0);
        string orden = "";
        while (cola.Count > 0)
        {
            int u = cola.Dequeue();
            orden += " " + u;
            foreach (int w in ady[u])
            {
                if (!visitado[w])
                {
                    visitado[w] = true;
                    cola.Enqueue(w);
                }
            }
        }
        Console.WriteLine("BFS:" + orden);
    }
}`,
      explanation:
        "Primero el origen, luego sus vecinos 1 y 2 (distancia 1), y al final el 3 (distancia 2). Se marca como visitado AL ENCOLAR, para no meter el mismo vértice dos veces.",
      runnable: true,
      expectedOutput: `BFS: 0 1 2 3`,
    },
    {
      type: "quiz",
      question: "¿Por qué BFS marca un vértice como visitado al ENCOLARLO y no al sacarlo?",
      options: [
        "Es indistinto",
        "Para que otro vecino no lo vuelva a encolar mientras espera en la cola",
        "Porque C# lo exige",
        "Para recorrerlo en profundidad",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "No: marcar tarde permite duplicados en la cola y distancias incorrectas.",
        "",
        "Es una decisión del algoritmo, no del lenguaje.",
        "Eso sería DFS.",
      ],
      explanation:
        "Si esperas a sacarlo, dos vecinos podrían encolarlo antes de que se procese y se visitaría dos veces.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el paso de BFS: el hueco 0 calcula la distancia del vecino y el hueco 1 lo agrega a la cola.",
      template: `foreach (int w in ady[u])
{
    if (dist[w] == -1)
    {
        dist[w] = {{0}};
        {{1}};
    }
}`,
      blanks: [{ answer: "dist[u] + 1" }, { answer: "cola.Enqueue(w)" }],
      explanation: "Aquí `dist[w] == -1` hace el papel de \"no visitado\".",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Estaciones a la redonda

Implementa \`class Grafo\` con el campo \`List<int>[] ady\` (listas de adyacencia; puedes usar \`List<int>\` para cada lista y \`Queue<int>\` como cola auxiliar), \`void AgregarArista(int a, int b)\` (no dirigida), \`void OrdenarVecinos()\` y \`int[] Bfs(int origen, out string orden)\`, que regresa las distancias y deja en \`orden\` los vértices en el orden en que salieron de la cola.

**Entrada:** línea 1 \`V E\`; luego \`E\` líneas \`a b\`; última línea el origen.

**Salida**
\`\`\`
Orden: <vértices en orden de visita>
Distancias: <dist[0] dist[1] ... dist[V-1]>
\`\`\`
(\`-1\` para los no alcanzables). Recorre los vecinos en orden ascendente.`,
        starterCode: `using System;
using System.Collections.Generic;

class Grafo
{
    private List<int>[] ady;

    public Grafo(int vertices)
    {
        ady = new List<int>[vertices];
        for (int i = 0; i < vertices; i++) ady[i] = new List<int>();
    }

    public void AgregarArista(int a, int b)
    {
        // TODO
    }

    public void OrdenarVecinos()
    {
        foreach (List<int> lista in ady) lista.Sort();
    }

    public int[] Bfs(int origen, out string orden)
    {
        int[] dist = new int[ady.Length];
        orden = "";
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
        Grafo g = new Grafo(v);
        for (int i = 0; i < e; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            g.AgregarArista(int.Parse(p[0]), int.Parse(p[1]));
        }
        int origen = int.Parse(Console.ReadLine());
        g.OrdenarVecinos();

        string orden;
        int[] dist = g.Bfs(origen, out orden);
        Console.WriteLine("Orden:" + orden);
        Console.WriteLine("Distancias: " + string.Join(" ", dist));
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Grafo
{
    private List<int>[] ady;

    public Grafo(int vertices)
    {
        ady = new List<int>[vertices];
        for (int i = 0; i < vertices; i++) ady[i] = new List<int>();
    }

    public void AgregarArista(int a, int b)
    {
        ady[a].Add(b);
        ady[b].Add(a);
    }

    public void OrdenarVecinos()
    {
        foreach (List<int> lista in ady) lista.Sort();
    }

    public int[] Bfs(int origen, out string orden)
    {
        int[] dist = new int[ady.Length];
        for (int i = 0; i < dist.Length; i++) dist[i] = -1;
        orden = "";
        Queue<int> cola = new Queue<int>();
        dist[origen] = 0;
        cola.Enqueue(origen);
        while (cola.Count > 0)
        {
            int u = cola.Dequeue();
            orden += " " + u;
            foreach (int w in ady[u])
            {
                if (dist[w] == -1)
                {
                    dist[w] = dist[u] + 1;
                    cola.Enqueue(w);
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
        Grafo g = new Grafo(v);
        for (int i = 0; i < e; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            g.AgregarArista(int.Parse(p[0]), int.Parse(p[1]));
        }
        int origen = int.Parse(Console.ReadLine());
        g.OrdenarVecinos();

        string orden;
        int[] dist = g.Bfs(origen, out orden);
        Console.WriteLine("Orden:" + orden);
        Console.WriteLine("Distancias: " + string.Join(" ", dist));
    }
}`,
        hints: [
          "¿Con qué valor inicial distingues a los vértices aún no descubiertos?",
          "Llena `dist` con -1, pon `dist[origen] = 0` y encola el origen.",
          "Agrega un vértice a `orden` cuando sale de la cola.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "Grafo",
              fields: [{ name: "ady", type: "List<int>[]" }],
              methods: [
                { name: "AgregarArista", paramCount: 2 },
                { name: "Bfs", returnType: "int[]", paramCount: 2 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "6 6\n0 1\n0 2\n1 3\n2 3\n3 4\n4 5\n0\n",
            expectedStdout: "Orden: 0 1 2 3 4 5\nDistancias: 0 1 1 2 3 4\n",
          },
          {
            visible: false,
            stdin: "5 2\n0 1\n3 4\n3\n",
            expectedStdout: "Orden: 3 4\nDistancias: -1 -1 -1 0 1\n",
            description: "Vértices no alcanzables",
          },
          {
            visible: false,
            stdin: "4 3\n2 0\n2 3\n2 1\n2\n",
            expectedStdout: "Orden: 2 0 1 3\nDistancias: 1 1 0 1\n",
            description: "Vecinos en orden ascendente",
          },
        ],
      },
    },
  ],
});
