import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "busqueda-en-anchura",
  title: "Búsqueda en anchura (BFS)",
  description:
    "Recorre un grafo por niveles con una cola FIFO y un arreglo de visitados.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# BFS: primero lo más cercano

La **búsqueda en anchura** explora el espacio de estados **por niveles**: primero el inicio, luego todos sus vecinos, luego los vecinos de esos vecinos…

Ingredientes:
- una **cola FIFO** (\`Queue<int>\`) como **frontera**: lo que falta por explorar;
- un arreglo **visitado** para no meter dos veces el mismo nodo.

Convención del curso: un nodo se marca como visitado **al meterlo en la cola**, y los vecinos se recorren en **orden ascendente**. Así el recorrido es único y se puede calificar.

BFS garantiza encontrar el camino con **menos pasos** cuando todos los pasos cuestan lo mismo.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int n = 6;
        int[,] aristas = { { 0, 3 }, { 0, 1 }, { 1, 4 }, { 3, 2 }, { 4, 5 }, { 2, 5 } };

        List<int>[] adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        for (int i = 0; i < aristas.GetLength(0); i++)
        {
            adj[aristas[i, 0]].Add(aristas[i, 1]);
            adj[aristas[i, 1]].Add(aristas[i, 0]);
        }
        for (int i = 0; i < n; i++) adj[i].Sort();

        bool[] visitado = new bool[n];
        Queue<int> cola = new Queue<int>();
        List<int> orden = new List<int>();
        cola.Enqueue(0);
        visitado[0] = true;

        while (cola.Count > 0)
        {
            int actual = cola.Dequeue();
            orden.Add(actual);
            foreach (int v in adj[actual])
            {
                if (!visitado[v])
                {
                    visitado[v] = true;
                    cola.Enqueue(v);
                }
            }
        }
        Console.WriteLine("Orden BFS: " + string.Join(" ", orden));
    }
}`,
      explanation:
        "Desde 0 se descubren 1 y 3 (nivel 1); desde ellos, 4 y 2 (nivel 2); al final 5. Las listas de adyacencia se ordenan para que el recorrido sea determinista.",
      runnable: true,
      expectedOutput: "Orden BFS: 0 1 3 4 2 5",
    },
    {
      type: "quiz",
      question: "¿Qué estructura de datos usa BFS como frontera?",
      options: [
        "Una pila (último en entrar, primero en salir).",
        "Una cola (primero en entrar, primero en salir).",
        "Un diccionario ordenado por llave.",
        "Un arreglo que se recorre al revés.",
      ],
      correctIndex: 1,
      explanation:
        "La cola garantiza que todos los nodos del nivel d salen antes que cualquiera del nivel d+1.",
    },
    {
      type: "code_completion",
      prompt: "Ordena el cuerpo del ciclo de BFS.",
      lines: [
        "int actual = cola.Dequeue();",
        "orden.Add(actual);",
        "foreach (int v in adj[actual])",
        "    if (!visitado[v]) { visitado[v] = true; cola.Enqueue(v); }",
      ],
      explanation: "Sacar, registrar y después descubrir a los vecinos no visitados.",
    },
    {
      type: "fill_blank",
      prompt: "Crea la cola de enteros y mete el nodo inicial.",
      template: `Queue<int> cola = new {{0}}<int>();
cola.{{1}}(inicio);
visitado[inicio] = true;`,
      blanks: [
        { answer: "Queue", hint: "La clase de la cola." },
        { answer: "Enqueue", hint: "Meter al final de la cola." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Recorrido BFS de la red de rutas

Las paradas de una ruta de camiones forman un grafo **no dirigido**. Haz un recorrido BFS desde una parada.

Convenciones: vecinos en **orden ascendente**; un nodo se marca visitado al meterlo a la cola.

**Entrada**
- Línea 1: \`n m\` (nodos numerados de 0 a n-1, número de aristas).
- Siguientes \`m\` líneas: \`u v\`.
- Última línea: \`s\`, el nodo inicial.

**Salida**
\`\`\`
Orden: <nodos separados por espacio>
Alcanzables: k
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
            // TODO: agrega la arista en ambos sentidos
        }
        int s = int.Parse(Console.ReadLine());

        // TODO: ordena las listas, haz BFS e imprime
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
        for (int i = 0; i < n; i++) adj[i].Sort();

        bool[] visitado = new bool[n];
        Queue<int> cola = new Queue<int>();
        List<int> orden = new List<int>();
        cola.Enqueue(s);
        visitado[s] = true;
        while (cola.Count > 0)
        {
            int actual = cola.Dequeue();
            orden.Add(actual);
            foreach (int v in adj[actual])
            {
                if (!visitado[v])
                {
                    visitado[v] = true;
                    cola.Enqueue(v);
                }
            }
        }
        Console.WriteLine("Orden: " + string.Join(" ", orden));
        Console.WriteLine("Alcanzables: " + orden.Count);
    }
}`,
        hints: [
          "Si la arista u–v es no dirigida, ¿en cuántas listas debe aparecer?",
          "Ordena cada `adj[i]` con `Sort()` antes de recorrer.",
          "Los alcanzables son exactamente los nodos que salieron de la cola.",
        ],
        difficulty: "medium",
        xpReward: 26,
        testCases: [
          {
            stdin: "6 6\n0 4\n0 2\n4 1\n2 5\n1 3\n5 3\n0\n",
            expectedStdout: "Orden: 0 2 4 5 1 3\nAlcanzables: 6\n",
            visible: true,
            description: "Ciclo de seis paradas",
          },
          {
            stdin: "5 2\n0 1\n3 4\n3\n",
            expectedStdout: "Orden: 3 4\nAlcanzables: 2\n",
            visible: false,
            description: "Grafo desconectado",
          },
          {
            stdin: "3 0\n1\n",
            expectedStdout: "Orden: 1\nAlcanzables: 1\n",
            visible: false,
            description: "Sin aristas",
          },
          {
            stdin: "5 4\n2 4\n2 0\n2 3\n2 1\n4\n",
            expectedStdout: "Orden: 4 2 0 1 3\nAlcanzables: 5\n",
            visible: false,
            description: "Estrella con aristas desordenadas",
          },
        ],
      },
    },
  ],
});
