import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "insertar-buscar-bst",
  title: "Buscar en un árbol binario de búsqueda",
  description:
    "Aprovecha la regla menores-izquierda, mayores-derecha para descartar un subárbol completo en cada paso.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Un camino, no todo el árbol

En un **BST** (árbol binario de búsqueda), para cada nodo:
- todo su subárbol izquierdo es **menor**;
- todo su subárbol derecho es **mayor**.

Buscar \`x\` es bajar por un solo camino:

\`\`\`
actual = raiz
mientras actual != null:
    si x == actual.Valor → encontrado
    si x <  actual.Valor → actual = actual.Izq
    si no               → actual = actual.Der
\`\`\`

El costo es la **altura** del árbol: O(log n) si está balanceado, pero O(n) si se degeneró en una "lista" (por ejemplo, al insertar datos ya ordenados).`,
    },
    {
      type: "code_example",
      code: `using System;

class NodoArbol
{
    public int Valor;
    public NodoArbol Izq;
    public NodoArbol Der;
    public NodoArbol(int valor) { Valor = valor; }
}

class Program
{
    static bool Contiene(NodoArbol raiz, int x)
    {
        NodoArbol actual = raiz;
        while (actual != null)
        {
            if (x == actual.Valor) return true;
            actual = x < actual.Valor ? actual.Izq : actual.Der;
        }
        return false;
    }

    static void Main()
    {
        NodoArbol raiz = new NodoArbol(50);
        raiz.Izq = new NodoArbol(30);
        raiz.Der = new NodoArbol(70);
        Console.WriteLine("Contiene 30: " + (Contiene(raiz, 30) ? "SI" : "NO"));
        Console.WriteLine("Contiene 65: " + (Contiene(raiz, 65) ? "SI" : "NO"));
    }
}`,
      explanation:
        "Para el 65: 65 > 50 → derecha (70); 65 < 70 → izquierda, que es null. Bastaron dos comparaciones para saber que no está.",
      runnable: true,
      expectedOutput: `Contiene 30: SI
Contiene 65: NO`,
    },
    {
      type: "quiz",
      question:
        "Insertas 10, 20, 30, 40, 50 (en ese orden) en un BST vacío. ¿Cuántas comparaciones necesita, en el peor caso, una búsqueda?",
      options: ["1", "3", "5", "25"],
      correctIndex: 2,
      feedbackPerOption: [
        "Sólo si buscas la raíz.",
        "Eso pasaría si el árbol estuviera balanceado.",
        "",
        "Cada comparación baja un nivel; no hay más de 5 niveles.",
      ],
      explanation:
        "Cada valor queda como hijo derecho del anterior: el árbol es una lista de altura 5. La búsqueda se vuelve O(n).",
    },
    {
      type: "code_completion",
      prompt: "Ordena las líneas del ciclo de búsqueda en un BST.",
      lines: [
        "NodoArbol actual = raiz;",
        "while (actual != null)",
        "{",
        "    if (x == actual.Valor) return true;",
        "    actual = x < actual.Valor ? actual.Izq : actual.Der;",
        "}",
        "return false;",
      ],
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la búsqueda: el hueco 0 elige el subárbol cuando `x` es menor y el hueco 1 cuando es mayor.",
      template: `while (actual != null && actual.Valor != x)
{
    if (x < actual.Valor) actual = {{0}};
    else actual = {{1}};
}`,
      blanks: [{ answer: "actual.Izq" }, { answer: "actual.Der" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Ruta de búsqueda

Implementa \`NodoArbol\` y \`ArbolBST\` (campo \`raiz\`, duplicados ignorados) con \`void Insertar(int valor)\` y \`string Ruta(int x)\`, que regresa los valores de los nodos visitados al buscar \`x\` (desde la raíz, separados por espacio) seguidos de \` | ENCONTRADO\` o \` | NO ENCONTRADO\`. Sin colecciones de .NET.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` valores a insertar; línea 3 \`q\`; línea 4 los \`q\` valores a buscar.

**Salida:** por consulta, \`Ruta <x>: <Ruta(x)>\`.

**Ejemplo:** con el árbol de \`50 30 70 20 40 60 80\`, buscar 65 da \`Ruta 65: 50 70 60 | NO ENCONTRADO\`.`,
        starterCode: `using System;

class NodoArbol
{
    public int Valor;
    public NodoArbol Izq;
    public NodoArbol Der;
    public NodoArbol(int valor) { Valor = valor; }
}

class ArbolBST
{
    private NodoArbol raiz;

    public void Insertar(int valor)
    {
        // TODO
    }

    public string Ruta(int x)
    {
        // TODO
        return "";
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] datos = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ArbolBST arbol = new ArbolBST();
        for (int i = 0; i < n; i++) arbol.Insertar(int.Parse(datos[i]));

        int q = int.Parse(Console.ReadLine());
        string[] consultas = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        for (int i = 0; i < q; i++)
        {
            int x = int.Parse(consultas[i]);
            Console.WriteLine("Ruta " + x + ": " + arbol.Ruta(x));
        }
    }
}`,
        solutionCode: `using System;

class NodoArbol
{
    public int Valor;
    public NodoArbol Izq;
    public NodoArbol Der;
    public NodoArbol(int valor) { Valor = valor; }
}

class ArbolBST
{
    private NodoArbol raiz;

    public void Insertar(int valor)
    {
        if (raiz == null)
        {
            raiz = new NodoArbol(valor);
            return;
        }
        NodoArbol actual = raiz;
        while (true)
        {
            if (valor == actual.Valor)
            {
                return;
            }
            if (valor < actual.Valor)
            {
                if (actual.Izq == null)
                {
                    actual.Izq = new NodoArbol(valor);
                    return;
                }
                actual = actual.Izq;
            }
            else
            {
                if (actual.Der == null)
                {
                    actual.Der = new NodoArbol(valor);
                    return;
                }
                actual = actual.Der;
            }
        }
    }

    public string Ruta(int x)
    {
        string ruta = "";
        NodoArbol actual = raiz;
        while (actual != null)
        {
            ruta += (ruta.Length == 0 ? "" : " ") + actual.Valor;
            if (x == actual.Valor)
            {
                return ruta + " | ENCONTRADO";
            }
            actual = x < actual.Valor ? actual.Izq : actual.Der;
        }
        return ruta + " | NO ENCONTRADO";
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] datos = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ArbolBST arbol = new ArbolBST();
        for (int i = 0; i < n; i++) arbol.Insertar(int.Parse(datos[i]));

        int q = int.Parse(Console.ReadLine());
        string[] consultas = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        for (int i = 0; i < q; i++)
        {
            int x = int.Parse(consultas[i]);
            Console.WriteLine("Ruta " + x + ": " + arbol.Ruta(x));
        }
    }
}`,
        hints: [
          "¿En qué momento agregas un valor a la ruta: antes o después de compararlo?",
          "Agrega cada nodo visitado; si es el buscado, termina con ` | ENCONTRADO`.",
          "Si llegas a null, el valor no está: termina con ` | NO ENCONTRADO`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "NodoArbol",
              fields: [
                { name: "Valor", type: "int" },
                { name: "Izq", type: "NodoArbol" },
                { name: "Der", type: "NodoArbol" },
              ],
            },
            {
              name: "ArbolBST",
              stores: [{ type: "NodoArbol" }],
              methods: [
                { name: "Insertar", paramCount: 1 },
                { name: "Ruta", returnType: "string", paramCount: 1 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "7\n50 30 70 20 40 60 80\n2\n40 65\n",
            expectedStdout: "Ruta 40: 50 30 40 | ENCONTRADO\nRuta 65: 50 70 60 | NO ENCONTRADO\n",
          },
          {
            visible: false,
            stdin: "1\n10\n2\n10 5\n",
            expectedStdout: "Ruta 10: 10 | ENCONTRADO\nRuta 5: 10 | NO ENCONTRADO\n",
          },
          {
            visible: false,
            stdin: "5\n5 4 3 2 1\n1\n1\n",
            expectedStdout: "Ruta 1: 5 4 3 2 1 | ENCONTRADO\n",
            description: "Árbol degenerado",
          },
        ],
      },
    },
  ],
});
