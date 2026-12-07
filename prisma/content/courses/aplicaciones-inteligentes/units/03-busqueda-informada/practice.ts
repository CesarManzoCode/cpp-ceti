import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "ai-ranking-heuristico",
    title: "Ranking por heurística",
    description: "Ordena destinos por distancia Manhattan con un desempate alfabético.",
    prompt: `## Ranking de sucursales

Ordena las sucursales según su distancia Manhattan a la bodega.

**Entrada**
- Línea 1: \`x y\` de la bodega.
- Línea 2: \`n\`.
- Siguientes \`n\` líneas: \`nombre x y\`.

**Salida**
- \`n\` líneas \`nombre: d\`, de menor a mayor distancia; empate → nombre en orden alfabético **ordinal** (\`string.CompareOrdinal\`).`,
    starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        string[] b = Console.ReadLine().Split(' ');
        int bx = int.Parse(b[0]);
        int by = int.Parse(b[1]);
        int n = int.Parse(Console.ReadLine());
        List<string> nombres = new List<string>();
        List<int> distancias = new List<int>();
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            // TODO: guarda nombre y distancia
        }
        // TODO: ordena e imprime
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        string[] b = Console.ReadLine().Split(' ');
        int bx = int.Parse(b[0]);
        int by = int.Parse(b[1]);
        int n = int.Parse(Console.ReadLine());
        List<string> nombres = new List<string>();
        List<int> distancias = new List<int>();
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            nombres.Add(p[0]);
            distancias.Add(Math.Abs(int.Parse(p[1]) - bx) + Math.Abs(int.Parse(p[2]) - by));
        }
        var orden = Enumerable.Range(0, n)
            .OrderBy(i => distancias[i])
            .ThenBy(i => nombres[i], StringComparer.Ordinal);
        foreach (int i in orden)
        {
            Console.WriteLine(nombres[i] + ": " + distancias[i]);
        }
    }
}`,
    hints: [
      "¿Cómo ordenas por un criterio y, si empatan, por otro?",
      "Con LINQ: `OrderBy(...).ThenBy(..., StringComparer.Ordinal)` sobre los índices.",
      "La distancia es `|x - bx| + |y - by|`.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "0 0\n4\nTonala 3 4\nZapopan 1 1\nTlaquepaque 2 0\nChapala 5 5\n",
        expectedStdout: "Tlaquepaque: 2\nZapopan: 2\nTonala: 7\nChapala: 10\n",
        visible: true,
        description: "Empate resuelto por nombre",
      },
      {
        stdin: "10 10\n2\nB 10 10\nA 0 0\n",
        expectedStdout: "B: 0\nA: 20\n",
        visible: false,
        description: "La distancia manda sobre el nombre",
      },
      {
        stdin: "2 2\n3\nC 1 1\nB 3 3\nA 2 4\n",
        expectedStdout: "A: 2\nB: 2\nC: 2\n",
        visible: false,
        description: "Todos empatados",
      },
    ],
  },
  {
    slug: "ai-costo-uniforme",
    title: "Búsqueda de costo uniforme",
    description: "Encuentra el costo mínimo entre dos nodos expandiendo siempre el de menor g.",
    prompt: `## Costo uniforme (A* con h = 0)

