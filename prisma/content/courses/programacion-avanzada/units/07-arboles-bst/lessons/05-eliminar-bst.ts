import { defineLesson } from "../../../../../authoring";

export const leccion05 = defineLesson({
  slug: "eliminar-bst",
  title: "Eliminar en un BST",
  description:
    "Quita un valor del árbol cubriendo los tres casos: hoja, un hijo y dos hijos (con el sucesor inorden).",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Tres casos

Primero encuentra el nodo (como en la búsqueda). Después:

1. **Hoja** (sin hijos): simplemente desaparece → regresa \`null\`.
2. **Un hijo**: el hijo toma su lugar → regresa ese hijo.
3. **Dos hijos**: busca el **sucesor inorden** (el mínimo del subárbol derecho), copia su valor en el nodo y elimina el sucesor del subárbol derecho (el sucesor tiene a lo más un hijo, así que cae en el caso 1 o 2).

Con una función recursiva que **regresa la nueva raíz del subárbol**, los tres casos quedan en pocas líneas: \`nodo.Izq = Eliminar(nodo.Izq, x)\`.`,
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
    static string In(NodoArbol n)
    {
        if (n == null) return "";
        return In(n.Izq) + " " + n.Valor + In(n.Der);
    }

    static void Main()
    {
        NodoArbol raiz = new NodoArbol(8);
        raiz.Izq = new NodoArbol(3);
        raiz.Der = new NodoArbol(10);
        raiz.Izq.Izq = new NodoArbol(1);
        Console.WriteLine("Antes:" + In(raiz));

        // El 3 tiene un solo hijo (el 1): el hijo toma su lugar
        raiz.Izq = raiz.Izq.Izq;
        Console.WriteLine("Después:" + In(raiz));
    }
}`,
      explanation:
        "El 1 sube a ocupar el lugar del 3. Como todo el subárbol del 3 era menor que 8, el árbol sigue siendo un BST válido.",
      runnable: true,
      expectedOutput: `Antes: 1 3 8 10
Después: 1 8 10`,
    },
    {
      type: "quiz",
      question:
        "En el BST de `50 30 70 20 40 60 80` eliminas el 50 (dos hijos). ¿Qué valor queda en la raíz si usas el sucesor inorden?",
      options: ["40", "60", "70", "80"],
      correctIndex: 1,
      feedbackPerOption: [
        "40 es el PREDECESOR (máximo del subárbol izquierdo); también funcionaría, pero no es el sucesor.",
        "",
        "70 es el hijo derecho, pero no el menor de ese subárbol.",
        "80 es el máximo del árbol.",
      ],
      explanation:
        "El sucesor es el mínimo del subárbol derecho: desde 70 baja a la izquierda → 60.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada caso de eliminación con lo que regresa la función para ese nodo.",
      pairs: [
        { left: "Hoja", right: "null" },
        { left: "Sólo hijo derecho", right: "nodo.Der" },
        { left: "Sólo hijo izquierdo", right: "nodo.Izq" },
        { left: "Dos hijos", right: "El mismo nodo, con el valor del sucesor" },
      ],
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el caso de dos hijos: el hueco 0 copia el valor del sucesor y el hueco 1 elimina al sucesor del subárbol derecho.",
      template: `NodoArbol sucesor = nodo.Der;
while (sucesor.Izq != null) sucesor = sucesor.Izq;
nodo.Valor = {{0}};
nodo.Der = {{1}};`,
      blanks: [{ answer: "sucesor.Valor" }, { answer: "EliminarEn(nodo.Der, sucesor.Valor)" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Bajas en el padrón

Implementa \`NodoArbol\` y \`ArbolBST\` (campo \`raiz\`, duplicados ignorados) con \`void Insertar(int)\`, \`void Eliminar(int)\` (si el valor no existe, no pasa nada; para dos hijos usa el **sucesor inorden**), \`string Inorden()\` y \`string Preorden()\` (cada valor precedido por un espacio). Sin colecciones de .NET.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` valores; línea 3 \`k\` (k ≥ 1); línea 4 los \`k\` valores a eliminar, en orden.

**Salida**
\`\`\`
Inorden: ...
Preorden: ...
\`\`\`
(si el árbol queda vacío, las líneas son sólo \`Inorden:\` y \`Preorden:\`).`,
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

    public void Eliminar(int valor)
    {
        // TODO
    }

    public string Inorden()
    {
        // TODO
        return "";
    }

    public string Preorden()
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

        int k = int.Parse(Console.ReadLine());
        string[] bajas = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        for (int i = 0; i < k; i++) arbol.Eliminar(int.Parse(bajas[i]));

        Console.WriteLine("Inorden:" + arbol.Inorden());
        Console.WriteLine("Preorden:" + arbol.Preorden());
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

    private NodoArbol EliminarEn(NodoArbol nodo, int valor)
    {
        if (nodo == null)
        {
            return null;
        }
        if (valor < nodo.Valor)
        {
            nodo.Izq = EliminarEn(nodo.Izq, valor);
        }
        else if (valor > nodo.Valor)
        {
            nodo.Der = EliminarEn(nodo.Der, valor);
        }
        else
        {
            if (nodo.Izq == null) return nodo.Der;
            if (nodo.Der == null) return nodo.Izq;
            NodoArbol sucesor = nodo.Der;
            while (sucesor.Izq != null) sucesor = sucesor.Izq;
            nodo.Valor = sucesor.Valor;
            nodo.Der = EliminarEn(nodo.Der, sucesor.Valor);
        }
        return nodo;
    }

    public void Eliminar(int valor)
    {
        raiz = EliminarEn(raiz, valor);
    }

    private string In(NodoArbol n)
    {
        if (n == null) return "";
        return In(n.Izq) + " " + n.Valor + In(n.Der);
    }

    private string Pre(NodoArbol n)
    {
        if (n == null) return "";
        return " " + n.Valor + Pre(n.Izq) + Pre(n.Der);
    }

    public string Inorden() { return In(raiz); }
    public string Preorden() { return Pre(raiz); }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] datos = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ArbolBST arbol = new ArbolBST();
        for (int i = 0; i < n; i++) arbol.Insertar(int.Parse(datos[i]));

        int k = int.Parse(Console.ReadLine());
        string[] bajas = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        for (int i = 0; i < k; i++) arbol.Eliminar(int.Parse(bajas[i]));

        Console.WriteLine("Inorden:" + arbol.Inorden());
        Console.WriteLine("Preorden:" + arbol.Preorden());
    }
}`,
        hints: [
          "¿Qué debe regresar la función recursiva cuando el nodo eliminado es una hoja?",
          "Si falta uno de los hijos, regresa el otro (puede ser null).",
          "Con dos hijos: copia el mínimo del subárbol derecho y elimínalo de ahí con la misma función.",
        ],
        difficulty: "hard",
        xpReward: 35,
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
                { name: "Eliminar", paramCount: 1 },
                { name: "Inorden", returnType: "string", paramCount: 0 },
                { name: "Preorden", returnType: "string", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "7\n50 30 70 20 40 60 80\n2\n30 50\n",
            expectedStdout: "Inorden: 20 40 60 70 80\nPreorden: 60 40 20 70 80\n",
            description: "Dos hijos dos veces",
          },
          {
            visible: false,
            stdin: "3\n2 1 3\n1\n9\n",
            expectedStdout: "Inorden: 1 2 3\nPreorden: 2 1 3\n",
            description: "No existe",
          },
          {
            visible: false,
            stdin: "4\n10 5 15 12\n2\n15 10\n",
            expectedStdout: "Inorden: 5 12\nPreorden: 12 5\n",
            description: "Un hijo y luego dos hijos",
          },
          {
            visible: false,
            stdin: "1\n7\n1\n7\n",
            expectedStdout: "Inorden:\nPreorden:\n",
            description: "Queda vacío",
          },
        ],
      },
    },
  ],
});
