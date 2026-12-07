import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "pa1-grafo-laberinto",
    title: "Salir del laberinto con BFS",
    description: "Trata cada casilla de una cuadrícula como vértice y encuentra el camino más corto.",
    prompt: `## Laberinto del taller

Una cuadrícula tiene \`S\` (inicio), \`E\` (salida), \`.\` (libre) y \`#\` (pared). Te mueves arriba, abajo, izquierda o derecha, nunca a una pared ni fuera de la cuadrícula. Cada casilla es un vértice y cada movimiento una arista: usa **BFS** (puedes usar \`Queue<int>\` como cola auxiliar) para obtener el mínimo de pasos.

**Entrada:** línea 1 \`R C\` (renglones y columnas); luego \`R\` líneas de \`C\` caracteres. Hay exactamente una \`S\` y una \`E\`.

**Salida:** \`Pasos: <mínimo>\` o \`Sin salida\` si la \`E\` no es alcanzable.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] cab = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int r = int.Parse(cab[0]);
        int c = int.Parse(cab[1]);
        string[] mapa = new string[r];
        for (int i = 0; i < r; i++) mapa[i] = Console.ReadLine();

        // TODO: BFS desde la S; codifica la casilla (f, k) como f * c + k
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] cab = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int r = int.Parse(cab[0]);
        int c = int.Parse(cab[1]);
        string[] mapa = new string[r];
        for (int i = 0; i < r; i++) mapa[i] = Console.ReadLine();

        int inicio = 0;
        int salida = 0;
        for (int f = 0; f < r; f++)
        {
            for (int k = 0; k < c; k++)
            {
                if (mapa[f][k] == 'S') inicio = f * c + k;
                if (mapa[f][k] == 'E') salida = f * c + k;
            }
        }

        int[] dist = new int[r * c];
        for (int i = 0; i < dist.Length; i++) dist[i] = -1;
        int[] df = { -1, 1, 0, 0 };
        int[] dk = { 0, 0, -1, 1 };
        Queue<int> cola = new Queue<int>();
        dist[inicio] = 0;
        cola.Enqueue(inicio);
        while (cola.Count > 0)
        {
            int u = cola.Dequeue();
            int f = u / c;
            int k = u % c;
            for (int d = 0; d < 4; d++)
            {
                int nf = f + df[d];
                int nk = k + dk[d];
                if (nf < 0 || nf >= r || nk < 0 || nk >= c) continue;
                if (mapa[nf][nk] == '#') continue;
                int w = nf * c + nk;
                if (dist[w] == -1)
                {
                    dist[w] = dist[u] + 1;
                    cola.Enqueue(w);
                }
            }
        }

        if (dist[salida] == -1)
        {
            Console.WriteLine("Sin salida");
        }
        else
        {
            Console.WriteLine("Pasos: " + dist[salida]);
        }
    }
}`,
    hints: [
      "¿Quiénes son los vecinos de la casilla (f, k)?",
      "Numera la casilla como `f * C + k` para usar un solo arreglo `dist`; recupérala con `/` y `%`.",
      "Antes de encolar un vecino revisa que esté dentro de la cuadrícula, que no sea `#` y que su `dist` siga en -1.",
    ],
    difficulty: "medium",
    xpReward: 30,
    testCases: [
      { visible: true, stdin: "3 4\nS..#\n.#..\n...E\n", expectedStdout: "Pasos: 5\n" },
      { visible: false, stdin: "2 2\nS#\n#E\n", expectedStdout: "Sin salida\n" },
      { visible: false, stdin: "1 5\nS...E\n", expectedStdout: "Pasos: 4\n" },
      {
        visible: false,
        stdin: "3 3\nS#E\n.#.\n...\n",
        expectedStdout: "Pasos: 6\n",
        description: "Hay que rodear la pared",
      },
    ],
  },
  {
    slug: "pa1-grafo-bipartito",
    title: "¿Se puede dividir en dos equipos?",
    description: "Colorea el grafo con dos colores usando BFS y detecta conflictos.",
    prompt: `## Dos equipos sin rivales juntos

Cada arista une a dos estudiantes que **no** pueden quedar en el mismo equipo. ¿Se pueden repartir en dos equipos? Eso es preguntar si el grafo es **bipartito**.

Implementa \`class Grafo\` (campo \`List<int>[] ady\`, \`AgregarArista\` no dirigida) con \`bool EsBipartito()\`: colorea con 0 y 1 mediante BFS desde cada vértice sin color; si una arista une dos vértices del mismo color, no es bipartito. Puedes usar \`Queue<int>\` como cola auxiliar.

**Entrada:** línea 1 \`V E\`; luego \`E\` líneas \`a b\`.

**Salida:** \`Bipartito: SI\` o \`Bipartito: NO\`.`,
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
        ady[a].Add(b);
        ady[b].Add(a);
    }

    public bool EsBipartito()
    {
        // TODO
        return true;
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
        Console.WriteLine("Bipartito: " + (g.EsBipartito() ? "SI" : "NO"));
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

    public bool EsBipartito()
    {
        int[] color = new int[ady.Length];
        for (int i = 0; i < color.Length; i++) color[i] = -1;
        for (int s = 0; s < ady.Length; s++)
        {
            if (color[s] != -1) continue;
            color[s] = 0;
            Queue<int> cola = new Queue<int>();
            cola.Enqueue(s);
            while (cola.Count > 0)
            {
                int u = cola.Dequeue();
                foreach (int w in ady[u])
                {
                    if (color[w] == -1)
                    {
                        color[w] = 1 - color[u];
                        cola.Enqueue(w);
                    }
                    else if (color[w] == color[u])
                    {
                        return false;
                    }
                }
            }
        }
        return true;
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
        Console.WriteLine("Bipartito: " + (g.EsBipartito() ? "SI" : "NO"));
    }
}`,
    hints: [
      "Si `u` está en el equipo 0, ¿en qué equipo deben quedar todos sus vecinos?",
      "Usa un arreglo `color` lleno de -1; al descubrir un vecino ponle `1 - color[u]`.",
      "Lanza el BFS desde cada vértice que siga sin color: puede haber varias componentes.",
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
            { name: "EsBipartito", returnType: "bool", paramCount: 0 },
          ],
        },
      ],
    },
    testCases: [
      { visible: true, stdin: "4 4\n0 1\n1 2\n2 3\n3 0\n", expectedStdout: "Bipartito: SI\n" },
      { visible: false, stdin: "3 3\n0 1\n1 2\n2 0\n", expectedStdout: "Bipartito: NO\n", description: "Triángulo" },
      { visible: false, stdin: "5 2\n0 1\n3 4\n", expectedStdout: "Bipartito: SI\n", description: "Varias componentes" },
      {
        visible: false,
        stdin: "5 5\n0 1\n1 2\n2 3\n3 4\n4 0\n",
        expectedStdout: "Bipartito: NO\n",
        description: "Ciclo impar",
      },
    ],
  },
  {
    slug: "pa1-grafo-sugerencias",
    title: "Sugerencias de amistad",
    description: "Con BFS, encuentra a las personas que están exactamente a dos saltos.",
    prompt: `## Personas que quizá conozcas

