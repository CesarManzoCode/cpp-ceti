import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "altura-min-max",
  title: "Altura, tamaño, mínimo y máximo",
  description:
    "Calcula propiedades del árbol con recursión: cuenta nodos, mide su altura y encuentra los extremos del BST.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Preguntas que se responden con recursión

Casi cualquier pregunta sobre un árbol tiene la forma "combina lo de mis dos hijos":

| Pregunta | Caso base (null) | Caso recursivo |
| --- | --- | --- |
| ¿Cuántos nodos? | 0 | 1 + Contar(izq) + Contar(der) |
| ¿Qué altura? | 0 | 1 + max(Altura(izq), Altura(der)) |

Aquí la **altura** cuenta niveles: un árbol de un solo nodo mide 1.

En un BST los extremos ni siquiera necesitan recursión:
- **Mínimo:** baja siempre a la izquierda hasta que no haya más.
- **Máximo:** baja siempre a la derecha.`,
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
    static NodoArbol Insertar(NodoArbol n, int v)
    {
        if (n == null) return new NodoArbol(v);
        if (v < n.Valor) n.Izq = Insertar(n.Izq, v);
        else if (v > n.Valor) n.Der = Insertar(n.Der, v);
        return n;
    }

    static int Altura(NodoArbol n)
    {
        if (n == null) return 0;
        return 1 + Math.Max(Altura(n.Izq), Altura(n.Der));
    }

    static int Contar(NodoArbol n)
    {
        if (n == null) return 0;
        return 1 + Contar(n.Izq) + Contar(n.Der);
    }

    static void Main()
    {
        NodoArbol raiz = null;
        foreach (int v in new int[] { 8, 3, 10, 1 })
        {
            raiz = Insertar(raiz, v);
        }
        Console.WriteLine("Altura: " + Altura(raiz));
        Console.WriteLine("Nodos: " + Contar(raiz));
    }
}`,
      explanation:
        "El camino más largo es 8 → 3 → 1: tres niveles. `Contar` visita los 4 nodos una vez cada uno: O(n).",
      runnable: true,
      expectedOutput: `Altura: 3
Nodos: 4`,
    },
    {
      type: "quiz",
      question: "¿Dónde está el valor MÍNIMO de un BST?",
      options: [
        "Siempre en la raíz",
        "En el nodo al que llegas bajando siempre por la izquierda",
        "En cualquier hoja",
        "En el último nivel, a la derecha",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "La raíz sólo es el mínimo si no tiene hijo izquierdo.",
        "",
        "Hay hojas con valores grandes (por ejemplo, la más a la derecha).",
        "A la derecha están los mayores.",
      ],
      explanation:
        "Todo lo menor está a la izquierda; cuando ya no hay hijo izquierdo, no existe un valor menor.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa `Altura`: el hueco 0 es lo que mide un árbol vacío y el hueco 1 combina las alturas de los hijos.",
      template: `static int Altura(NodoArbol n)
{
    if (n == null) return {{0}};
    return 1 + {{1}};
}`,
      blanks: [{ answer: "0" }, { answer: "Math.Max(Altura(n.Izq), Altura(n.Der))" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Reporte del árbol

Implementa \`NodoArbol\` y \`ArbolBST\` (campo \`raiz\`, duplicados ignorados) con:
- \`void Insertar(int valor)\`
- \`int Contar()\` y \`int Altura()\` (recursivos; árbol de un nodo = altura 1)
- \`int Minimo()\` y \`int Maximo()\`

Sin colecciones de .NET ni LINQ.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` enteros.

**Salida**
\`\`\`
Nodos: <n>
Altura: <h>
Mínimo: <valor>
Máximo: <valor>
\`\`\``,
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

    public int Contar()
    {
        // TODO
        return 0;
    }

    public int Altura()
    {
        // TODO
        return 0;
    }

    public int Minimo()
    {
        // TODO
        return 0;
    }

    public int Maximo()
    {
        // TODO
        return 0;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ArbolBST arbol = new ArbolBST();
        for (int i = 0; i < n; i++) arbol.Insertar(int.Parse(partes[i]));

        Console.WriteLine("Nodos: " + arbol.Contar());
        Console.WriteLine("Altura: " + arbol.Altura());
        Console.WriteLine("Mínimo: " + arbol.Minimo());
        Console.WriteLine("Máximo: " + arbol.Maximo());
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

    private NodoArbol InsertarEn(NodoArbol nodo, int valor)
    {
        if (nodo == null) return new NodoArbol(valor);
        if (valor < nodo.Valor) nodo.Izq = InsertarEn(nodo.Izq, valor);
        else if (valor > nodo.Valor) nodo.Der = InsertarEn(nodo.Der, valor);
        return nodo;
    }

    public void Insertar(int valor)
    {
        raiz = InsertarEn(raiz, valor);
    }

    private int ContarDesde(NodoArbol n)
    {
        if (n == null) return 0;
        return 1 + ContarDesde(n.Izq) + ContarDesde(n.Der);
    }

    private int AlturaDesde(NodoArbol n)
    {
        if (n == null) return 0;
        return 1 + Math.Max(AlturaDesde(n.Izq), AlturaDesde(n.Der));
    }

    public int Contar() { return ContarDesde(raiz); }
    public int Altura() { return AlturaDesde(raiz); }

    public int Minimo()
    {
        NodoArbol actual = raiz;
        while (actual.Izq != null) actual = actual.Izq;
        return actual.Valor;
    }

    public int Maximo()
    {
        NodoArbol actual = raiz;
        while (actual.Der != null) actual = actual.Der;
        return actual.Valor;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ArbolBST arbol = new ArbolBST();
        for (int i = 0; i < n; i++) arbol.Insertar(int.Parse(partes[i]));

        Console.WriteLine("Nodos: " + arbol.Contar());
        Console.WriteLine("Altura: " + arbol.Altura());
        Console.WriteLine("Mínimo: " + arbol.Minimo());
        Console.WriteLine("Máximo: " + arbol.Maximo());
    }
}`,
        hints: [
          "¿Qué regresan `Contar` y `Altura` para un subárbol vacío?",
          "Los métodos públicos sin parámetros pueden delegar a versiones privadas recursivas que reciben un nodo.",
          "Mínimo: baja por `Izq` mientras exista; máximo: por `Der`.",
        ],
        difficulty: "medium",
        xpReward: 28,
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
                { name: "Contar", returnType: "int", paramCount: 0 },
                { name: "Altura", returnType: "int", paramCount: 0 },
                { name: "Minimo", returnType: "int", paramCount: 0 },
                { name: "Maximo", returnType: "int", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "7\n50 30 70 20 40 60 80\n",
            expectedStdout: "Nodos: 7\nAltura: 3\nMínimo: 20\nMáximo: 80\n",
          },
          {
            visible: false,
            stdin: "4\n1 2 3 4\n",
            expectedStdout: "Nodos: 4\nAltura: 4\nMínimo: 1\nMáximo: 4\n",
          },
          {
            visible: false,
            stdin: "6\n8 3 10 1 6 14\n",
            expectedStdout: "Nodos: 6\nAltura: 3\nMínimo: 1\nMáximo: 14\n",
          },
          {
            visible: false,
            stdin: "1\n-3\n",
            expectedStdout: "Nodos: 1\nAltura: 1\nMínimo: -3\nMáximo: -3\n",
          },
          {
            visible: false,
            stdin: "3\n5 5 5\n",
            expectedStdout: "Nodos: 1\nAltura: 1\nMínimo: 5\nMáximo: 5\n",
            description: "Duplicados",
          },
        ],
      },
    },
  ],
});
