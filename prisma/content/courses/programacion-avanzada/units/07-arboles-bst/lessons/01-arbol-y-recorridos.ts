import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "arbol-y-recorridos",
  title: "Árboles binarios y sus recorridos",
  description:
    "Modela un árbol con nodos que tienen hijo izquierdo y derecho, y recórrelo en preorden, inorden y postorden.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Cada nodo, dos hijos

\`\`\`
        8          ← raíz
      /   \\
     3     10
    / \\
   1   6         ← 1, 6 y 10 son hojas
\`\`\`

\`\`\`csharp
class NodoArbol
{
    public int Valor;
    public NodoArbol Izq;
    public NodoArbol Der;
}
\`\`\`

Los tres recorridos en profundidad sólo cambian **cuándo** visitas el nodo:

| Recorrido | Orden | Ejemplo |
| --- | --- | --- |
| Preorden | nodo, izq, der | 8 3 1 6 10 |
| Inorden | izq, nodo, der | 1 3 6 8 10 |
| Postorden | izq, der, nodo | 1 6 3 10 8 |`,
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
    static string Pre(NodoArbol n)
    {
        if (n == null) return "";
        return " " + n.Valor + Pre(n.Izq) + Pre(n.Der);
    }

    static string In(NodoArbol n)
    {
        if (n == null) return "";
        return In(n.Izq) + " " + n.Valor + In(n.Der);
    }

    static string Post(NodoArbol n)
    {
        if (n == null) return "";
        return Post(n.Izq) + Post(n.Der) + " " + n.Valor;
    }

    static void Main()
    {
        NodoArbol raiz = new NodoArbol(8);
        raiz.Izq = new NodoArbol(3);
        raiz.Der = new NodoArbol(10);
        raiz.Izq.Izq = new NodoArbol(1);
        raiz.Izq.Der = new NodoArbol(6);

        Console.WriteLine("Preorden:" + Pre(raiz));
        Console.WriteLine("Inorden:" + In(raiz));
        Console.WriteLine("Postorden:" + Post(raiz));
    }
}`,
      explanation:
        "Las tres funciones tienen el mismo caso base (nodo nulo → cadena vacía) y las mismas dos llamadas; sólo se mueve el lugar donde se agrega `n.Valor`.",
      runnable: true,
      expectedOutput: `Preorden: 8 3 1 6 10
Inorden: 1 3 6 8 10
Postorden: 1 6 3 10 8`,
    },
    {
      type: "quiz",
      question:
        "En un árbol binario de búsqueda (a la izquierda los menores, a la derecha los mayores), ¿qué recorrido entrega los valores ordenados de menor a mayor?",
      options: ["Preorden", "Inorden", "Postorden", "Ninguno"],
      correctIndex: 1,
      feedbackPerOption: [
        "El preorden siempre empieza por la raíz, que no tiene por qué ser la menor.",
        "",
        "El postorden termina en la raíz.",
        "Sí hay uno: visita primero todo lo menor, luego el nodo y luego lo mayor.",
      ],
      explanation:
        "Inorden visita el subárbol izquierdo (menores), el nodo y el derecho (mayores): el resultado sale ordenado.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada recorrido con un uso típico.",
      pairs: [
        { left: "Preorden", right: "Copiar el árbol: la raíz se crea antes que sus hijos" },
        { left: "Inorden", right: "Listar un BST en orden" },
        { left: "Postorden", right: "Liberar o evaluar: los hijos antes que el padre" },
      ],
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la inserción en un BST: el hueco 0 crea la hoja cuando llegas a un lugar vacío y los huecos 1 y 2 son los subárboles donde se sigue insertando.",
      template: `NodoArbol InsertarEn(NodoArbol nodo, int valor)
{
    if (nodo == null) return {{0}};
    if (valor < nodo.Valor) nodo.Izq = InsertarEn({{1}}, valor);
    else if (valor > nodo.Valor) nodo.Der = InsertarEn({{2}}, valor);
    return nodo;
}`,
      blanks: [{ answer: "new NodoArbol(valor)" }, { answer: "nodo.Izq" }, { answer: "nodo.Der" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Recorridos de un árbol de matrículas

Implementa \`NodoArbol\` (\`int Valor\`, \`NodoArbol Izq\`, \`NodoArbol Der\`) y \`ArbolBST\` (campo \`NodoArbol raiz\`) con:

- \`void Insertar(int valor)\`: menores a la izquierda, mayores a la derecha; los **duplicados se ignoran**.
- \`string Preorden()\`, \`string Inorden()\`, \`string Postorden()\`: cada valor precedido por un espacio.

Sin colecciones de .NET para el árbol.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` enteros, insertados en ese orden.