Calcula el costo mínimo de \`s\` a \`t\` en un grafo **no dirigido** con costos positivos, expandiendo siempre el nodo abierto con menor costo acumulado \`g\`.

**Entrada**
- Línea 1: \`n m\`.
- Siguientes \`m\` líneas: \`u v costo\`.
- Última línea: \`s t\`.

**Salida**
- \`Costo: c\` o \`SIN CAMINO\`.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] nm = Console.ReadLine().Split(' ');
        int n = int.Parse(nm[0]);
        int m = int.Parse(nm[1]);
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
        bool[] cerrado = new bool[n];
        for (int i = 0; i < n; i++) g[i] = int.MaxValue;
        g[s] = 0;
        while (true)
        {
            int actual = -1;
            for (int i = 0; i < n; i++)
            {
                if (!cerrado[i] && g[i] != int.MaxValue && (actual == -1 || g[i] < g[actual])) actual = i;
            }
            if (actual == -1 || actual == t) break;
            cerrado[actual] = true;
            foreach (int[] arista in adj[actual])
            {
                int v = arista[0];
                if (!cerrado[v] && g[actual] + arista[1] < g[v]) g[v] = g[actual] + arista[1];
            }
        }
        if (g[t] == int.MaxValue) Console.WriteLine("SIN CAMINO");
        else Console.WriteLine("Costo: " + g[t]);
    }
}`,
    hints: [
      "¿Qué nodo debe expandirse primero si todavía no sabes nada de la meta?",
      "Elige el no cerrado con menor `g` (ignora los que siguen en infinito).",
      "Si ya no queda ningún nodo con `g` finito por expandir, la meta es inalcanzable.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: "4 5\n0 1 4\n0 2 1\n2 1 1\n1 3 1\n2 3 5\n0 3\n",
        expectedStdout: "Costo: 3\n",
        visible: true,
        description: "Tres aristas baratas ganan a dos caras",
      },
      {
        stdin: "3 1\n0 1 2\n0 2\n",
        expectedStdout: "SIN CAMINO\n",
        visible: false,
        description: "Meta aislada",
      },
      {
        stdin: "5 6\n0 1 2\n0 2 4\n1 2 1\n1 3 7\n2 3 3\n3 4 1\n4 0\n",
        expectedStdout: "Costo: 7\n",
        visible: false,
        description: "Recorrido en sentido inverso",
      },
      {
        stdin: "2 1\n0 1 9\n1 1\n",
        expectedStdout: "Costo: 0\n",
        visible: false,
        description: "Inicio igual a meta",
      },
    ],
  },
  {
    slug: "ai-astar-lodo",
    title: "A* con terreno de lodo",
    description: "A* en una cuadrícula donde algunas celdas cuestan más que otras.",
    prompt: `## El robot y el lodo

Un robot cruza el patio de \`S\` a \`G\` moviéndose en 4 direcciones. **Entrar** a una celda cuesta:
- \`.\` o \`G\`: 1
- \`~\` (lodo): 3
- \`#\`: no se puede entrar.

Usa A* con \`h\` = distancia Manhattan (sigue siendo admisible porque ningún paso cuesta menos de 1) y reporta el costo mínimo.

**Entrada**
- Línea 1: \`filas columnas\`.
- Siguientes líneas: el mapa.

**Salida**
- \`Costo: c\` o \`SIN CAMINO\`.`,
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
        int sf = 0, sc = 0, gf = 0, gc = 0;
        for (int i = 0; i < filas; i++)
        {
            mapa[i] = Console.ReadLine();
            for (int j = 0; j < columnas; j++)
            {
                if (mapa[i][j] == 'S') { sf = i; sc = j; }
                if (mapa[i][j] == 'G') { gf = i; gc = j; }
            }
        }
        // TODO: A* con costo por celda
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
        int sf = 0, sc = 0, gf = 0, gc = 0;
        for (int i = 0; i < filas; i++)
        {
            mapa[i] = Console.ReadLine();
            for (int j = 0; j < columnas; j++)
            {
                if (mapa[i][j] == 'S') { sf = i; sc = j; }
                if (mapa[i][j] == 'G') { gf = i; gc = j; }
            }
        }

        int total = filas * columnas;
        int[] g = new int[total];
        bool[] cerrado = new bool[total];
        for (int i = 0; i < total; i++) g[i] = int.MaxValue;
        int inicio = sf * columnas + sc;
        int meta = gf * columnas + gc;
        g[inicio] = 0;
        List<int> abierta = new List<int>();
        abierta.Add(inicio);
        int[] df = { -1, 1, 0, 0 };
        int[] dc = { 0, 0, -1, 1 };
        bool encontrado = false;

        while (abierta.Count > 0)
        {
            int actual = abierta[0];
            foreach (int x in abierta)
            {
                int fx = g[x] + Math.Abs(x / columnas - gf) + Math.Abs(x % columnas - gc);
                int fa = g[actual] + Math.Abs(actual / columnas - gf) + Math.Abs(actual % columnas - gc);
                if (fx < fa) actual = x;
            }
            abierta.Remove(actual);
            if (actual == meta)
            {
                encontrado = true;
                break;
            }
            cerrado[actual] = true;
            int f = actual / columnas;
            int c = actual % columnas;
            for (int k = 0; k < 4; k++)
            {
                int nf = f + df[k];
                int nc = c + dc[k];
                if (nf < 0 || nf >= filas || nc < 0 || nc >= columnas) continue;
                char celda = mapa[nf][nc];
                if (celda == '#') continue;
                int v = nf * columnas + nc;
                if (cerrado[v]) continue;
                int costo = celda == '~' ? 3 : 1;
                if (g[actual] + costo < g[v])
                {
                    g[v] = g[actual] + costo;
                    if (!abierta.Contains(v)) abierta.Add(v);
                }
            }
        }
        if (encontrado) Console.WriteLine("Costo: " + g[meta]);
        else Console.WriteLine("SIN CAMINO");
    }
}`,
    hints: [
      "¿Dónde entra el costo del terreno: en g o en h?",
      "Al relajar un vecino suma 3 si es `~` y 1 en otro caso.",
      "El costo óptimo no depende de cómo desempates; sólo reporta `g` de la meta.",
    ],
    difficulty: "hard",
    xpReward: 30,
    testCases: [
      {
        stdin: "3 3\nS~.\n.#.\n..G\n",
        expectedStdout: "Costo: 4\n",
        visible: true,
        description: "Rodear el lodo conviene",
      },
      {
        stdin: "1 4\nS~~G\n",
        expectedStdout: "Costo: 7\n",
        visible: false,
        description: "Obligado a cruzar lodo",
      },
      {
        stdin: "2 2\nS#\n#G\n",
        expectedStdout: "SIN CAMINO\n",
        visible: false,
        description: "Sin paso",
      },
      {
        stdin: "2 3\nS~G\n...\n",
        expectedStdout: "Costo: 4\n",
        visible: false,
        description: "Dos rutas con el mismo costo",
      },
    ],
  },
  {
    slug: "ai-voraz-vs-a-estrella",
    title: "Voraz contra A*",
    description: "Compara el costo del camino que encuentra cada búsqueda en el mismo grafo.",
    prompt: `## ¿Cuánto cuesta ser voraz?

