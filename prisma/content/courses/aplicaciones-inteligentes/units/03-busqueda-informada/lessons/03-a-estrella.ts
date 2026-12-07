import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "a-estrella",
  title: "A*: costo real más heurística",
  description:
    "Combina lo recorrido g(n) con lo estimado h(n) para encontrar el camino de menor costo en un grafo con pesos.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# f(n) = g(n) + h(n)

**A*** elige de la **lista abierta** el nodo con menor

- \`g(n)\`: costo **real** desde el inicio hasta \`n\`;
- \`h(n)\`: costo **estimado** de \`n\` a la meta;
- \`f(n) = g(n) + h(n)\`: costo estimado total de un camino que pase por \`n\`.

Si \`h\` es admisible (y consistente), el primer momento en que A* **saca** la meta de la lista abierta, encontró el camino óptimo.

Desempates del curso: menor \`f\`, luego menor \`h\`, luego menor número de nodo. Al expandir \`u\`, para cada vecino \`v\` no cerrado: si \`g(u) + costo < g(v)\`, actualiza \`g(v)\`, su padre y mételo a la abierta si no estaba.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string[] nombres = { "B", "C", "D" };
        int[] g = { 4, 2, 5 };
        int[] h = { 3, 6, 2 };

        int mejor = -1;
        for (int i = 0; i < nombres.Length; i++)
        {
            int f = g[i] + h[i];
            Console.WriteLine(nombres[i] + ": f=" + f);
            if (mejor == -1)
            {
                mejor = i;
                continue;
            }
            int fMejor = g[mejor] + h[mejor];
            if (f < fMejor || (f == fMejor && h[i] < h[mejor])) mejor = i;
        }
        Console.WriteLine("Expandir: " + nombres[mejor]);
    }
}`,
      explanation:
        "B y D empatan con f=7. El desempate por menor h elige D (h=2): está más cerca de la meta según la estimación. C tiene el menor g, pero su f=8 es peor.",
      runnable: true,
      expectedOutput: `B: f=7
C: f=8
D: f=7
Expandir: D`,
    },
    {
      type: "quiz",
      question: "Si usas A* con h(n) = 0 para todos los nodos, ¿a qué algoritmo se reduce?",
      options: [
        "A la búsqueda voraz.",
        "A la búsqueda de costo uniforme (Dijkstra).",
        "A DFS.",
        "A una búsqueda aleatoria.",
      ],
      correctIndex: 1,
      explanation:
        "Con h=0, f=g: siempre expande el nodo de menor costo acumulado, que es exactamente costo uniforme.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada término de A* con su significado.",
      pairs: [
        { left: "g(n)", right: "Costo real recorrido desde el inicio" },
        { left: "h(n)", right: "Costo estimado hasta la meta" },
        { left: "f(n)", right: "Prioridad para elegir de la lista abierta" },
        { left: "Lista cerrada", right: "Nodos ya expandidos que no se reabren" },
      ],
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la prioridad y la **relajación** de una arista: si llegar por `actual` es más barato, se actualiza el costo y el padre de `v` es `actual`.",
      template: `int f = g[x] {{0}} h[x];

if (g[actual] + costo < g[v])
{
    g[v] = g[actual] + costo;
    padre[v] = {{1}};
}`,
      blanks: [
        { answer: "+", hint: "f es una suma." },
        { answer: "actual", hint: "¿Desde qué nodo llegaste a v?" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Ruta óptima con A*

Implementa A* en un grafo **no dirigido** con costos positivos.

Reglas exactas:
- \`g(s) = 0\`; la lista abierta empieza con \`s\`.
- Saca de la abierta el nodo con menor \`f = g + h\`; empate → menor \`h\`; empate → menor número.
- Si es \`t\`, termina. Si no, ciérralo.
- Para cada vecino \`v\` no cerrado: si \`g(u) + costo < g(v)\`, actualiza \`g(v)\` y \`padre(v) = u\`, y mete \`v\` a la abierta si no estaba.

**Entrada**
- Línea 1: \`n m\`.
- Línea 2: los \`n\` valores de \`h\`.
- Siguientes \`m\` líneas: \`u v costo\`.
- Última línea: \`s t\`.

**Salida**
\`\`\`
Costo: c
Camino: s -> ... -> t
\`\`\`
o sólo \`SIN CAMINO\`.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] nm = Console.ReadLine().Split(' ');
        int n = int.Parse(nm[0]);
        int m = int.Parse(nm[1]);
        string[] hs = Console.ReadLine().Split(' ');
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = int.Parse(hs[i]);
        List<int[]>[] adj = new List<int[]>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int[]>();
        for (int i = 0; i < m; i++)
        {
            string[] e = Console.ReadLine().Split(' ');
            int u = int.Parse(e[0]);
            int v = int.Parse(e[1]);
            int w = int.Parse(e[2]);
            adj[u].Add(new int[] { v, w });
            adj[v].Add(new int[] { u, w });
        }
        string[] st = Console.ReadLine().Split(' ');
        int s = int.Parse(st[0]);
        int t = int.Parse(st[1]);

        int[] g = new int[n];
        int[] padre = new int[n];
        bool[] cerrado = new bool[n];
        for (int i = 0; i < n; i++)
        {
            g[i] = int.MaxValue;
            padre[i] = -1;
        }
        // TODO: A*
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] nm = Console.ReadLine().Split(' ');
        int n = int.Parse(nm[0]);
        int m = int.Parse(nm[1]);
        string[] hs = Console.ReadLine().Split(' ');
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = int.Parse(hs[i]);
        List<int[]>[] adj = new List<int[]>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int[]>();
        for (int i = 0; i < m; i++)
        {
            string[] e = Console.ReadLine().Split(' ');
            int u = int.Parse(e[0]);
            int v = int.Parse(e[1]);
            int w = int.Parse(e[2]);
            adj[u].Add(new int[] { v, w });
            adj[v].Add(new int[] { u, w });
        }
        string[] st = Console.ReadLine().Split(' ');
        int s = int.Parse(st[0]);
        int t = int.Parse(st[1]);

        int[] g = new int[n];
        int[] padre = new int[n];
        bool[] cerrado = new bool[n];
        for (int i = 0; i < n; i++)
        {
            g[i] = int.MaxValue;
            padre[i] = -1;
        }

        g[s] = 0;
        List<int> abierta = new List<int>();
        abierta.Add(s);
        bool encontrado = false;
        while (abierta.Count > 0)
        {
            int actual = -1;
            foreach (int x in abierta)
            {
                if (actual == -1)
                {
                    actual = x;
                    continue;
                }
                int fx = g[x] + h[x];
                int fa = g[actual] + h[actual];
                if (fx < fa || (fx == fa && h[x] < h[actual]) || (fx == fa && h[x] == h[actual] && x < actual))
                {
                    actual = x;
                }
            }
            abierta.Remove(actual);
            if (actual == t)
            {
                encontrado = true;
                break;
            }
            cerrado[actual] = true;
            foreach (int[] arista in adj[actual])
            {
                int v = arista[0];
                int costo = arista[1];
                if (cerrado[v]) continue;
                if (g[actual] + costo < g[v])
                {
                    g[v] = g[actual] + costo;
                    padre[v] = actual;
                    if (!abierta.Contains(v)) abierta.Add(v);
                }
            }
        }

        if (!encontrado)
        {
            Console.WriteLine("SIN CAMINO");
            return;
        }
        List<int> camino = new List<int>();
        for (int x = t; x != -1; x = padre[x]) camino.Add(x);
        camino.Reverse();
        Console.WriteLine("Costo: " + g[t]);
        Console.WriteLine("Camino: " + string.Join(" -> ", camino));
    }
}`,
        hints: [
          "¿Qué tres criterios, y en qué orden, deciden qué nodo sale de la abierta?",
          "Un nodo puede entrar a la abierta con un `g` alto y bajar después: actualiza `g` y `padre` cada vez que encuentres un camino más barato.",
          "La meta se acepta cuando SALE de la abierta, no cuando se descubre.",
        ],
        difficulty: "hard",
        xpReward: 35,
        testCases: [
          {
            stdin: "5 6\n6 4 3 1 0\n0 1 2\n0 2 4\n1 2 1\n1 3 7\n2 3 3\n3 4 1\n0 4\n",
            expectedStdout: "Costo: 7\nCamino: 0 -> 1 -> 2 -> 3 -> 4\n",
            visible: true,
            description: "El atajo pasa por tres aristas baratas",
          },
          {
            stdin: "3 1\n0 0 0\n0 1 5\n0 2\n",
            expectedStdout: "SIN CAMINO\n",
            visible: false,
            description: "Meta aislada",
          },
          {
            stdin: "2 1\n0 0\n0 1 3\n1 1\n",
            expectedStdout: "Costo: 0\nCamino: 1\n",
            visible: false,
            description: "Inicio igual a meta",
          },
          {
            stdin: "4 4\n3 1 2 0\n0 1 1\n1 3 10\n0 2 2\n2 3 2\n0 3\n",
            expectedStdout: "Costo: 4\nCamino: 0 -> 2 -> 3\n",
            visible: false,
            description: "A* corrige un g que se descubrió caro",
          },
          {
            stdin: "4 5\n0 0 0 0\n0 1 4\n0 2 1\n2 1 1\n1 3 1\n2 3 5\n0 3\n",
            expectedStdout: "Costo: 3\nCamino: 0 -> 2 -> 1 -> 3\n",
            visible: false,
            description: "h = 0: costo uniforme",
          },
        ],
      },
    },
  ],
});
