import { defineLesson } from "../../../../../authoring";

export const leccion05 = defineLesson({
  slug: "deteccion-ciclos",
  title: "Detección de ciclos",
  description:
    "Usa DFS recordando de dónde vienes para saber si un grafo no dirigido tiene un ciclo.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Volver a un lugar ya visitado

En un grafo **no dirigido**, durante un DFS desde \`u\` revisas cada vecino \`w\`:

- \`w\` no visitado → sigue el DFS con \`padre = u\`.
- \`w\` ya visitado y **no es tu padre** → encontraste otro camino hacia un vértice ya visitado: **hay ciclo**.

¿Por qué excluir al padre? Porque la arista por la que llegaste aparece en ambas listas: regresar por ella no es un ciclo.

Hazlo desde cada vértice no visitado: el ciclo puede estar en cualquier componente. Un grafo conexo sin ciclos es un **árbol** y tiene exactamente V − 1 aristas.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static List<int>[] ady;
    static bool[] visitado;

    static bool HayCiclo(int u, int padre)
    {
        visitado[u] = true;
        foreach (int w in ady[u])
        {
            if (!visitado[w])
            {
                if (HayCiclo(w, u)) return true;
            }
            else if (w != padre)
            {
                return true;
            }
        }
        return false;
    }

    static bool Analizar(int v, int[,] aristas)
    {
        ady = new List<int>[v];
        for (int i = 0; i < v; i++) ady[i] = new List<int>();
        for (int k = 0; k < aristas.GetLength(0); k++)
        {
            ady[aristas[k, 0]].Add(aristas[k, 1]);
            ady[aristas[k, 1]].Add(aristas[k, 0]);
        }
        visitado = new bool[v];
        return HayCiclo(0, -1);
    }

    static void Main()
    {
        bool arbol = Analizar(3, new int[,] { { 0, 1 }, { 0, 2 } });
        bool triangulo = Analizar(3, new int[,] { { 0, 1 }, { 1, 2 }, { 2, 0 } });
        Console.WriteLine("Ciclo en el árbol: " + (arbol ? "SI" : "NO"));
        Console.WriteLine("Ciclo en el triángulo: " + (triangulo ? "SI" : "NO"));
    }
}`,
      explanation:
        "En el triángulo: 0 → 1 → 2, y desde 2 aparece el 0, que ya fue visitado y no es el padre de 2 (el padre es 1): ciclo. En el árbol nunca pasa.",
      runnable: true,
      expectedOutput: `Ciclo en el árbol: NO
Ciclo en el triángulo: SI`,
    },
    {
      type: "quiz",
      question:
        "Un grafo no dirigido y conexo tiene 6 vértices y 6 aristas. ¿Qué puedes asegurar?",
      options: [
        "Que no tiene ciclos",
        "Que tiene al menos un ciclo",
        "Que es un árbol",
        "Nada",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Un conexo sin ciclos tendría exactamente 5 aristas.",
        "",
        "Un árbol de 6 vértices tiene 5 aristas, no 6.",
        "Sí se puede: la cuenta de aristas lo delata.",
      ],
      explanation: "Conexo con V − 1 aristas es árbol; cualquier arista extra cierra un ciclo.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la regla: el hueco 0 es la llamada recursiva (pasando `u` como padre) y el hueco 1 es la condición que indica ciclo para un vecino ya visitado.",
      template: `if (!visitado[w])
{
    if ({{0}}) return true;
}
else if ({{1}})
{
    return true;
}`,
      blanks: [{ answer: "HayCiclo(w, u)" }, { answer: "w != padre" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿La red tiene un circuito?

Implementa \`class Grafo\` (campo \`List<int>[] ady\`, \`AgregarArista\` no dirigida) con \`bool TieneCiclo()\`, que lanza el DFS con padre desde cada vértice no visitado. No hay aristas repetidas ni lazos.

**Entrada:** línea 1 \`V E\`; luego \`E\` líneas \`a b\`.

**Salida:** \`Ciclo: SI\` o \`Ciclo: NO\`.`,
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

    public bool TieneCiclo()
    {
        visitado = new bool[ady.Length];
        // TODO
        return false;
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
        Console.WriteLine("Ciclo: " + (g.TieneCiclo() ? "SI" : "NO"));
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

    private bool Dfs(int u, int padre)
    {
        visitado[u] = true;
        foreach (int w in ady[u])
        {
            if (!visitado[w])
            {
                if (Dfs(w, u))
                {
                    return true;
                }
            }
            else if (w != padre)
            {
                return true;
            }
        }
        return false;
    }

    public bool TieneCiclo()
    {
        visitado = new bool[ady.Length];
        for (int v = 0; v < ady.Length; v++)
        {
            if (!visitado[v] && Dfs(v, -1))
            {
                return true;
            }
        }
        return false;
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
        Console.WriteLine("Ciclo: " + (g.TieneCiclo() ? "SI" : "NO"));
    }
}`,
        hints: [
          "¿Por qué no cuenta como ciclo volver al vértice del que llegaste?",
          "Pasa el padre como parámetro del DFS; la raíz de cada recorrido tiene padre -1.",
          "Si el grafo tiene varias componentes, revisa todas: el ciclo puede estar en cualquiera.",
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
                { name: "TieneCiclo", returnType: "bool", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          { visible: true, stdin: "4 4\n0 1\n1 2\n2 3\n3 1\n", expectedStdout: "Ciclo: SI\n" },
          { visible: false, stdin: "4 3\n0 1\n1 2\n2 3\n", expectedStdout: "Ciclo: NO\n", description: "Camino" },
          {
            visible: false,
            stdin: "5 3\n0 1\n2 3\n3 4\n",
            expectedStdout: "Ciclo: NO\n",
            description: "Bosque de dos árboles",
          },
          {
            visible: false,
            stdin: "6 6\n0 1\n1 2\n3 4\n4 5\n5 3\n0 2\n",
            expectedStdout: "Ciclo: SI\n",
            description: "Ciclos en dos componentes",
          },
        ],
      },
    },
  ],
});
