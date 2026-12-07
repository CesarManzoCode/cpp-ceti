import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "pa1-dijkstra-dirigido",
    title: "Dijkstra en calles de un solo sentido",
    description: "Adapta Dijkstra a un grafo dirigido: cada arco sólo se recorre en su sentido.",
    prompt: `## Calles de un solo sentido

Ahora cada arco \`a b peso\` sólo va de \`a\` a \`b\`. Implementa \`class Arista\` (\`int destino\`, \`int peso\`) y \`class GrafoDirigido\` (campo \`List<Arista>[] ady\`) con \`void AgregarArco(int a, int b, int peso)\` e \`int[] Dijkstra(int origen)\` (-1 para no alcanzables). Pesos ≥ 0. Sin \`PriorityQueue\`, \`SortedSet\` ni LINQ.

**Entrada:** línea 1 \`V E\`; luego \`E\` líneas \`a b peso\`; última línea el origen.

**Salida:** una línea por vértice de 0 a V − 1 con \`<v>: <distancia>\` o \`<v>: INF\`.`,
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

class GrafoDirigido
{
    private List<Arista>[] ady;

    public GrafoDirigido(int vertices)
    {
        ady = new List<Arista>[vertices];
        for (int i = 0; i < vertices; i++) ady[i] = new List<Arista>();
    }