Corre en el mismo grafo **no dirigido** la búsqueda voraz y A*, y reporta el costo del camino que encuentra cada una.

- **Voraz**: frontera con \`s\` descubierto; saca el de menor \`h\` (empate → menor número); si es \`t\` termina; agrega vecinos no descubiertos con **padre = el nodo expandido**. El costo es la suma de aristas del camino de padres.
- **A***: igual que en la lección (menor \`f\`, luego menor \`h\`, luego menor número; relajación con \`g\`).

**Entrada**
- Línea 1: \`n m\`.
- Línea 2: los \`n\` valores de \`h\`.
- Siguientes \`m\` líneas: \`u v costo\`.
- Última línea: \`s t\`.

**Salida**
\`\`\`
Voraz: c1
A*: c2
\`\`\`
Usa \`SIN CAMINO\` en lugar del número cuando no se alcanza \`t\`.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static int n;
    static int[] h;
    static List<int[]>[] adj;

    static int Voraz(int s, int t)
    {
        // TODO: devuelve el costo del camino o -1
        return -1;
    }

    static int AEstrella(int s, int t)
    {
        // TODO: devuelve el costo óptimo o -1
        return -1;
    }

    static void Main()
    {
        string[] nm = Console.ReadLine().Split(' ');
        n = int.Parse(nm[0]);
        int m = int.Parse(nm[1]);
        string[] hs = Console.ReadLine().Split(' ');
        h = new int[n];
        for (int i = 0; i < n; i++) h[i] = int.Parse(hs[i]);
        adj = new List<int[]>[n];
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

        int cv = Voraz(s, t);
        int ca = AEstrella(s, t);
        Console.WriteLine("Voraz: " + (cv < 0 ? "SIN CAMINO" : cv.ToString()));
        Console.WriteLine("A*: " + (ca < 0 ? "SIN CAMINO" : ca.ToString()));
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static int n;
    static int[] h;
    static List<int[]>[] adj;

    static int Voraz(int s, int t)
    {
        bool[] descubierto = new bool[n];
        int[] padre = new int[n];
        int[] costoPadre = new int[n];
        for (int i = 0; i < n; i++) padre[i] = -1;
        List<int> frontera = new List<int>();
        frontera.Add(s);
        descubierto[s] = true;
        while (frontera.Count > 0)
        {
            int mejor = -1;
            foreach (int x in frontera)
            {
                if (mejor == -1 || h[x] < h[mejor] || (h[x] == h[mejor] && x < mejor)) mejor = x;
            }
            frontera.Remove(mejor);
            if (mejor == t)
            {
                int total = 0;
                for (int x = t; x != s; x = padre[x]) total += costoPadre[x];
                return total;
            }
            foreach (int[] arista in adj[mejor])
            {
                int v = arista[0];
                if (!descubierto[v])
                {
                    descubierto[v] = true;
                    padre[v] = mejor;
                    costoPadre[v] = arista[1];
                    frontera.Add(v);
                }
            }
        }
        return -1;
    }

    static int AEstrella(int s, int t)
    {
        int[] g = new int[n];
        bool[] cerrado = new bool[n];
        for (int i = 0; i < n; i++) g[i] = int.MaxValue;
        g[s] = 0;
        List<int> abierta = new List<int>();
        abierta.Add(s);
        while (abierta.Count > 0)
        {
            int actual = abierta[0];
            foreach (int x in abierta)
            {
                int fx = g[x] + h[x];
                int fa = g[actual] + h[actual];
                if (fx < fa || (fx == fa && h[x] < h[actual]) || (fx == fa && h[x] == h[actual] && x < actual)) actual = x;
            }
            abierta.Remove(actual);
            if (actual == t) return g[t];
            cerrado[actual] = true;
            foreach (int[] arista in adj[actual])
            {
                int v = arista[0];
                if (cerrado[v]) continue;
                if (g[actual] + arista[1] < g[v])
                {
                    g[v] = g[actual] + arista[1];
                    if (!abierta.Contains(v)) abierta.Add(v);
                }
            }
        }
        return -1;
    }

    static void Main()
    {
        string[] nm = Console.ReadLine().Split(' ');
        n = int.Parse(nm[0]);
        int m = int.Parse(nm[1]);
        string[] hs = Console.ReadLine().Split(' ');
        h = new int[n];
        for (int i = 0; i < n; i++) h[i] = int.Parse(hs[i]);
        adj = new List<int[]>[n];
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

        int cv = Voraz(s, t);
        int ca = AEstrella(s, t);
        Console.WriteLine("Voraz: " + (cv < 0 ? "SIN CAMINO" : cv.ToString()));
        Console.WriteLine("A*: " + (ca < 0 ? "SIN CAMINO" : ca.ToString()));
    }
}`,
    hints: [
      "¿Qué información extra necesitas guardar en la voraz para poder sumar el costo del camino al final?",
      "Guarda `costoPadre[v]` con el peso de la arista por la que descubriste a `v`.",
      "Para A* reutiliza tu solución de la lección; sólo devuelve `g[t]`.",
    ],
    difficulty: "hard",
    xpReward: 32,
    testCases: [
      {
        stdin: "4 4\n3 1 2 0\n0 1 1\n1 3 10\n0 2 2\n2 3 2\n0 3\n",
        expectedStdout: "Voraz: 11\nA*: 4\n",
        visible: true,
        description: "La heurística engaña a la voraz",
      },
      {
        stdin: "5 6\n6 4 3 1 0\n0 1 2\n0 2 4\n1 2 1\n1 3 7\n2 3 3\n3 4 1\n0 4\n",
        expectedStdout: "Voraz: 8\nA*: 7\n",
        visible: false,
        description: "Diferencia pequeña",
      },
      {
        stdin: "3 2\n2 1 0\n0 1 5\n1 2 5\n0 2\n",
        expectedStdout: "Voraz: 10\nA*: 10\n",
        visible: false,
        description: "Un solo camino",
      },
      {
        stdin: "3 1\n1 1 0\n0 1 1\n0 2\n",
        expectedStdout: "Voraz: SIN CAMINO\nA*: SIN CAMINO\n",
        visible: false,
        description: "Meta inalcanzable",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
