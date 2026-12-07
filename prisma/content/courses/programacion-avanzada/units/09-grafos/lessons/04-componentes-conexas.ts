import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "componentes-conexas",
  title: "Componentes conexas",
  description:
    "Descubre qué grupos de vértices están conectados entre sí lanzando un recorrido desde cada vértice no visitado.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Islas dentro del grafo

Una **componente conexa** es un grupo de vértices donde todos se alcanzan entre sí, sin conexión con el resto. Ejemplo: en una red de computadoras del taller, cada componente es un grupo que se puede comunicar.

Algoritmo:

\`\`\`
id = 0
para v de 0 a V − 1:
    si v no tiene componente:
        Dfs(v) marcando comp[w] = id a todo lo que alcance
        id++
\`\`\`

Cada vértice y arista se procesan una vez: **O(V + E)**. Al recorrer \`v\` en orden ascendente, la componente 0 es la que contiene al vértice 0, la 1 contiene al menor vértice restante, etc.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static List<int>[] ady;
    static int[] comp;

    static void Marcar(int u, int id)
    {
        comp[u] = id;
        foreach (int w in ady[u])
        {
            if (comp[w] == -1) Marcar(w, id);
        }
    }

    static void Main()
    {
        int v = 5;
        ady = new List<int>[v];
        for (int i = 0; i < v; i++) ady[i] = new List<int>();
        ady[0].Add(1); ady[1].Add(0);
        ady[3].Add(4); ady[4].Add(3);

        comp = new int[v];
        for (int i = 0; i < v; i++) comp[i] = -1;
        int componentes = 0;
        for (int i = 0; i < v; i++)
        {
            if (comp[i] == -1)
            {
                Marcar(i, componentes);
                componentes++;
            }
        }
        Console.WriteLine("Componentes: " + componentes);
        Console.WriteLine("comp = " + string.Join(" ", comp));
    }
}`,
      explanation:
        "Las aristas 0–1 y 3–4 forman dos grupos y el 2 queda solo: tres componentes. `comp` guarda a qué grupo pertenece cada vértice.",
      runnable: true,
      expectedOutput: `Componentes: 3
comp = 0 0 1 2 2`,
    },
    {
      type: "quiz",
      question:
        "Un grafo tiene 8 vértices y ninguna arista. ¿Cuántas componentes conexas tiene?",
      options: ["0", "1", "8", "Depende del orden"],
      correctIndex: 2,
      feedbackPerOption: [
        "Cada vértice es, al menos, su propia componente.",
        "Para tener una sola componente todos deberían estar conectados.",
        "",
        "El número de componentes no depende del orden de recorrido.",
      ],
      explanation: "Sin aristas, cada vértice está aislado: 8 componentes de un vértice.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el ciclo principal: el hueco 0 detecta un vértice sin componente y el hueco 1 lanza el recorrido que la etiqueta.",
      template: `for (int i = 0; i < v; i++)
{
    if ({{0}})
    {
        {{1}};
        componentes++;
    }
}`,
      blanks: [{ answer: "comp[i] == -1" }, { answer: "Marcar(i, componentes)" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Grupos de computadoras

Implementa \`class Grafo\` (campo \`List<int>[] ady\`, \`AgregarArista\` no dirigida) con \`int[] Componentes()\`, que regresa el arreglo \`comp\` con el número de componente de cada vértice (numeradas desde 0 en orden del menor vértice, usando DFS recursivo).

**Entrada:** línea 1 \`V E\`; luego \`E\` líneas \`a b\`.

**Salida:** \`Componentes: <cantidad>\` y después una línea por componente (de la 0 en adelante) con sus vértices en orden ascendente, separados por un espacio.`,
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

    public int[] Componentes()
    {
        int[] comp = new int[ady.Length];
        // TODO
        return comp;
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
        int[] comp = g.Componentes();
        // TODO: imprime la cantidad y cada componente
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

    private void Marcar(int u, int id, int[] comp)
    {
        comp[u] = id;
        foreach (int w in ady[u])
        {
            if (comp[w] == -1)
            {
                Marcar(w, id, comp);
            }
        }
    }

    public int[] Componentes()
    {
        int[] comp = new int[ady.Length];
        for (int i = 0; i < comp.Length; i++) comp[i] = -1;
        int id = 0;
        for (int i = 0; i < comp.Length; i++)
        {
            if (comp[i] == -1)
            {
                Marcar(i, id, comp);
                id++;
            }
        }
        return comp;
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
        int[] comp = g.Componentes();

        int total = 0;
        for (int i = 0; i < v; i++)
        {
            if (comp[i] + 1 > total) total = comp[i] + 1;
        }
        Console.WriteLine("Componentes: " + total);
        for (int id = 0; id < total; id++)
        {
            string linea = "";
            for (int i = 0; i < v; i++)
            {
                if (comp[i] == id)
                {
                    linea += (linea.Length == 0 ? "" : " ") + i;
                }
            }
            Console.WriteLine(linea);
        }
    }
}`,
        hints: [
          "¿Cómo sabes que un vértice todavía no pertenece a ninguna componente?",
          "Inicia `comp` en -1 y lanza un DFS desde cada vértice que siga en -1.",
          "Para imprimir en orden ascendente, recorre los vértices de 0 a V − 1 para cada número de componente.",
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
                { name: "Componentes", returnType: "int[]", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "7 4\n0 1\n1 2\n3 4\n6 5\n",
            expectedStdout: "Componentes: 3\n0 1 2\n3 4\n5 6\n",
          },
          { visible: false, stdin: "3 0\n", expectedStdout: "Componentes: 3\n0\n1\n2\n" },
          {
            visible: false,
            stdin: "5 4\n0 4\n4 2\n2 0\n1 3\n",
            expectedStdout: "Componentes: 2\n0 2 4\n1 3\n",
            description: "Vértices de una componente fuera de orden",
          },
        ],
      },
    },
  ],
});