    public void AgregarArco(int a, int b, int peso)
    {
        // TODO: un solo sentido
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
        GrafoDirigido g = new GrafoDirigido(v);
        for (int i = 0; i < e; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            g.AgregarArco(int.Parse(p[0]), int.Parse(p[1]), int.Parse(p[2]));
        }
        int origen = int.Parse(Console.ReadLine());
        int[] dist = g.Dijkstra(origen);
        for (int i = 0; i < v; i++)
        {
            Console.WriteLine(i + ": " + (dist[i] == -1 ? "INF" : dist[i].ToString()));
        }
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

class GrafoDirigido
{
    private List<Arista>[] ady;

    public GrafoDirigido(int vertices)
    {
        ady = new List<Arista>[vertices];
        for (int i = 0; i < vertices; i++) ady[i] = new List<Arista>();
    }

    public void AgregarArco(int a, int b, int peso)
    {
        ady[a].Add(new Arista(b, peso));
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
        GrafoDirigido g = new GrafoDirigido(v);
        for (int i = 0; i < e; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            g.AgregarArco(int.Parse(p[0]), int.Parse(p[1]), int.Parse(p[2]));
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
      "¿Qué cambia en `AgregarArco` respecto a la versión no dirigida?",
      "Sólo guarda `b` en la lista de `a`; el resto de Dijkstra queda igual.",
      "Que `b` sea alcanzable desde `a` no implica que `a` lo sea desde `b`.",
    ],
    difficulty: "medium",
    xpReward: 30,
    structure: {
      classes: [
        {
          name: "GrafoDirigido",
          fields: [{ name: "ady", type: "List<Arista>[]" }],
          methods: [
            { name: "AgregarArco", paramCount: 3 },
            { name: "Dijkstra", returnType: "int[]", paramCount: 1 },
          ],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "4 5\n0 1 2\n0 2 6\n1 2 3\n2 3 1\n3 1 1\n0\n",
        expectedStdout: "0: 0\n1: 2\n2: 5\n3: 6\n",
      },
      {
        visible: false,
        stdin: "3 2\n1 0 5\n1 2 1\n0\n",
        expectedStdout: "0: 0\n1: INF\n2: INF\n",
        description: "Los arcos no se recorren al revés",
      },
      {
        visible: false,
        stdin: "3 3\n0 1 10\n0 2 3\n2 1 4\n0\n",
        expectedStdout: "0: 0\n1: 7\n2: 3\n",
      },
    ],
  },
  {
    slug: "pa1-plan-materias",
    title: "Plan de materias por semestre",
    description: "Agrupa el orden topológico por niveles: cada semestre lleva todo lo que ya se puede cursar.",
    prompt: `## ¿En cuántos semestres termino?

Cada línea \`A B\` indica que la materia \`A\` es prerrequisito de \`B\`. En cada semestre se cursan **todas** las materias cuyos prerrequisitos ya están aprobados (grado de entrada 0 al **inicio** del semestre). Una materia que se libera durante el semestre se cursa hasta el siguiente.

Usa listas de adyacencia y grados de entrada (algoritmo de Kahn por rondas). Convierte nombres a índices con una búsqueda lineal; sin \`Dictionary\` ni LINQ.

**Entrada:** línea 1 \`V\`; línea 2 los \`V\` nombres; línea 3 \`E\`; luego \`E\` líneas \`A B\`.

**Salida:** una línea \`Semestre <k>: <materias>\` por semestre, con las materias en el orden en que aparecieron en la línea 2, separadas por un espacio. Si el plan tiene un ciclo, imprime **sólo** \`CICLO\`.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static int Indice(string[] nombres, string nombre)
    {
        for (int i = 0; i < nombres.Length; i++)
        {
            if (nombres[i] == nombre) return i;
        }
        return -1;
    }

    static void Main()
    {
        int v = int.Parse(Console.ReadLine());
        string[] nombres = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int e = int.Parse(Console.ReadLine());
        List<int>[] ady = new List<int>[v];
        for (int i = 0; i < v; i++) ady[i] = new List<int>();
        int[] grado = new int[v];
        for (int i = 0; i < e; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            int a = Indice(nombres, p[0]);
            int b = Indice(nombres, p[1]);
            ady[a].Add(b);
            grado[b]++;
        }
        // TODO: arma los semestres y luego imprime (o CICLO)
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static int Indice(string[] nombres, string nombre)
    {
        for (int i = 0; i < nombres.Length; i++)
        {
            if (nombres[i] == nombre) return i;
        }
        return -1;
    }

    static void Main()
    {
        int v = int.Parse(Console.ReadLine());
        string[] nombres = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int e = int.Parse(Console.ReadLine());
        List<int>[] ady = new List<int>[v];
        for (int i = 0; i < v; i++) ady[i] = new List<int>();
        int[] grado = new int[v];
        for (int i = 0; i < e; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            int a = Indice(nombres, p[0]);
            int b = Indice(nombres, p[1]);
            ady[a].Add(b);
            grado[b]++;
        }

        bool[] usado = new bool[v];
        string[] lineas = new string[v];
        int semestres = 0;
        int acomodadas = 0;
        while (acomodadas < v)
        {
            bool[] ahora = new bool[v];
            string linea = "";
            for (int i = 0; i < v; i++)
            {
                if (!usado[i] && grado[i] == 0)
                {
                    ahora[i] = true;
                    linea += (linea.Length == 0 ? "" : " ") + nombres[i];
                }
            }
            if (linea.Length == 0)
            {
                Console.WriteLine("CICLO");
                return;
            }
            for (int i = 0; i < v; i++)
            {
                if (ahora[i])
                {
                    usado[i] = true;
                    acomodadas++;
                    foreach (int w in ady[i]) grado[w]--;
                }
            }
            lineas[semestres] = "Semestre " + (semestres + 1) + ": " + linea;
            semestres++;
        }
        for (int k = 0; k < semestres; k++)
        {
            Console.WriteLine(lineas[k]);
        }
    }
}`,
    hints: [
      "¿Por qué no puedes restar los grados en el mismo recorrido en que eliges las materias del semestre?",
      "Primero marca todas las materias con grado 0 de esta ronda; después, en otro recorrido, resta 1 a sus destinos.",
      "Guarda las líneas y no imprimas nada hasta saber que no hay ciclo.",
    ],
    difficulty: "medium",
    xpReward: 30,
    testCases: [
      {
        visible: true,
        stdin:
          "5\nProgramacion Algoritmos Estructuras BasesDatos Redes\n5\nProgramacion Algoritmos\nAlgoritmos Estructuras\nProgramacion BasesDatos\nBasesDatos Redes\nAlgoritmos Redes\n",
        expectedStdout:
          "Semestre 1: Programacion\nSemestre 2: Algoritmos BasesDatos\nSemestre 3: Estructuras Redes\n",
      },
      { visible: false, stdin: "2\nA B\n2\nA B\nB A\n", expectedStdout: "CICLO\n", description: "Ciclo" },
      { visible: false, stdin: "3\nX Y Z\n0\n", expectedStdout: "Semestre 1: X Y Z\n", description: "Sin prerrequisitos" },
      {
        visible: false,
        stdin: "4\nA B C D\n3\nA B\nC D\nD C\n",
        expectedStdout: "CICLO\n",
        description: "Ciclo en sólo una parte del plan",
      },
    ],
  },
  {
    slug: "pa1-red-tramos-y-tiempo",
    title: "Menos transbordos contra menos minutos",
    description: "Compara en la misma red el camino con menos tramos (BFS) y el de menor tiempo (Dijkstra).",
    prompt: `## Dos maneras de medir un viaje

Con la red de estaciones de la lección, responde dos cosas entre \`origen\` y \`destino\`:

- **Tramos:** el mínimo número de tramos (BFS, ignorando los minutos). Puedes usar \`Queue<int>\` como cola auxiliar.
- **Tiempo:** el mínimo de minutos (Dijkstra). Sin \`PriorityQueue\`, \`SortedSet\` ni LINQ.

Pueden venir de caminos distintos. Convierte nombres a índices con una búsqueda lineal (sin \`Dictionary\`).

**Entrada:** línea 1 \`V\`; línea 2 los nombres; línea 3 \`E\`; luego \`E\` líneas \`A B minutos\` (ambos sentidos); última línea \`origen destino\`.

**Salida**
\`\`\`
Tramos: <k>
Tiempo: <minutos>
\`\`\`
o \`Sin ruta\` si no se puede llegar.`,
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

class Program
{
    static List<Arista>[] ady;

    static int[] Bfs(int origen)
    {
        int[] tramos = new int[ady.Length];
        // TODO
        return tramos;
    }

    static int[] Dijkstra(int origen)
    {
        int[] dist = new int[ady.Length];
        // TODO
        return dist;
    }

    static void Main()
    {
        int v = int.Parse(Console.ReadLine());
        string[] nombres = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ady = new List<Arista>[v];
        for (int i = 0; i < v; i++) ady[i] = new List<Arista>();
        int e = int.Parse(Console.ReadLine());
        for (int i = 0; i < e; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            int a = Array.IndexOf(nombres, p[0]);
            int b = Array.IndexOf(nombres, p[1]);
            int w = int.Parse(p[2]);
            ady[a].Add(new Arista(b, w));
            ady[b].Add(new Arista(a, w));
        }
        string[] c = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int origen = Array.IndexOf(nombres, c[0]);
        int destino = Array.IndexOf(nombres, c[1]);
        // TODO: imprime tramos y tiempo, o Sin ruta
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

class Program
{
    static List<Arista>[] ady;

    static int[] Bfs(int origen)
    {
        int n = ady.Length;
        int[] tramos = new int[n];
        for (int i = 0; i < n; i++) tramos[i] = -1;
        Queue<int> cola = new Queue<int>();
        tramos[origen] = 0;
        cola.Enqueue(origen);
        while (cola.Count > 0)
        {
            int u = cola.Dequeue();
            foreach (Arista x in ady[u])
            {
                if (tramos[x.destino] == -1)
                {
                    tramos[x.destino] = tramos[u] + 1;
                    cola.Enqueue(x.destino);
                }
            }
        }
        return tramos;
    }

    static int[] Dijkstra(int origen)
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

    static void Main()
    {
        int v = int.Parse(Console.ReadLine());
        string[] nombres = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ady = new List<Arista>[v];
        for (int i = 0; i < v; i++) ady[i] = new List<Arista>();
        int e = int.Parse(Console.ReadLine());
        for (int i = 0; i < e; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            int a = Array.IndexOf(nombres, p[0]);
            int b = Array.IndexOf(nombres, p[1]);
            int w = int.Parse(p[2]);
            ady[a].Add(new Arista(b, w));
            ady[b].Add(new Arista(a, w));
        }
        string[] c = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int origen = Array.IndexOf(nombres, c[0]);
        int destino = Array.IndexOf(nombres, c[1]);

        int[] tramos = Bfs(origen);
        int[] dist = Dijkstra(origen);
        if (tramos[destino] == -1)
        {
            Console.WriteLine("Sin ruta");
        }
        else
        {
            Console.WriteLine("Tramos: " + tramos[destino]);
            Console.WriteLine("Tiempo: " + dist[destino]);
        }
    }
}`,
    hints: [
      "¿Qué algoritmo cuenta saltos y cuál suma pesos?",
      "BFS sobre las mismas listas: ignora `x.peso` y usa `tramos[u] + 1`.",
      "Si BFS no alcanza el destino, Dijkstra tampoco: basta revisar uno para imprimir `Sin ruta`.",
    ],
    difficulty: "medium",
    xpReward: 30,
    testCases: [
      {
        visible: true,
        stdin:
          "5\nCentro Juarez Mezquitan Oblatos Tetlan\n6\nCentro Juarez 4\nCentro Mezquitan 2\nMezquitan Juarez 1\nJuarez Oblatos 5\nMezquitan Oblatos 8\nOblatos Tetlan 3\nCentro Tetlan\n",
        expectedStdout: "Tramos: 3\nTiempo: 11\n",
      },
      {
        visible: false,
        stdin:
          "4\nZapopan Minerva Chapultepec Expo\n4\nZapopan Minerva 6\nMinerva Chapultepec 2\nChapultepec Expo 2\nZapopan Expo 15\nZapopan Expo\n",
        expectedStdout: "Tramos: 1\nTiempo: 10\n",
        description: "Menos tramos no es menos tiempo",
      },
      {
        visible: false,
        stdin: "4\nA B C D\n2\nA B 3\nC D 4\nB C\n",
        expectedStdout: "Sin ruta\n",
        description: "Red desconectada",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