**Salida**
\`\`\`
Preorden: ...
Inorden: ...
Postorden: ...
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

    public string Preorden()
    {
        // TODO
        return "";
    }

    public string Inorden()
    {
        // TODO
        return "";
    }

    public string Postorden()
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
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ArbolBST arbol = new ArbolBST();
        for (int i = 0; i < n; i++)
        {
            arbol.Insertar(int.Parse(partes[i]));
        }
        Console.WriteLine("Preorden:" + arbol.Preorden());
        Console.WriteLine("Inorden:" + arbol.Inorden());
        Console.WriteLine("Postorden:" + arbol.Postorden());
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
        if (nodo == null)
        {
            return new NodoArbol(valor);
        }
        if (valor < nodo.Valor)
        {
            nodo.Izq = InsertarEn(nodo.Izq, valor);
        }
        else if (valor > nodo.Valor)
        {
            nodo.Der = InsertarEn(nodo.Der, valor);
        }
        return nodo;
    }

    public void Insertar(int valor)
    {
        raiz = InsertarEn(raiz, valor);
    }

    private string Pre(NodoArbol n)
    {
        if (n == null) return "";
        return " " + n.Valor + Pre(n.Izq) + Pre(n.Der);
    }

    private string In(NodoArbol n)
    {
        if (n == null) return "";
        return In(n.Izq) + " " + n.Valor + In(n.Der);
    }

    private string Post(NodoArbol n)
    {
        if (n == null) return "";
        return Post(n.Izq) + Post(n.Der) + " " + n.Valor;
    }

    public string Preorden() { return Pre(raiz); }
    public string Inorden() { return In(raiz); }
    public string Postorden() { return Post(raiz); }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ArbolBST arbol = new ArbolBST();
        for (int i = 0; i < n; i++)
        {
            arbol.Insertar(int.Parse(partes[i]));
        }
        Console.WriteLine("Preorden:" + arbol.Preorden());
        Console.WriteLine("Inorden:" + arbol.Inorden());
        Console.WriteLine("Postorden:" + arbol.Postorden());
    }
}`,
        hints: [
          "¿Qué hace la inserción cuando llega a un hijo que es null?",
          "Usa un método privado recursivo `InsertarEn(nodo, valor)` que regrese el nodo (nuevo o el mismo).",
          "Si `valor == nodo.Valor`, no hagas nada: así se ignoran duplicados.",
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
                { name: "Preorden", returnType: "string", paramCount: 0 },
                { name: "Inorden", returnType: "string", paramCount: 0 },
                { name: "Postorden", returnType: "string", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "7\n50 30 70 20 40 60 80\n",
            expectedStdout:
              "Preorden: 50 30 20 40 70 60 80\nInorden: 20 30 40 50 60 70 80\nPostorden: 20 40 30 60 80 70 50\n",
          },
          {
            visible: false,
            stdin: "1\n5\n",
            expectedStdout: "Preorden: 5\nInorden: 5\nPostorden: 5\n",
          },
          {
            visible: false,
            stdin: "4\n1 2 3 4\n",
            expectedStdout: "Preorden: 1 2 3 4\nInorden: 1 2 3 4\nPostorden: 4 3 2 1\n",
            description: "Árbol degenerado",
          },
          {
            visible: false,
            stdin: "5\n8 3 8 1 6\n",
            expectedStdout: "Preorden: 8 3 1 6\nInorden: 1 3 6 8\nPostorden: 1 6 3 8\n",
            description: "Duplicado ignorado",
          },
        ],
      },
    },
  ],
});
