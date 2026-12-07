import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "ruta-mas-corta",
  title: "Reconstruir la ruta más corta",
  description:
    "Guarda de qué vértice llegaste a cada uno para reconstruir, no sólo el costo, sino el camino completo entre estaciones.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# ¿Por dónde me voy?

Dijkstra da el **costo**, pero quien viaja quiere la **ruta**. Basta un arreglo más: \`previo[w]\` = el vértice desde el que se mejoró \`dist[w]\` por última vez.

\`\`\`
si dist[u] + peso < dist[w]:
    dist[w] = dist[u] + peso
    previo[w] = u
\`\`\`

Al terminar, la ruta se lee **al revés**: desde el destino sigues \`previo\` hasta llegar al origen (\`previo[origen] = -1\`). Por eso conviene ir **anteponiendo** cada estación al resultado, o usar una pila.

Para trabajar con nombres (\`Centro\`, \`Juarez\`…) guarda un arreglo \`string[] nombres\` y convierte cada nombre en su índice con una búsqueda lineal.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string[] nombres = { "Centro", "Juarez", "Mezquitan", "Oblatos" };
        int[] previo = { -1, 2, 0, 1 };
        int destino = 3;

        string ruta = nombres[destino];
        int actual = previo[destino];
        while (actual != -1)
        {
            ruta = nombres[actual] + " -> " + ruta;
            actual = previo[actual];
        }
        Console.WriteLine("Ruta: " + ruta);
    }
}`,
      explanation:
        "Supón que Dijkstra ya llenó `previo`. Desde Oblatos (3): su previo es Juarez (1), el de Juarez es Mezquitan (2) y el de Mezquitan es Centro (0), cuyo previo es -1. Anteponer cada nombre deja la ruta en el orden del viaje.",
      runnable: true,
      expectedOutput: `Ruta: Centro -> Mezquitan -> Juarez -> Oblatos`,
    },
    {
      type: "quiz",
      question: "Con `previo = { -1, 0, 1, 1 }` y origen 0, ¿cuál es la ruta al vértice 3?",
      options: ["0 → 1 → 2 → 3", "0 → 1 → 3", "3 → 1 → 0", "0 → 3"],
      correctIndex: 1,
      feedbackPerOption: [
        "El previo de 3 es 1, no 2: el 2 no está en esta ruta.",
        "",
        "Ese es el recorrido de `previo`; la ruta del viaje va al revés.",
        "El previo de 3 es 1, así que no se llega directo desde 0.",
      ],
      explanation: "previo[3] = 1, previo[1] = 0, previo[0] = -1. Al voltearlo: 0 → 1 → 3.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la relajación que recuerda el camino: el hueco 0 guarda la nueva distancia y el hueco 1 anota desde dónde se llegó.",
      template: `if (dist[u] + x.peso < dist[x.destino])
{
    dist[x.destino] = {{0}};
    {{1}};
}`,
      blanks: [
        {
          answer: "dist[u] + x.peso",
          pattern: "dist\\[u\\]\\s*\\+\\s*x\\.peso|x\\.peso\\s*\\+\\s*dist\\[u\\]",
        },
        { answer: "previo[x.destino] = u" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Planificador del tren ligero

Implementa \`class Arista\` (\`int destino\`, \`int peso\`) y \`class RedTransporte\` con los campos \`string[] nombres\` y \`List<Arista>[] ady\`, y los métodos:

- \`int Indice(string nombre)\`: búsqueda lineal en \`nombres\`.
- \`void Conectar(string a, string b, int minutos)\`: tramo en ambos sentidos.
- \`int[] Dijkstra(int origen, int[] previo)\`: versión O(V²); regresa las distancias (-1 si no se alcanza) y llena \`previo\`. Relaja sólo con \`<\` estricto.
- \`string Camino(int[] previo, int destino)\`: los nombres unidos con \` -> \`.

Sin \`Dictionary\`, \`PriorityQueue\`, \`SortedSet\` ni LINQ.

**Entrada:** línea 1 \`V\`; línea 2 los \`V\` nombres; línea 3 \`E\`; luego \`E\` líneas \`A B minutos\`; última línea \`origen destino\`.

**Salida**
\`\`\`
Tiempo: <minutos>
Ruta: <origen> -> ... -> <destino>
\`\`\`
o \`Sin ruta\` si el destino no se alcanza.`,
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

class RedTransporte
{
    private string[] nombres;
    private List<Arista>[] ady;

    public RedTransporte(string[] nombres)
    {
        this.nombres = nombres;
        ady = new List<Arista>[nombres.Length];
        for (int i = 0; i < nombres.Length; i++) ady[i] = new List<Arista>();
    }

    public int Indice(string nombre)
    {
        // TODO
        return -1;
    }

    public void Conectar(string a, string b, int minutos)
    {
        // TODO
    }

    public int[] Dijkstra(int origen, int[] previo)
    {
        int[] dist = new int[nombres.Length];
        // TODO
        return dist;
    }

    public string Camino(int[] previo, int destino)
    {
        // TODO
        return "";
    }
}

class Program
{
    static void Main()
    {
        int v = int.Parse(Console.ReadLine());
        string[] nombres = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        RedTransporte red = new RedTransporte(nombres);
        int e = int.Parse(Console.ReadLine());
        for (int i = 0; i < e; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            red.Conectar(p[0], p[1], int.Parse(p[2]));
        }
        string[] consulta = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        // TODO: calcula e imprime la ruta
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

class RedTransporte
{
    private string[] nombres;
    private List<Arista>[] ady;

    public RedTransporte(string[] nombres)
    {
        this.nombres = nombres;
        ady = new List<Arista>[nombres.Length];
        for (int i = 0; i < nombres.Length; i++) ady[i] = new List<Arista>();
    }

    public int Indice(string nombre)
    {
        for (int i = 0; i < nombres.Length; i++)
        {
            if (nombres[i] == nombre)
            {
                return i;
            }
        }
        return -1;
    }

    public void Conectar(string a, string b, int minutos)
    {
        int i = Indice(a);
        int j = Indice(b);
        ady[i].Add(new Arista(j, minutos));
        ady[j].Add(new Arista(i, minutos));
    }

    public int[] Dijkstra(int origen, int[] previo)
    {
        int n = nombres.Length;
        int[] dist = new int[n];
        bool[] fijo = new bool[n];
        for (int i = 0; i < n; i++)
        {
            dist[i] = -1;
            previo[i] = -1;
        }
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
                    previo[x.destino] = u;
                }
            }
        }
        return dist;
    }

    public string Camino(int[] previo, int destino)
    {
        string ruta = nombres[destino];
        int actual = previo[destino];
        while (actual != -1)
        {
            ruta = nombres[actual] + " -> " + ruta;
            actual = previo[actual];
        }
        return ruta;
    }
}

class Program
{
    static void Main()
    {
        int v = int.Parse(Console.ReadLine());
        string[] nombres = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        RedTransporte red = new RedTransporte(nombres);
        int e = int.Parse(Console.ReadLine());
        for (int i = 0; i < e; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            red.Conectar(p[0], p[1], int.Parse(p[2]));
        }
        string[] consulta = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int origen = red.Indice(consulta[0]);
        int destino = red.Indice(consulta[1]);

        int[] previo = new int[v];
        int[] dist = red.Dijkstra(origen, previo);
        if (dist[destino] == -1)
        {
            Console.WriteLine("Sin ruta");
        }
        else
        {
            Console.WriteLine("Tiempo: " + dist[destino]);
            Console.WriteLine("Ruta: " + red.Camino(previo, destino));
        }
    }
}`,
        hints: [
          "¿Qué tienes que recordar, además de la nueva distancia, cada vez que relajas una arista?",
          "Inicia `previo` en -1 y, en cada mejora, asigna `previo[w] = u`.",
          "En `Camino`, empieza con el nombre del destino y antepón `nombres[previo[actual]] + \" -> \"` hasta llegar a -1.",
        ],
        difficulty: "hard",
        xpReward: 35,
        structure: {
          classes: [
            {
              name: "RedTransporte",
              fields: [
                { name: "nombres", type: "string[]" },
                { name: "ady", type: "List<Arista>[]" },
              ],
              methods: [
                { name: "Indice", returnType: "int", paramCount: 1 },
                { name: "Conectar", paramCount: 3 },
                { name: "Dijkstra", returnType: "int[]", paramCount: 2 },
                { name: "Camino", returnType: "string", paramCount: 2 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin:
              "5\nCentro Juarez Mezquitan Oblatos Tetlan\n6\nCentro Juarez 4\nCentro Mezquitan 2\nMezquitan Juarez 1\nJuarez Oblatos 5\nMezquitan Oblatos 8\nOblatos Tetlan 3\nCentro Tetlan\n",
            expectedStdout: "Tiempo: 11\nRuta: Centro -> Mezquitan -> Juarez -> Oblatos -> Tetlan\n",
          },
          {
            visible: false,
            stdin: "3\nA B C\n1\nA B 2\nA C\n",
            expectedStdout: "Sin ruta\n",
            description: "Destino desconectado",
          },
          {
            visible: false,
            stdin:
              "4\nZapopan Minerva Chapultepec Expo\n4\nZapopan Minerva 6\nMinerva Chapultepec 2\nChapultepec Expo 2\nZapopan Expo 15\nExpo Zapopan\n",
            expectedStdout: "Tiempo: 10\nRuta: Expo -> Chapultepec -> Minerva -> Zapopan\n",
            description: "El tramo directo es más lento",
          },
          {
            visible: false,
            stdin: "2\nX Y\n1\nX Y 1\nY Y\n",
            expectedStdout: "Tiempo: 0\nRuta: Y\n",
            description: "Origen igual al destino",
          },
        ],
      },
    },
  ],
});
