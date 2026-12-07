import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "busqueda-en-profundidad",
  title: "Búsqueda en profundidad (DFS)",
  description:
    "Recorre un grafo yendo tan profundo como se pueda antes de retroceder, con recursión, y compáralo con BFS.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# DFS: primero lo más profundo

La **búsqueda en profundidad** sigue un camino hasta que ya no puede avanzar y entonces **retrocede** al último punto con opciones pendientes.

- Su frontera es una **pila** (LIFO). La recursión usa la pila de llamadas, así que DFS se escribe naturalmente como función recursiva.
- Usa **poca memoria**: sólo guarda la rama actual.
- **No** garantiza el camino más corto.

Convención: vecinos en **orden ascendente**; un nodo se marca visitado al entrar a la función.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static List<int>[] adj;
    static bool[] visitado;
    static List<int> orden = new List<int>();

    static void Dfs(int u)
    {
        visitado[u] = true;
        orden.Add(u);
        foreach (int v in adj[u])
        {
            if (!visitado[v]) Dfs(v);
        }
    }

    static void Main()
    {
        int n = 6;
        int[,] aristas = { { 0, 3 }, { 0, 1 }, { 1, 4 }, { 3, 2 }, { 4, 5 }, { 2, 5 } };
        adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        for (int i = 0; i < aristas.GetLength(0); i++)
        {
            adj[aristas[i, 0]].Add(aristas[i, 1]);
            adj[aristas[i, 1]].Add(aristas[i, 0]);
        }
        for (int i = 0; i < n; i++) adj[i].Sort();

        visitado = new bool[n];
        Dfs(0);
        Console.WriteLine("Orden DFS: " + string.Join(" ", orden));
    }
}`,
      explanation:
        "Es el mismo grafo de la lección de BFS. BFS daba `0 1 3 4 2 5`; DFS se va 0 → 1 → 4 → 5 → 2 → 3 sin regresar hasta toparse con nodos ya visitados.",
      runnable: true,
      expectedOutput: "Orden DFS: 0 1 4 5 2 3",
    },
    {
      type: "quiz",
      question: "Buscas la salida de un laberinto con el MENOR número de pasos. ¿Qué recorrido eliges?",
      options: [
        "DFS, porque usa menos memoria.",
        "BFS, porque explora por niveles y el primer encuentro con la meta es el más corto.",
        "Cualquiera: los dos garantizan el camino más corto.",
        "Ninguno: hace falta una heurística.",
      ],
      correctIndex: 1,
      explanation:
        "Con pasos de igual costo, BFS encuentra el camino mínimo. DFS puede encontrar uno larguísimo primero.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada característica con el recorrido.",
      pairs: [
        { left: "Frontera como cola FIFO", right: "BFS" },
        { left: "Frontera como pila o recursión", right: "DFS" },
        { left: "Camino más corto en número de pasos", right: "Garantía de BFS" },
        { left: "Guarda sólo la rama actual", right: "Ventaja de memoria de DFS" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Completa la DFS recursiva: marca el nodo y llama a la **misma función** para cada vecino no visitado.",
      template: `static void Dfs(int u)
{
    visitado[u] = {{0}};
    orden.Add(u);
    foreach (int v in adj[u])
        if (!visitado[v]) {{1}}(v);
}`,
      blanks: [
        { answer: "true", hint: "Valor booleano." },
        { answer: "Dfs", hint: "La función se llama a sí misma." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿Se puede llegar? (DFS)

Recorre con DFS recursiva el grafo **no dirigido** desde \`s\` y responde si \`t\` es alcanzable.

Convenciones: vecinos en **orden ascendente**; marca visitado al entrar a la función. El recorrido continúa completo aunque encuentre \`t\`.

**Entrada**
- Línea 1: \`n m\`.
- Siguientes \`m\` líneas: \`u v\`.
- Última línea: \`s t\`.

**Salida**
\`\`\`
Orden: <nodos en orden de visita>
Llega a t: SI
\`\`\`
(con el número de \`t\` en lugar de la letra, y \`SI\` o \`NO\`).`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static List<int>[] adj;
    static bool[] visitado;
    static List<int> orden = new List<int>();

    static void Dfs(int u)
    {
        // TODO
    }

    static void Main()
    {
        string[] nm = Console.ReadLine().Split(' ');
        int n = int.Parse(nm[0]);
        int m = int.Parse(nm[1]);
        adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        for (int i = 0; i < m; i++)
        {
            string[] e = Console.ReadLine().Split(' ');
            int u = int.Parse(e[0]);
            int v = int.Parse(e[1]);
            adj[u].Add(v);
            adj[v].Add(u);
        }
        string[] st = Console.ReadLine().Split(' ');
        int s = int.Parse(st[0]);
        int t = int.Parse(st[1]);

        // TODO: ordena, recorre e imprime
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static List<int>[] adj;
    static bool[] visitado;
    static List<int> orden = new List<int>();

    static void Dfs(int u)
    {
        visitado[u] = true;
        orden.Add(u);
        foreach (int v in adj[u])
        {
            if (!visitado[v]) Dfs(v);
        }
    }

    static void Main()
    {
        string[] nm = Console.ReadLine().Split(' ');
        int n = int.Parse(nm[0]);
        int m = int.Parse(nm[1]);
        adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        for (int i = 0; i < m; i++)
        {
            string[] e = Console.ReadLine().Split(' ');
            int u = int.Parse(e[0]);
            int v = int.Parse(e[1]);
            adj[u].Add(v);
            adj[v].Add(u);
        }
        string[] st = Console.ReadLine().Split(' ');
        int s = int.Parse(st[0]);
        int t = int.Parse(st[1]);

        for (int i = 0; i < n; i++) adj[i].Sort();
        visitado = new bool[n];
        Dfs(s);
        Console.WriteLine("Orden: " + string.Join(" ", orden));
        Console.WriteLine("Llega a " + t + ": " + (visitado[t] ? "SI" : "NO"));
    }
}`,
        hints: [
          "¿Qué tiene que pasar con `visitado[u]` antes de explorar a los vecinos de `u`?",
          "No olvides ordenar las listas de adyacencia antes de llamar a `Dfs(s)`.",
          "Al terminar, `visitado[t]` te dice si `t` fue alcanzado.",
        ],
        difficulty: "medium",
        xpReward: 26,
        testCases: [
          {
            stdin: "6 6\n0 4\n0 2\n4 1\n2 5\n1 3\n5 3\n0 3\n",
            expectedStdout: "Orden: 0 2 5 3 1 4\nLlega a 3: SI\n",
            visible: true,
            description: "Ciclo de seis nodos",
          },
          {
            stdin: "5 2\n0 1\n3 4\n0 4\n",
            expectedStdout: "Orden: 0 1\nLlega a 4: NO\n",
            visible: false,
            description: "Meta en otro componente",
          },
          {
            stdin: "4 3\n0 1\n1 2\n2 3\n3 0\n",
            expectedStdout: "Orden: 3 2 1 0\nLlega a 0: SI\n",
            visible: false,
            description: "Cadena recorrida desde un extremo",
          },
          {
            stdin: "3 0\n2 2\n",
            expectedStdout: "Orden: 2\nLlega a 2: SI\n",
            visible: false,
            description: "Inicio igual a la meta",
          },
        ],
      },
    },
  ],
});
