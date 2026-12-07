import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "dfs",
  title: "Búsqueda en profundidad (DFS)",
  description:
    "Explora un camino hasta el fondo antes de regresar, con recursión y un arreglo de visitados.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Hasta el fondo y de regreso

**DFS** desde \`u\`:

\`\`\`
Dfs(u):
    visitado[u] = true
    para cada vecino w de u (en orden ascendente):
        si no visitado[w]: Dfs(w)
\`\`\`

En lugar de una cola usa la **pila de llamadas** de la recursión: sigue el primer vecino nuevo hasta que ya no pueda avanzar y entonces regresa (*backtracking*).

También es **O(V + E)**. No da distancias mínimas, pero es la base para detectar ciclos, contar componentes y el orden topológico.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static List<int>[] ady;
    static bool[] visitado;
    static string orden = "";

    static void Dfs(int u)
    {
        visitado[u] = true;
        orden += " " + u;
        foreach (int w in ady[u])
        {
            if (!visitado[w]) Dfs(w);
        }
    }

    static void Main()
    {
        int v = 4;
        ady = new List<int>[v];
        for (int i = 0; i < v; i++) ady[i] = new List<int>();
        int[,] aristas = { { 0, 1 }, { 0, 2 }, { 1, 3 } };
        for (int k = 0; k < 3; k++)
        {
            ady[aristas[k, 0]].Add(aristas[k, 1]);
            ady[aristas[k, 1]].Add(aristas[k, 0]);
        }
        visitado = new bool[v];
        Dfs(0);
        Console.WriteLine("DFS:" + orden);
    }
}`,
      explanation:
        "Es el mismo grafo del ejemplo de BFS, pero el orden cambia: desde 0 baja a 1 y de ahí a 3 antes de regresar por el 2. BFS daba 0 1 2 3.",
      runnable: true,
      expectedOutput: `DFS: 0 1 3 2`,
    },
    {
      type: "quiz",
      question: "¿Qué estructura usa DFS de forma implícita cuando se escribe con recursión?",
      options: ["Una cola", "La pila de llamadas", "Un heap", "Una tabla hash"],
      correctIndex: 1,
      feedbackPerOption: [
        "La cola es la de BFS.",
        "",
        "Un heap ordena por prioridad; DFS no.",
        "Las tablas hash no definen un orden de exploración.",
      ],
      explanation:
        "Cada llamada pendiente espera en la pila; al terminar una rama, se retoma la llamada anterior (LIFO).",
    },
    {
      type: "matching",
      prompt: "Relaciona cada recorrido con su característica.",
      pairs: [
        { left: "BFS", right: "Usa una cola y avanza por capas" },
        { left: "DFS", right: "Usa recursión (pila) y avanza por un camino" },
        { left: "BFS en grafo sin pesos", right: "Da el camino con menos aristas" },
        { left: "Ambos", right: "Cuestan O(V + E) con listas de adyacencia" },
      ],
    },
    {
      type: "fill_blank",
      prompt:
        "Completa DFS: el hueco 0 marca el vértice actual y el hueco 1 es la llamada recursiva para un vecino nuevo.",
      template: `static void Dfs(int u)
{
    {{0}};
    foreach (int w in ady[u])
    {
        if (!visitado[w]) {{1}};
    }
}`,
      blanks: [{ answer: "visitado[u] = true" }, { answer: "Dfs(w)" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Recorrido del velador

Implementa \`class Grafo\` (campo \`List<int>[] ady\`, \`AgregarArista\` no dirigida, \`OrdenarVecinos\`) con \`string Dfs(int origen)\`, que regresa los vértices en orden de visita de un DFS **recursivo**, cada uno precedido por un espacio. Recorre los vecinos en orden ascendente. No uses \`Stack<T>\`.

**Entrada:** línea 1 \`V E\`; luego \`E\` líneas \`a b\`; última línea el origen.

**Salida:** \`DFS:<orden>\`.`,
        starterCode: `using System;
using System.Collections.Generic;

class Grafo
{
    private List<int>[] ady;
    private bool[] visitado;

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

    public string Dfs(int origen)
    {
        visitado = new bool[ady.Length];
        // TODO: usa un método privado recursivo
        return "";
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
        Console.WriteLine("DFS:" + g.Dfs(origen));
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Grafo
{
    private List<int>[] ady;
    private bool[] visitado;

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

    private string Visitar(int u)
    {
        visitado[u] = true;
        string s = " " + u;
        foreach (int w in ady[u])
        {
            if (!visitado[w])
            {
                s += Visitar(w);
            }
        }
        return s;
    }

    public string Dfs(int origen)
    {
        visitado = new bool[ady.Length];
        return Visitar(origen);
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
        Console.WriteLine("DFS:" + g.Dfs(origen));
    }
}`,
        hints: [
          "¿Qué debe pasar con un vecino que ya fue visitado por otra rama?",
          "Un método privado `Visitar(u)` marca, agrega `u` al resultado y se llama con cada vecino nuevo.",
          "Fíjate en que `visitado` se reinicia en cada llamada a `Dfs`.",
        ],
        difficulty: "medium",
        xpReward: 28,
        structure: {
          classes: [
            {
              name: "Grafo",
              fields: [{ name: "ady", type: "List<int>[]" }],
              methods: [
                { name: "AgregarArista", paramCount: 2 },
                { name: "Dfs", returnType: "string", paramCount: 1 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "6 6\n0 1\n0 2\n1 3\n2 3\n3 4\n4 5\n0\n",
            expectedStdout: "DFS: 0 1 3 2 4 5\n",
          },
          { visible: false, stdin: "5 4\n0 1\n0 2\n0 3\n3 4\n0\n", expectedStdout: "DFS: 0 1 2 3 4\n" },
          { visible: false, stdin: "4 3\n3 2\n2 1\n1 0\n3\n", expectedStdout: "DFS: 3 2 1 0\n" },
          { visible: false, stdin: "5 2\n0 1\n2 3\n4\n", expectedStdout: "DFS: 4\n", description: "Vértice aislado" },
        ],
      },
    },
  ],
});
