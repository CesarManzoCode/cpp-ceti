import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "grafo-ponderado",
  title: "Grafos con pesos",
  description:
    "Guarda en cada arista un costo (minutos, kilómetros, pesos) y calcula lo que cuesta recorrer una ruta.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Cada conexión tiene un costo

En un **grafo ponderado** cada arista lleva un **peso**: los minutos entre dos estaciones, los metros entre dos edificios del plantel. Ya no basta con saber *quién* es vecino; también *cuánto* cuesta llegar.

En la lista de adyacencia guardamos objetos en lugar de enteros:

\`\`\`csharp
class Arista
{
    public int destino;
    public int peso;
}
\`\`\`

\`List<Arista>[] ady\`: en \`ady[u]\` están las aristas que salen de \`u\`. En un grafo no dirigido, \`(u, v, w)\` se guarda como \`v\` con peso \`w\` en la lista de \`u\` y \`u\` con peso \`w\` en la de \`v\`.

El **costo de una ruta** es la suma de los pesos de sus aristas. Ojo: el camino con **menos aristas** no siempre es el más **barato**.`,
    },
    {
      type: "code_example",
      code: `using System;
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
    static void Main()
    {
        int v = 3;
        List<Arista>[] ady = new List<Arista>[v];
        for (int i = 0; i < v; i++) ady[i] = new List<Arista>();

        int[,] aristas = { { 0, 1, 5 }, { 0, 2, 3 }, { 1, 2, 1 } };
        for (int k = 0; k < aristas.GetLength(0); k++)
        {
            int a = aristas[k, 0], b = aristas[k, 1], w = aristas[k, 2];
            ady[a].Add(new Arista(b, w));
            ady[b].Add(new Arista(a, w));
        }

        for (int i = 0; i < v; i++)
        {
            string s = "";
            foreach (Arista x in ady[i])
            {
                s += " " + x.destino + "(" + x.peso + ")";
            }
            Console.WriteLine(i + ":" + s);
        }
    }
}`,
      explanation:
        "Cada entrada muestra `vecino(peso)`. Ir de 0 a 1 directo cuesta 5, pero 0 → 2 → 1 cuesta 3 + 1 = 4: más aristas y, aun así, más barato.",
      runnable: true,
      expectedOutput: `0: 1(5) 2(3)
1: 0(5) 2(1)
2: 0(3) 1(1)`,
    },
    {
      type: "quiz",
      question:
        "En un grafo con pesos distintos, ¿BFS te da el camino de menor costo?",
      options: [
        "Sí, siempre",
        "No: BFS minimiza el número de aristas, no la suma de pesos",
        "Sólo si el grafo es dirigido",
        "Sí, si recorres los vecinos en orden ascendente",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "En el ejemplo, BFS elegiría 0 → 1 (costo 5) en lugar de 0 → 2 → 1 (costo 4).",
        "",
        "Que sea dirigido no cambia lo que BFS optimiza.",
        "El orden de los vecinos no hace que BFS tome en cuenta los pesos.",
      ],
      explanation:
        "BFS sólo cuenta saltos. Para minimizar la suma de pesos necesitas otro algoritmo: Dijkstra, en la siguiente lección.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa `Peso(a, b)`: el hueco 0 reconoce la arista que llega a `b` y el hueco 1 es el valor que indica que no existe.",
      template: `public int Peso(int a, int b)
{
    foreach (Arista x in ady[a])
    {
        if ({{0}}) return x.peso;
    }
    return {{1}};
}`,
      blanks: [{ answer: "x.destino == b" }, { answer: "-1" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿Cuánto tarda mi recorrido?

Implementa \`class Arista\` (campos \`int destino\` e \`int peso\`) y \`class GrafoPonderado\` con el campo \`List<Arista>[] ady\`, \`void AgregarArista(int a, int b, int peso)\` (no dirigida) e \`int Peso(int a, int b)\` (regresa -1 si no hay arista). No hay aristas repetidas.

**Entrada:** línea 1 \`V E\`; luego \`E\` líneas \`a b peso\`; luego \`k\` (k ≥ 1); y una línea con los \`k\` vértices de la ruta.

**Salida:** \`Costo: <suma de los pesos>\`, o \`Ruta imposible\` si dos vértices consecutivos de la ruta no están conectados. Una ruta de un solo vértice cuesta 0.`,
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

class GrafoPonderado
{
    private List<Arista>[] ady;

    public GrafoPonderado(int vertices)
    {
        ady = new List<Arista>[vertices];
        for (int i = 0; i < vertices; i++) ady[i] = new List<Arista>();
    }

    public void AgregarArista(int a, int b, int peso)
    {
        // TODO
    }

    public int Peso(int a, int b)
    {
        // TODO
        return -1;
    }
}

class Program
{
    static void Main()
    {
        string[] cab = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int v = int.Parse(cab[0]);
        int e = int.Parse(cab[1]);
        GrafoPonderado g = new GrafoPonderado(v);
        for (int i = 0; i < e; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            g.AgregarArista(int.Parse(p[0]), int.Parse(p[1]), int.Parse(p[2]));
        }
        int k = int.Parse(Console.ReadLine());
        string[] ruta = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        // TODO: suma los pesos de la ruta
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

class GrafoPonderado
{
    private List<Arista>[] ady;

    public GrafoPonderado(int vertices)
    {
        ady = new List<Arista>[vertices];
        for (int i = 0; i < vertices; i++) ady[i] = new List<Arista>();
    }

    public void AgregarArista(int a, int b, int peso)
    {
        ady[a].Add(new Arista(b, peso));
        ady[b].Add(new Arista(a, peso));
    }

    public int Peso(int a, int b)
    {
        foreach (Arista x in ady[a])
        {
            if (x.destino == b)
            {
                return x.peso;
            }
        }
        return -1;
    }
}

class Program
{
    static void Main()
    {
        string[] cab = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int v = int.Parse(cab[0]);
        int e = int.Parse(cab[1]);
        GrafoPonderado g = new GrafoPonderado(v);
        for (int i = 0; i < e; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            g.AgregarArista(int.Parse(p[0]), int.Parse(p[1]), int.Parse(p[2]));
        }
        int k = int.Parse(Console.ReadLine());
        string[] ruta = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);

        int costo = 0;
        for (int i = 0; i + 1 < k; i++)
        {
            int w = g.Peso(int.Parse(ruta[i]), int.Parse(ruta[i + 1]));
            if (w == -1)
            {
                Console.WriteLine("Ruta imposible");
                return;
            }
            costo += w;
        }
        Console.WriteLine("Costo: " + costo);
    }
}`,
        hints: [
          "¿Cuántos tramos tiene una ruta de k vértices?",
          "Recorre los pares consecutivos `ruta[i]`, `ruta[i + 1]` y suma `Peso` de cada uno.",
          "En cuanto un `Peso` regrese -1, imprime `Ruta imposible` y termina con `return`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        structure: {
          classes: [
            {
              name: "Arista",
              fields: [
                { name: "destino", type: "int" },
                { name: "peso", type: "int" },
              ],
            },
            {
              name: "GrafoPonderado",
              fields: [{ name: "ady", type: "List<Arista>[]" }],
              methods: [
                { name: "AgregarArista", paramCount: 3 },
                { name: "Peso", returnType: "int", paramCount: 2 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "4 4\n0 1 5\n1 2 3\n2 3 4\n0 3 20\n4\n0 1 2 3\n",
            expectedStdout: "Costo: 12\n",
          },
          {
            visible: false,
            stdin: "3 1\n0 1 7\n3\n0 1 2\n",
            expectedStdout: "Ruta imposible\n",
            description: "Tramo sin conexión",
          },
          { visible: false, stdin: "2 1\n0 1 9\n1\n1\n", expectedStdout: "Costo: 0\n", description: "Ruta de un vértice" },
          {
            visible: false,
            stdin: "4 4\n0 1 5\n1 2 3\n2 3 4\n0 3 20\n3\n3 0 1\n",
            expectedStdout: "Costo: 25\n",
            description: "Arista recorrida en sentido contrario",
          },
        ],
      },
    },
  ],
});
