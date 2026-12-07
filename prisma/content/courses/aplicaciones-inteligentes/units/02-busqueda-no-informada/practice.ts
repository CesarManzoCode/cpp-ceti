import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "ai-bfs-distancias",
    title: "Distancias con BFS",
    description: "Calcula cuántos pasos separan al inicio de cada nodo del grafo.",
    prompt: `## Distancias desde una estación

Con BFS calcula la distancia (en número de aristas) desde \`s\` a cada nodo de un grafo **no dirigido**.

**Entrada**
- Línea 1: \`n m\`.
- Siguientes \`m\` líneas: \`u v\`.
- Última línea: \`s\`.

**Salida**
- \`n\` líneas, en orden de nodo: \`i: d\`, con \`d = -1\` si el nodo no es alcanzable.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] nm = Console.ReadLine().Split(' ');
        int n = int.Parse(nm[0]);
        int m = int.Parse(nm[1]);
        List<int>[] adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        for (int i = 0; i < m; i++)
        {
            string[] e = Console.ReadLine().Split(' ');
            int u = int.Parse(e[0]);
            int v = int.Parse(e[1]);
            adj[u].Add(v);
            adj[v].Add(u);
        }
        int s = int.Parse(Console.ReadLine());
        int[] dist = new int[n];
        // TODO: inicializa en -1, haz BFS e imprime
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
        List<int>[] adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        for (int i = 0; i < m; i++)
        {
            string[] e = Console.ReadLine().Split(' ');
            int u = int.Parse(e[0]);
            int v = int.Parse(e[1]);
            adj[u].Add(v);
            adj[v].Add(u);
        }
        int s = int.Parse(Console.ReadLine());
        int[] dist = new int[n];
        for (int i = 0; i < n; i++) dist[i] = -1;

        Queue<int> cola = new Queue<int>();
        dist[s] = 0;
        cola.Enqueue(s);
        while (cola.Count > 0)
        {
            int u = cola.Dequeue();
            foreach (int v in adj[u])
            {
                if (dist[v] == -1)
                {
                    dist[v] = dist[u] + 1;
                    cola.Enqueue(v);
                }
            }
        }
        for (int i = 0; i < n; i++) Console.WriteLine(i + ": " + dist[i]);
    }
}`,
    hints: [
      "¿Puedes usar el arreglo de distancias como arreglo de visitados?",
      "Un nodo con `dist == -1` aún no ha sido descubierto.",
      "La distancia de un vecino es la del nodo actual más 1.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "5 4\n0 1\n1 2\n0 3\n3 2\n0\n",
        expectedStdout: "0: 0\n1: 1\n2: 2\n3: 1\n4: -1\n",
        visible: true,
        description: "Un nodo inalcanzable",
      },
      {
        stdin: "4 3\n0 1\n1 2\n2 3\n3\n",
        expectedStdout: "0: 3\n1: 2\n2: 1\n3: 0\n",
        visible: false,
        description: "Cadena desde el final",
      },
      {
        stdin: "3 0\n1\n",
        expectedStdout: "0: -1\n1: 0\n2: -1\n",
        visible: false,
        description: "Sin aristas",
      },
    ],
  },
  {
    slug: "ai-componentes-conexas",
    title: "Componentes conexas",
    description: "Cuenta las islas de un grafo y el tamaño de la mayor con recorridos repetidos.",
    prompt: `## Componentes conexas

Una red de laboratorios está partida en grupos que no se comunican entre sí. Cuenta cuántos grupos (componentes conexas) hay y cuántos nodos tiene el más grande.

Idea: recorre (con BFS o DFS) desde cada nodo que aún no esté visitado; cada recorrido nuevo es una componente.

**Entrada**
- Línea 1: \`n m\`.
- Siguientes \`m\` líneas: \`u v\` (no dirigido).

**Salida**
\`\`\`
Componentes: c
Mayor: t
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] nm = Console.ReadLine().Split(' ');
        int n = int.Parse(nm[0]);
        int m = int.Parse(nm[1]);
        List<int>[] adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        for (int i = 0; i < m; i++)
        {
            string[] e = Console.ReadLine().Split(' ');
            int u = int.Parse(e[0]);
            int v = int.Parse(e[1]);
            adj[u].Add(v);
            adj[v].Add(u);
        }
        // TODO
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
        List<int>[] adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        for (int i = 0; i < m; i++)
        {
            string[] e = Console.ReadLine().Split(' ');
            int u = int.Parse(e[0]);
            int v = int.Parse(e[1]);
            adj[u].Add(v);
            adj[v].Add(u);
        }

        bool[] visitado = new bool[n];
        int componentes = 0;
        int mayor = 0;
        for (int inicio = 0; inicio < n; inicio++)
        {
            if (visitado[inicio]) continue;
            componentes++;
            int tam = 0;
            Queue<int> cola = new Queue<int>();
            cola.Enqueue(inicio);
            visitado[inicio] = true;
            while (cola.Count > 0)
            {
                int u = cola.Dequeue();
                tam++;
                foreach (int v in adj[u])
                {
                    if (!visitado[v])
                    {
                        visitado[v] = true;
                        cola.Enqueue(v);
                    }
                }
            }
            if (tam > mayor) mayor = tam;
        }
        Console.WriteLine("Componentes: " + componentes);
        Console.WriteLine("Mayor: " + mayor);
    }
}`,
    hints: [
      "¿Cuántas veces tienes que lanzar un recorrido para cubrir todos los nodos?",
      "Recorre los nodos de 0 a n-1 y lanza BFS sólo desde los no visitados.",
      "Cuenta cuántos nodos salen de la cola en cada BFS: ese es el tamaño de la componente.",
    ],
    difficulty: "medium",
    xpReward: 26,
    testCases: [
      {
        stdin: "6 3\n0 1\n1 2\n3 4\n",
        expectedStdout: "Componentes: 3\nMayor: 3\n",
        visible: true,
        description: "Tres grupos",
      },
      {
        stdin: "4 0\n",
        expectedStdout: "Componentes: 4\nMayor: 1\n",
        visible: false,
        description: "Nodos aislados",
      },
      {
        stdin: "5 5\n0 1\n1 2\n2 3\n3 4\n4 0\n",
        expectedStdout: "Componentes: 1\nMayor: 5\n",
        visible: false,
        description: "Un solo ciclo",
      },
      {
        stdin: "1 0\n",
        expectedStdout: "Componentes: 1\nMayor: 1\n",
        visible: false,
        description: "Un solo nodo",
      },
    ],
  },
  {
    slug: "ai-celdas-alcanzables",
    title: "Celdas alcanzables",
    description: "Cuenta cuántas celdas libres puede visitar un robot desde su posición.",
    prompt: `## Área que cubre el robot

Un robot de limpieza parte de \`S\` y se mueve en 4 direcciones por celdas libres. Cuenta cuántas celdas puede alcanzar, **incluida** la de inicio.

**Entrada**
- Línea 1: \`filas columnas\`.
- Siguientes líneas: el mapa con \`.\` libre, \`#\` pared y una \`S\`.

**Salida**
- \`Alcanzables: k\``,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] dim = Console.ReadLine().Split(' ');
        int filas = int.Parse(dim[0]);
        int columnas = int.Parse(dim[1]);
        string[] mapa = new string[filas];
        int sf = 0, sc = 0;
        for (int i = 0; i < filas; i++)
        {
            mapa[i] = Console.ReadLine();
            int j = mapa[i].IndexOf('S');
            if (j >= 0) { sf = i; sc = j; }
        }
        // TODO: BFS o DFS desde S contando celdas
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] dim = Console.ReadLine().Split(' ');
        int filas = int.Parse(dim[0]);
        int columnas = int.Parse(dim[1]);
        string[] mapa = new string[filas];
        int sf = 0, sc = 0;
        for (int i = 0; i < filas; i++)
        {
            mapa[i] = Console.ReadLine();
            int j = mapa[i].IndexOf('S');
            if (j >= 0) { sf = i; sc = j; }
        }

        int[] df = { -1, 1, 0, 0 };
        int[] dc = { 0, 0, -1, 1 };
        bool[,] visitado = new bool[filas, columnas];
        Queue<int> cola = new Queue<int>();
        cola.Enqueue(sf * columnas + sc);
        visitado[sf, sc] = true;
        int total = 0;
        while (cola.Count > 0)
        {
            int x = cola.Dequeue();
            total++;
            int f = x / columnas;
            int c = x % columnas;
            for (int k = 0; k < 4; k++)
            {
                int nf = f + df[k];
                int nc = c + dc[k];
                if (nf < 0 || nf >= filas || nc < 0 || nc >= columnas) continue;
                if (mapa[nf][nc] == '#' || visitado[nf, nc]) continue;
                visitado[nf, nc] = true;
                cola.Enqueue(nf * columnas + nc);
            }
        }
        Console.WriteLine("Alcanzables: " + total);
    }
}`,
    hints: [
      "¿Es lo mismo que contar nodos de una componente conexa?",
      "Recorre con BFS desde S y cuenta las celdas que salen de la cola.",
      "Revisa los límites del mapa antes de leer una celda vecina.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: "3 4\nS..#\n##.#\n...#\n",
        expectedStdout: "Alcanzables: 7\n",
        visible: true,
        description: "Pasillo en forma de S",
      },
      {
        stdin: "2 2\nS#\n#.\n",
        expectedStdout: "Alcanzables: 1\n",
        visible: false,
        description: "Encerrado",
      },
      {
        stdin: "1 4\n.S..\n",
        expectedStdout: "Alcanzables: 4\n",
        visible: false,
        description: "Una fila",
      },
      {
        stdin: "3 3\n...\n.S.\n...\n",
        expectedStdout: "Alcanzables: 9\n",
        visible: false,
        description: "Sin paredes",
      },
    ],
  },
  {
    slug: "ai-camino-grafo",
    title: "Camino más corto en un grafo",
    description: "Reconstruye la secuencia de nodos del camino más corto con BFS y padres.",
    prompt: `## Ruta con menos transbordos

