import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "representacion",
  title: "Matriz y lista de adyacencia",
  description:
    "Modela conexiones entre lugares con vértices y aristas, y guárdalas en una matriz o en listas de vecinos.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Vértices y aristas

Un **grafo** tiene **vértices** (paradas, salones, personas) y **aristas** que los conectan. Si la conexión va en ambos sentidos, el grafo es **no dirigido**. Numeramos los vértices de 0 a V − 1.

Dos formas de guardarlo:

| | Matriz \`int[V, V]\` | Lista de adyacencia \`List<int>[V]\` |
| --- | --- | --- |
| ¿u y v conectados? | O(1): \`m[u, v] == 1\` | O(grado de u) |
| Recorrer vecinos de u | O(V) | O(grado de u) |
| Memoria | V² | V + E |

Con pocos enlaces por vértice (lo normal: una parada conecta con 2 o 3), la **lista** gana. El **grado** de un vértice es su número de vecinos.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int v = 3;
        int[,] matriz = new int[v, v];
        List<int>[] lista = new List<int>[v];
        for (int i = 0; i < v; i++) lista[i] = new List<int>();

        int[,] aristas = { { 0, 1 }, { 1, 2 } };
        for (int k = 0; k < aristas.GetLength(0); k++)
        {
            int a = aristas[k, 0], b = aristas[k, 1];
            matriz[a, b] = 1; matriz[b, a] = 1;
            lista[a].Add(b); lista[b].Add(a);
        }

        Console.WriteLine("Matriz:");
        for (int i = 0; i < v; i++)
        {
            Console.WriteLine(matriz[i, 0] + " " + matriz[i, 1] + " " + matriz[i, 2]);
        }
        Console.WriteLine("Lista:");
        for (int i = 0; i < v; i++)
        {
            Console.WriteLine(i + ": " + string.Join(" ", lista[i]));
        }
    }
}`,
      explanation:
        "En un grafo no dirigido cada arista se guarda dos veces: `m[a, b]` y `m[b, a]`, o `a` en la lista de `b` y `b` en la de `a`. Por eso la matriz es simétrica.",
      runnable: true,
      expectedOutput: `Matriz:
0 1 0
1 0 1
0 1 0
Lista:
0: 1
1: 0 2
2: 1`,
    },
    {
      type: "quiz",
      question:
        "Un mapa de 10,000 paradas de camión, cada una conectada con unas 3 paradas. ¿Qué representación conviene?",
      options: [
        "Matriz de adyacencia: 100 millones de casillas, casi todas en 0",
        "Lista de adyacencia: unas 30,000 entradas en total",
        "Da igual",
        "Un solo arreglo de 10,000 enteros",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Funciona, pero desperdicia memoria en conexiones que no existen.",
        "",
        "Con un grafo disperso la diferencia es enorme.",
        "Un arreglo simple no puede guardar varios vecinos por parada.",
      ],
      explanation: "La lista ocupa O(V + E): proporcional a las conexiones reales.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el registro de una arista NO dirigida `(a, b)` en listas de adyacencia: los dos huecos guardan cada extremo en la lista del otro.",
      template: `{{0}};
{{1}};`,
      blanks: [{ answer: "ady[a].Add(b)" }, { answer: "ady[b].Add(a)" }],
      explanation: "Si sólo guardas un sentido, el grafo se vuelve dirigido sin querer.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Mapa de salones conectados

Implementa \`class Grafo\` con el campo \`int[,] matriz\`, un constructor que recibe el número de vértices, \`void AgregarArista(int a, int b)\` (no dirigida), \`string Vecinos(int v)\` (vecinos en orden ascendente, cada uno precedido por un espacio) e \`int Grado(int v)\`.

**Entrada:** línea 1 \`V E\`; luego \`E\` líneas \`a b\` (sin aristas repetidas ni lazos).

**Salida:** una línea \`<v>:<Vecinos(v)>\` por vértice de 0 a V − 1, y al final \`Vértice con más vecinos: <v>\` (en empate, el de menor número).`,
        starterCode: `using System;

class Grafo
{
    private int[,] matriz;
    private int n;

    public Grafo(int vertices)
    {
        n = vertices;
        matriz = new int[vertices, vertices];
    }

    public void AgregarArista(int a, int b)
    {
        // TODO
    }

    public string Vecinos(int v)
    {
        // TODO
        return "";
    }

    public int Grado(int v)
    {
        // TODO
        return 0;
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
        // TODO: imprime vecinos y el vértice con más vecinos
    }
}`,
        solutionCode: `using System;

class Grafo
{
    private int[,] matriz;
    private int n;

    public Grafo(int vertices)
    {
        n = vertices;
        matriz = new int[vertices, vertices];
    }

    public void AgregarArista(int a, int b)
    {
        matriz[a, b] = 1;
        matriz[b, a] = 1;
    }

    public string Vecinos(int v)
    {
        string s = "";
        for (int w = 0; w < n; w++)
        {
            if (matriz[v, w] == 1)
            {
                s += " " + w;
            }
        }
        return s;
    }

    public int Grado(int v)
    {
        int g = 0;
        for (int w = 0; w < n; w++)
        {
            g += matriz[v, w];
        }
        return g;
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

        int mejor = 0;
        for (int i = 0; i < v; i++)
        {
            Console.WriteLine(i + ":" + g.Vecinos(i));
            if (g.Grado(i) > g.Grado(mejor))
            {
                mejor = i;
            }
        }
        Console.WriteLine("Vértice con más vecinos: " + mejor);
    }
}`,
        hints: [
          "¿Qué dos casillas de la matriz marca una arista no dirigida?",
          "Recorrer la fila `v` de la matriz de 0 a n − 1 te da los vecinos ya en orden ascendente.",
          "Para el empate, actualiza el mejor sólo con `>` estricto.",
        ],
        difficulty: "easy",
        xpReward: 25,
        structure: {
          classes: [
            {
              name: "Grafo",
              fields: [{ name: "matriz", type: "int[,]" }],
              constructors: [{ paramCount: 1 }],
              methods: [
                { name: "AgregarArista", paramCount: 2 },
                { name: "Vecinos", returnType: "string", paramCount: 1 },
                { name: "Grado", returnType: "int", paramCount: 1 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "4 4\n0 1\n0 2\n1 2\n2 3\n",
            expectedStdout: "0: 1 2\n1: 0 2\n2: 0 1 3\n3: 2\nVértice con más vecinos: 2\n",
          },
          {
            visible: false,
            stdin: "3 0\n",
            expectedStdout: "0:\n1:\n2:\nVértice con más vecinos: 0\n",
            description: "Sin aristas",
          },
          {
            visible: false,
            stdin: "5 3\n4 0\n3 1\n0 3\n",
            expectedStdout: "0: 3 4\n1: 3\n2:\n3: 0 1\n4: 0\nVértice con más vecinos: 0\n",
            description: "Empate y vértice aislado",
          },
          {
            visible: false,
            stdin: "4 3\n3 0\n3 1\n3 2\n",
            expectedStdout: "0: 3\n1: 3\n2: 3\n3: 0 1 2\nVértice con más vecinos: 3\n",
            description: "Estrella",
          },
        ],
      },
    },
  ],
});
