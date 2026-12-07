import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "orden-topologico",
  title: "Orden topológico",
  description:
    "Ordena tareas con dependencias (materias con prerrequisito) con el algoritmo de Kahn, y descubre cuándo es imposible.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Primero lo que no depende de nada

En un grafo **dirigido**, el arco \`a → b\` significa "\`a\` va antes que \`b\`" (Programación antes que Estructuras de datos). Un **orden topológico** acomoda los vértices para que todo arco vaya de izquierda a derecha.

El **grado de entrada** de un vértice es cuántos arcos llegan a él: cuántos prerrequisitos le faltan.

**Algoritmo de Kahn:**

1. Calcula el grado de entrada de todos.
2. Toma un vértice con grado 0 (aquí, el **menor** disponible, para que la salida sea única), agrégalo al orden y "borra" sus arcos: resta 1 al grado de cada destino.
3. Repite. Si te quedas sin vértices de grado 0 antes de terminar, hay un **ciclo**: no existe orden posible.

Sólo existe orden topológico si el grafo dirigido **no tiene ciclos** (es un DAG).`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int v = 4;
        List<int>[] ady = new List<int>[v];
        for (int i = 0; i < v; i++) ady[i] = new List<int>();
        int[] grado = new int[v];
        int[,] arcos = { { 0, 2 }, { 1, 2 }, { 2, 3 } };
        for (int k = 0; k < arcos.GetLength(0); k++)
        {
            ady[arcos[k, 0]].Add(arcos[k, 1]);
            grado[arcos[k, 1]]++;
        }
        Console.WriteLine("Grado de entrada: " + string.Join(" ", grado));

        bool[] usado = new bool[v];
        string orden = "";
        for (int paso = 0; paso < v; paso++)
        {
            int u = -1;
            for (int i = 0; i < v && u == -1; i++)
            {
                if (!usado[i] && grado[i] == 0) u = i;
            }
            usado[u] = true;
            orden += " " + u;
            foreach (int w in ady[u]) grado[w]--;
        }
        Console.WriteLine("Orden:" + orden);
    }
}`,
      explanation:
        "0 y 1 no tienen prerrequisitos. Al sacar 0, el 2 baja a grado 1; al sacar 1, baja a 0 y queda libre; al sacar 2, se libera el 3. Este ejemplo no tiene ciclos, así que siempre hay un `u` disponible.",
      runnable: true,
      expectedOutput: `Grado de entrada: 0 0 2 1
Orden: 0 1 2 3`,
    },
    {
      type: "quiz",
      question:
        "En Kahn, después de procesar 3 de 5 vértices ya no queda ninguno con grado de entrada 0. ¿Qué significa?",
      options: [
        "Que el orden ya está completo",
        "Que los 2 vértices restantes forman parte de un ciclo o dependen de uno",
        "Que hay que reiniciar los grados",
        "Que el grafo no es conexo",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Faltan 2 vértices por acomodar.",
        "",
        "Reiniciar no cambia nada: las dependencias siguen ahí.",
        "Un grafo no conexo sí puede tener orden topológico.",
      ],
      explanation:
        "Si todos los restantes esperan a otro restante, se esperan en círculo: no hay orden posible.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada concepto con su significado en un plan de estudios.",
      pairs: [
        { left: "Arco a → b", right: "a es prerrequisito de b" },
        { left: "Grado de entrada 0", right: "Materia que ya se puede cursar" },
        { left: "Restar 1 al grado de los destinos", right: "Aprobar una materia" },
        { left: "Ciclo", right: "Plan imposible de terminar" },
      ],
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el registro de un arco y el paso de Kahn: el hueco 0 actualiza el grado del destino al agregar el arco y el hueco 1 lo actualiza al sacar `u`.",
      template: `public void AgregarArco(int a, int b)
{
    ady[a].Add(b);
    {{0}};
}

