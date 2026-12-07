import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "busqueda-voraz",
  title: "Búsqueda voraz primero el mejor",
  description:
    "Expande siempre el nodo que parece más cercano a la meta según h, con un desempate fijo, y observa cuándo se equivoca.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Voraz: ir hacia lo que "parece" más cerca

La **búsqueda voraz** (*greedy best-first*) mantiene una frontera y siempre expande el nodo con **menor h**.

Procedimiento del curso:
1. La frontera empieza con el inicio, marcado como **descubierto**.
2. Saca el nodo con menor \`h\`; **empate → menor número de nodo**.
3. Si es la meta, termina. Si no, agrega a la frontera sus vecinos aún no descubiertos.

Es rápida y suele expandir pocos nodos, pero **no es óptima**: sólo mira lo que falta (\`h\`) y no lo que ya gastó. Una heurística engañosa la lleva por un camino caro.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int n = 5;
        int[] h = { 4, 2, 3, 1, 0 };
        int[,] aristas = { { 0, 1 }, { 0, 2 }, { 1, 4 }, { 2, 3 }, { 3, 4 } };
        List<int>[] adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        for (int i = 0; i < aristas.GetLength(0); i++)
        {
            adj[aristas[i, 0]].Add(aristas[i, 1]);
            adj[aristas[i, 1]].Add(aristas[i, 0]);
        }

        int inicio = 0, meta = 4;
        List<int> frontera = new List<int>();
        bool[] descubierto = new bool[n];
        frontera.Add(inicio);
        descubierto[inicio] = true;
        List<int> expandidos = new List<int>();

        while (frontera.Count > 0)
        {
            int mejor = -1;
            foreach (int x in frontera)
            {
                if (mejor == -1 || h[x] < h[mejor] || (h[x] == h[mejor] && x < mejor)) mejor = x;
            }
            frontera.Remove(mejor);
            expandidos.Add(mejor);
            if (mejor == meta) break;
            foreach (int v in adj[mejor])
            {
                if (!descubierto[v])
                {
                    descubierto[v] = true;
                    frontera.Add(v);
                }
            }
        }
        Console.WriteLine("Expandidos: " + string.Join(" ", expandidos));
    }
}`,
      explanation:
        "Desde 0 la frontera tiene a 1 (h=2) y 2 (h=3): gana 1. Desde 1 aparece 4 con h=0 y se expande de inmediato. Sólo 3 expansiones.",
      runnable: true,
      expectedOutput: "Expandidos: 0 1 4",
    },
    {
      type: "quiz",
      question: "¿La búsqueda voraz garantiza encontrar el camino de menor costo?",
      options: [
        "Sí, siempre que h sea admisible.",
        "No: elige por h sin considerar el costo acumulado, así que puede tomar un camino caro.",
        "Sí, porque expande menos nodos que BFS.",
        "Sólo en grafos sin ciclos.",
      ],
      correctIndex: 1,
      explanation:
        "Para garantizar optimalidad hace falta sumar el costo recorrido g(n): eso es A*, la siguiente lección.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la selección: gana el menor `h`; si empatan, el de **menor** número. Luego quítalo de la frontera.",
      template: `int mejor = -1;
foreach (int x in frontera)
    if (mejor == -1 || h[x] < h[mejor] || (h[x] == h[mejor] && x {{0}} mejor))
        mejor = x;
frontera.{{1}}(mejor);`,
      blanks: [
        { answer: "<", hint: "Menor número de nodo." },
        { answer: "Remove", hint: "Método de List<T> que quita un elemento." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Búsqueda voraz en un grafo

Implementa la búsqueda voraz descrita en la teoría.

Reglas exactas:
- La frontera empieza con \`s\` (descubierto).
- En cada vuelta saca el nodo de la frontera con menor \`h\`; empate → menor número.
- Regístralo como expandido. Si es \`g\`, termina.
- Agrega a la frontera los vecinos que aún no estén descubiertos (y márcalos).
- Si la frontera se vacía sin expandir \`g\`, la meta no se alcanzó.

**Entrada**
- Línea 1: \`n m\`.
- Línea 2: los \`n\` valores de \`h\`, separados por espacio.
- Siguientes \`m\` líneas: \`u v\` (no dirigido).
- Última línea: \`s g\`.

**Salida**
\`\`\`
Orden: <nodos expandidos>
Meta alcanzada: SI
\`\`\`
(o \`NO\`).`,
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
        string[] sg = Console.ReadLine().Split(' ');
        int s = int.Parse(sg[0]);
        int g = int.Parse(sg[1]);

        // TODO: búsqueda voraz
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
        string[] sg = Console.ReadLine().Split(' ');
        int s = int.Parse(sg[0]);
        int g = int.Parse(sg[1]);

        List<int> frontera = new List<int>();
        bool[] descubierto = new bool[n];
        frontera.Add(s);
        descubierto[s] = true;
        List<int> orden = new List<int>();
        bool alcanzada = false;

        while (frontera.Count > 0)
        {
            int mejor = -1;
            foreach (int x in frontera)
            {
                if (mejor == -1 || h[x] < h[mejor] || (h[x] == h[mejor] && x < mejor)) mejor = x;
            }
            frontera.Remove(mejor);
            orden.Add(mejor);
            if (mejor == g)
            {
                alcanzada = true;
                break;
            }
            foreach (int v in adj[mejor])
            {
                if (!descubierto[v])
                {
                    descubierto[v] = true;
                    frontera.Add(v);
                }
            }
        }
        Console.WriteLine("Orden: " + string.Join(" ", orden));
        Console.WriteLine("Meta alcanzada: " + (alcanzada ? "SI" : "NO"));
    }
}`,
        hints: [
          "¿Qué estructura te deja buscar el mínimo y quitar un elemento cualquiera? Una `List<int>` basta.",
          "El desempate es parte de la condición: `h[x] == h[mejor] && x < mejor`.",
          "Usa una bandera `alcanzada` para distinguir \"salí por la meta\" de \"se vació la frontera\".",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: "6 7\n5 3 4 2 6 0\n0 1\n0 2\n1 3\n2 4\n3 5\n4 5\n1 2\n0 5\n",
            expectedStdout: "Orden: 0 1 3 5\nMeta alcanzada: SI\n",
            visible: true,
            description: "La heurística guía directo a la meta",
          },
          {
            stdin: "4 2\n3 2 1 0\n0 1\n1 2\n0 3\n",
            expectedStdout: "Orden: 0 1 2\nMeta alcanzada: NO\n",
            visible: false,
            description: "Meta desconectada",
          },
          {
            stdin: "5 5\n4 1 3 5 0\n0 1\n0 2\n1 3\n2 4\n3 4\n0 4\n",
            expectedStdout: "Orden: 0 1 2 4\nMeta alcanzada: SI\n",
            visible: false,
            description: "Una rama engañosa",
          },
          {
            stdin: "2 1\n0 0\n0 1\n1 1\n",
            expectedStdout: "Orden: 1\nMeta alcanzada: SI\n",
            visible: false,
            description: "Ya estás en la meta",
          },
          {
            stdin: "4 3\n2 1 1 0\n0 1\n0 2\n2 3\n0 3\n",
            expectedStdout: "Orden: 0 1 2 3\nMeta alcanzada: SI\n",
            visible: false,
            description: "Empate en h: gana el menor número",
          },
        ],
      },
    },
  ],
});