Encuentra con BFS el camino con menos aristas de \`s\` a \`t\` en un grafo **no dirigido**.

Convenciones: vecinos en **orden ascendente**; el padre de un nodo es el nodo desde el que se descubrió por primera vez.

**Entrada**
- Línea 1: \`n m\`.
- Siguientes \`m\` líneas: \`u v\`.
- Última línea: \`s t\`.

**Salida**
- \`Camino: s -> ... -> t\` (nodos separados por \` -> \`), o \`SIN CAMINO\`.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] nm = Console.ReadLine().Split(' ');
        int n = int.Parse(nm[0]);
        int m = int.Parse(nm[1]);
        List<int>[] adj = new List<int>[n];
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
        // TODO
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
        List<int>[] adj = new List<int>[n];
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

        bool[] visitado = new bool[n];
        int[] padre = new int[n];
        for (int i = 0; i < n; i++) padre[i] = -1;
        Queue<int> cola = new Queue<int>();
        cola.Enqueue(s);
        visitado[s] = true;
        while (cola.Count > 0)
        {
            int u = cola.Dequeue();
            if (u == t) break;
            foreach (int v in adj[u])
            {
                if (!visitado[v])
                {
                    visitado[v] = true;
                    padre[v] = u;
                    cola.Enqueue(v);
                }
            }
        }

        if (!visitado[t])
        {
            Console.WriteLine("SIN CAMINO");
            return;
        }
        List<int> camino = new List<int>();
        int actual = t;
        while (actual != -1)
        {
            camino.Add(actual);
            actual = padre[actual];
        }
        camino.Reverse();
        Console.WriteLine("Camino: " + string.Join(" -> ", camino));
    }
}`,
    hints: [
      "¿Qué valor de padre identifica al nodo inicial?",
      "Guarda `padre[v] = u` en el momento en que descubres a `v`.",
      "Sigue los padres desde `t` hasta `-1` y luego invierte la lista.",
    ],
    difficulty: "hard",
    xpReward: 30,
    testCases: [
      {
        stdin: "6 6\n0 1\n0 2\n1 3\n2 4\n4 5\n3 5\n0 5\n",
        expectedStdout: "Camino: 0 -> 1 -> 3 -> 5\n",
        visible: true,
        description: "Dos caminos de igual largo: gana el orden ascendente",
      },
      {
        stdin: "4 2\n0 1\n2 3\n0 3\n",
        expectedStdout: "SIN CAMINO\n",
        visible: false,
        description: "Meta inalcanzable",
      },
      {
        stdin: "3 2\n0 1\n1 2\n2 0\n",
        expectedStdout: "Camino: 2 -> 1 -> 0\n",
        visible: false,
        description: "Recorrido inverso",
      },
      {
        stdin: "2 0\n1 1\n",
        expectedStdout: "Camino: 1\n",
        visible: false,
        description: "Inicio igual a meta",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