foreach (int w in ady[u]) {{1}};`,
      blanks: [
        { answer: "gradoEntrada[b]++", pattern: "gradoEntrada\\[b\\]\\+\\+|\\+\\+gradoEntrada\\[b\\]|gradoEntrada\\[b\\]\\s*\\+=\\s*1" },
        { answer: "grado[w]--", pattern: "grado\\[w\\]--|--grado\\[w\\]|grado\\[w\\]\\s*-=\\s*1" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Orden de tareas del proyecto

Implementa \`class GrafoDirigido\` con los campos \`List<int>[] ady\` e \`int[] gradoEntrada\`, \`void AgregarArco(int a, int b)\` e \`int[] OrdenTopologico()\` con el algoritmo de Kahn, que regresa \`null\` si hay un ciclo. En cada paso toma el vértice **de menor número** con grado 0 que no se haya usado. No modifiques \`gradoEntrada\`: trabaja sobre una copia. No uses \`Queue<T>\`, \`PriorityQueue\`, \`SortedSet\` ni LINQ.

**Entrada:** línea 1 \`V E\`; luego \`E\` líneas \`a b\` (el arco \`a → b\`).

**Salida:** \`Orden: <vértices separados por un espacio>\` o \`CICLO\`.`,
        starterCode: `using System;
using System.Collections.Generic;

class GrafoDirigido
{
    private List<int>[] ady;
    private int[] gradoEntrada;

    public GrafoDirigido(int vertices)
    {
        ady = new List<int>[vertices];
        for (int i = 0; i < vertices; i++) ady[i] = new List<int>();
        gradoEntrada = new int[vertices];
    }

    public void AgregarArco(int a, int b)
    {
        // TODO
    }

    public int[] OrdenTopologico()
    {
        // TODO
        return null;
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
            g.AgregarArco(int.Parse(p[0]), int.Parse(p[1]));
        }
        int[] orden = g.OrdenTopologico();
        if (orden == null)
        {
            Console.WriteLine("CICLO");
        }
        else
        {
            Console.WriteLine("Orden: " + string.Join(" ", orden));
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class GrafoDirigido
{
    private List<int>[] ady;
    private int[] gradoEntrada;

    public GrafoDirigido(int vertices)
    {
        ady = new List<int>[vertices];
        for (int i = 0; i < vertices; i++) ady[i] = new List<int>();
        gradoEntrada = new int[vertices];
    }

    public void AgregarArco(int a, int b)
    {
        ady[a].Add(b);
        gradoEntrada[b]++;
    }

    public int[] OrdenTopologico()
    {
        int n = ady.Length;
        int[] grado = new int[n];
        for (int i = 0; i < n; i++) grado[i] = gradoEntrada[i];
        bool[] usado = new bool[n];
        int[] orden = new int[n];

        for (int paso = 0; paso < n; paso++)
        {
            int u = -1;
            for (int i = 0; i < n; i++)
            {
                if (!usado[i] && grado[i] == 0)
                {
                    u = i;
                    break;
                }
            }
            if (u == -1)
            {
                return null;
            }
            usado[u] = true;
            orden[paso] = u;
            foreach (int w in ady[u])
            {
                grado[w]--;
            }
        }
        return orden;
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
            g.AgregarArco(int.Parse(p[0]), int.Parse(p[1]));
        }
        int[] orden = g.OrdenTopologico();
        if (orden == null)
        {
            Console.WriteLine("CICLO");
        }
        else
        {
            Console.WriteLine("Orden: " + string.Join(" ", orden));
        }
    }
}`,
        hints: [
          "¿Cómo reconoces, en cada paso, qué tareas ya no esperan a nadie?",
          "Copia `gradoEntrada` a un arreglo `grado` y busca el menor `i` no usado con `grado[i] == 0`.",
          "Si en algún paso no encuentras ninguno, regresa `null`: hay un ciclo.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "GrafoDirigido",
              fields: [
                { name: "ady", type: "List<int>[]" },
                { name: "gradoEntrada", type: "int[]" },
              ],
              methods: [
                { name: "AgregarArco", paramCount: 2 },
                { name: "OrdenTopologico", returnType: "int[]", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "6 6\n0 1\n0 2\n1 3\n2 3\n3 4\n5 4\n",
            expectedStdout: "Orden: 0 1 2 3 5 4\n",
          },
          { visible: false, stdin: "3 3\n0 1\n1 2\n2 0\n", expectedStdout: "CICLO\n", description: "Ciclo" },
          { visible: false, stdin: "4 0\n", expectedStdout: "Orden: 0 1 2 3\n", description: "Sin dependencias" },
          {
            visible: false,
            stdin: "4 3\n3 2\n2 1\n1 0\n",
            expectedStdout: "Orden: 3 2 1 0\n",
            description: "Cadena invertida",
          },
        ],
      },
    },
  ],
});