En una red social escolar, se sugiere a la persona \`s\` todo aquel que esté **exactamente a distancia 2**: amigo de un amigo, pero no amigo directo ni ella misma.

Usa listas de adyacencia (\`List<int>[]\`) y **BFS** desde \`s\` (puedes usar \`Queue<int>\`).

**Entrada:** línea 1 \`V E\`; luego \`E\` líneas \`a b\` (amistades); última línea \`s\`.

**Salida**
\`\`\`
Sugerencias: <vértices a distancia 2 en orden ascendente>
Total: <cantidad>
\`\`\`
Cada vértice va precedido por un espacio; si no hay ninguno, la primera línea es sólo \`Sugerencias:\`.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] cab = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int v = int.Parse(cab[0]);
        int e = int.Parse(cab[1]);
        List<int>[] ady = new List<int>[v];
        for (int i = 0; i < v; i++) ady[i] = new List<int>();
        for (int i = 0; i < e; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            int a = int.Parse(p[0]);
            int b = int.Parse(p[1]);
            ady[a].Add(b);
            ady[b].Add(a);
        }
        int s = int.Parse(Console.ReadLine());
        // TODO
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] cab = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int v = int.Parse(cab[0]);
        int e = int.Parse(cab[1]);
        List<int>[] ady = new List<int>[v];
        for (int i = 0; i < v; i++) ady[i] = new List<int>();
        for (int i = 0; i < e; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            int a = int.Parse(p[0]);
            int b = int.Parse(p[1]);
            ady[a].Add(b);
            ady[b].Add(a);
        }
        int s = int.Parse(Console.ReadLine());

        int[] dist = new int[v];
        for (int i = 0; i < v; i++) dist[i] = -1;
        Queue<int> cola = new Queue<int>();
        dist[s] = 0;
        cola.Enqueue(s);
        while (cola.Count > 0)
        {
            int u = cola.Dequeue();
            foreach (int w in ady[u])
            {
                if (dist[w] == -1)
                {
                    dist[w] = dist[u] + 1;
                    cola.Enqueue(w);
                }
            }
        }

        string linea = "Sugerencias:";
        int total = 0;
        for (int i = 0; i < v; i++)
        {
            if (dist[i] == 2)
            {
                linea += " " + i;
                total++;
            }
        }
        Console.WriteLine(linea);
        Console.WriteLine("Total: " + total);
    }
}`,
    hints: [
      "¿Qué distancia en BFS tiene un amigo de un amigo que no es tu amigo?",
      "Calcula `dist` con BFS y luego recorre los vértices de 0 a V − 1 quedándote con `dist == 2`.",
      "Recorrer los vértices en orden al final te da la salida ya ordenada, sin ordenar nada.",
    ],
    difficulty: "easy",
    xpReward: 25,
    testCases: [
      {
        visible: true,
        stdin: "6 6\n0 1\n0 2\n1 2\n1 3\n2 3\n4 5\n0\n",
        expectedStdout: "Sugerencias: 3\nTotal: 1\n",
      },
      {
        visible: false,
        stdin: "5 4\n0 1\n0 2\n1 3\n2 4\n0\n",
        expectedStdout: "Sugerencias: 3 4\nTotal: 2\n",
      },
      {
        visible: false,
        stdin: "3 1\n0 1\n2\n",
        expectedStdout: "Sugerencias:\nTotal: 0\n",
        description: "Persona sin amigos",
      },
      {
        visible: false,
        stdin: "5 4\n0 1\n1 2\n2 3\n3 4\n1\n",
        expectedStdout: "Sugerencias: 3\nTotal: 1\n",
        description: "No incluye distancia 3",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
