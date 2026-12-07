import type { PracticeExerciseDefinition } from "../../../../exercises/types";

const NODO_Y_ARBOL_BASE = `class NodoArbol
{
    public int Valor;
    public NodoArbol Izq;
    public NodoArbol Der;
    public NodoArbol(int valor) { Valor = valor; }
}`;

const CONTRATO_NODO = {
  name: "NodoArbol",
  fields: [
    { name: "Valor", type: "int" },
    { name: "Izq", type: "NodoArbol" },
    { name: "Der", type: "NodoArbol" },
  ],
};

export const practice = [
  {
    slug: "pa1-bst-rango",
    title: "Valores en un rango",
    description: "Lista en orden los valores de un BST dentro de [a, b] sin visitar ramas innecesarias.",
    prompt: `## Calificaciones entre a y b

Implementa \`NodoArbol\` y \`ArbolBST\` (campo \`raiz\`, duplicados ignorados) con \`void Insertar(int)\` y \`string EnRango(int a, int b)\`, que regresa en orden ascendente los valores \`v\` con \`a <= v <= b\`, cada uno precedido por un espacio.

Poda el recorrido: sólo baja a la izquierda si \`a < nodo.Valor\` y a la derecha si \`nodo.Valor < b\`. Sin colecciones de .NET ni LINQ.

**Entrada:** línea 1 \`n\`; línea 2 los \`n\` valores; línea 3 \`a b\`.

**Salida**
\`\`\`
En rango: <valores>
Total: <cantidad>
\`\`\``,
    starterCode: `using System;

${NODO_Y_ARBOL_BASE}

class ArbolBST
{
    private NodoArbol raiz;

    public void Insertar(int valor)
    {
        // TODO
    }

    public string EnRango(int a, int b)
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
        string[] rango = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        string valores = arbol.EnRango(int.Parse(rango[0]), int.Parse(rango[1]));
        // TODO: imprime "En rango:" y "Total:"
    }
}`,
    solutionCode: `using System;

${NODO_Y_ARBOL_BASE}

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

    private string Rango(NodoArbol nodo, int a, int b)
    {
        if (nodo == null) return "";
        string texto = "";
        if (a < nodo.Valor) texto += Rango(nodo.Izq, a, b);
        if (a <= nodo.Valor && nodo.Valor <= b) texto += " " + nodo.Valor;
        if (nodo.Valor < b) texto += Rango(nodo.Der, a, b);
        return texto;
    }

    public string EnRango(int a, int b)
    {
        return Rango(raiz, a, b);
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
        string[] rango = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        string valores = arbol.EnRango(int.Parse(rango[0]), int.Parse(rango[1]));
        int total = valores.Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries).Length;
        Console.WriteLine("En rango:" + valores);
        Console.WriteLine("Total: " + total);
    }
}`,
    hints: [
      "Si `nodo.Valor <= a`, ¿puede haber valores del rango en su subárbol izquierdo?",
      "Recorre en inorden, pero sólo entra a cada lado cuando puede contener valores del rango.",
      "Para el total puedes contar los valores de la cadena resultante.",
    ],
    difficulty: "medium",
    xpReward: 30,
    structure: {
      classes: [
        CONTRATO_NODO,
        {
          name: "ArbolBST",
          stores: [{ type: "NodoArbol" }],
          methods: [
            { name: "Insertar", paramCount: 1 },
            { name: "EnRango", returnType: "string", paramCount: 2 },
          ],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "7\n50 30 70 20 40 60 80\n35 65\n",
        expectedStdout: "En rango: 40 50 60\nTotal: 3\n",
      },
      { visible: false, stdin: "3\n5 1 9\n10 20\n", expectedStdout: "En rango:\nTotal: 0\n" },
      { visible: false, stdin: "4\n4 2 6 4\n2 6\n", expectedStdout: "En rango: 2 4 6\nTotal: 3\n" },
    ],
  },
  {
    slug: "pa1-bst-hojas",
    title: "Hojas y nodos internos",
    description: "Clasifica los nodos de un árbol en hojas e internos con un recorrido recursivo.",
    prompt: `## Hojas del árbol

Implementa \`NodoArbol\` y \`ArbolBST\` (campo \`raiz\`, duplicados ignorados) con \`void Insertar(int)\`, \`int ContarHojas()\`, \`int ContarInternos()\` e \`int SumaHojas()\`, todos recursivos. Una **hoja** no tiene hijos; un nodo **interno** tiene al menos uno.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` valores.

**Salida**
\`\`\`
Hojas: <h>
Internos: <i>
Suma de hojas: <s>
\`\`\``,
    starterCode: `using System;

${NODO_Y_ARBOL_BASE}

class ArbolBST
{
    private NodoArbol raiz;

    public void Insertar(int valor) { /* TODO */ }
    public int ContarHojas() { /* TODO */ return 0; }
    public int ContarInternos() { /* TODO */ return 0; }
    public int SumaHojas() { /* TODO */ return 0; }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] datos = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ArbolBST arbol = new ArbolBST();
        for (int i = 0; i < n; i++) arbol.Insertar(int.Parse(datos[i]));
        Console.WriteLine("Hojas: " + arbol.ContarHojas());
        Console.WriteLine("Internos: " + arbol.ContarInternos());
        Console.WriteLine("Suma de hojas: " + arbol.SumaHojas());
    }
}`,
    solutionCode: `using System;

${NODO_Y_ARBOL_BASE}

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

    private bool EsHoja(NodoArbol n)
    {
        return n.Izq == null && n.Der == null;
    }

    private int Hojas(NodoArbol n)
    {
        if (n == null) return 0;
        if (EsHoja(n)) return 1;
        return Hojas(n.Izq) + Hojas(n.Der);
    }

    private int Internos(NodoArbol n)
    {
        if (n == null || EsHoja(n)) return 0;
        return 1 + Internos(n.Izq) + Internos(n.Der);
    }

    private int Suma(NodoArbol n)
    {
        if (n == null) return 0;
        if (EsHoja(n)) return n.Valor;
        return Suma(n.Izq) + Suma(n.Der);
    }

    public int ContarHojas() { return Hojas(raiz); }
    public int ContarInternos() { return Internos(raiz); }
    public int SumaHojas() { return Suma(raiz); }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] datos = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ArbolBST arbol = new ArbolBST();
        for (int i = 0; i < n; i++) arbol.Insertar(int.Parse(datos[i]));
        Console.WriteLine("Hojas: " + arbol.ContarHojas());
        Console.WriteLine("Internos: " + arbol.ContarInternos());
        Console.WriteLine("Suma de hojas: " + arbol.SumaHojas());
    }
}`,
    hints: [
      "¿Cómo reconoces una hoja con sus dos referencias?",
      "Las tres funciones tienen el mismo esqueleto: caso nulo, caso hoja y caso general.",
      "Un árbol de un solo nodo tiene 1 hoja y 0 internos.",
    ],
    difficulty: "easy",
    xpReward: 24,
    structure: {
      classes: [
        CONTRATO_NODO,
        {
          name: "ArbolBST",
          stores: [{ type: "NodoArbol" }],
          methods: [
            { name: "Insertar", paramCount: 1 },
            { name: "ContarHojas", returnType: "int", paramCount: 0 },
            { name: "ContarInternos", returnType: "int", paramCount: 0 },
            { name: "SumaHojas", returnType: "int", paramCount: 0 },
          ],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "7\n50 30 70 20 40 60 80\n",
        expectedStdout: "Hojas: 4\nInternos: 3\nSuma de hojas: 200\n",
      },
      { visible: false, stdin: "1\n9\n", expectedStdout: "Hojas: 1\nInternos: 0\nSuma de hojas: 9\n" },
      { visible: false, stdin: "3\n1 2 3\n", expectedStdout: "Hojas: 1\nInternos: 2\nSuma de hojas: 3\n" },
      { visible: false, stdin: "5\n8 3 10 1 6\n", expectedStdout: "Hojas: 3\nInternos: 2\nSuma de hojas: 17\n" },
    ],
  },
  {
    slug: "pa1-bst-ancestro-comun",
    title: "Ancestro común más cercano",
    description: "Usa la propiedad del BST para encontrar el ancestro común de dos valores en O(altura).",
    prompt: `## Jefe común

En un BST, el **ancestro común más cercano** de \`a\` y \`b\` es el primer nodo, bajando desde la raíz, donde \`a\` y \`b\` dejan de estar del mismo lado (o uno de ellos es el nodo).

- Si ambos son menores que el nodo → baja a la izquierda.
- Si ambos son mayores → baja a la derecha.
- Si no → ese nodo es la respuesta.

Implementa \`NodoArbol\` y \`ArbolBST\` (campo \`raiz\`, duplicados ignorados) con \`void Insertar(int)\` e \`int AncestroComun(int a, int b)\`. Los dos valores existen en el árbol.

**Entrada:** línea 1 \`n\`; línea 2 los \`n\` valores; línea 3 \`a b\`.

**Salida:** \`Ancestro común: <valor>\`.`,
    starterCode: `using System;

${NODO_Y_ARBOL_BASE}

class ArbolBST
{
    private NodoArbol raiz;

    public void Insertar(int valor) { /* TODO */ }

    public int AncestroComun(int a, int b)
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
        string[] datos = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ArbolBST arbol = new ArbolBST();
        for (int i = 0; i < n; i++) arbol.Insertar(int.Parse(datos[i]));
        string[] par = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        Console.WriteLine("Ancestro común: " + arbol.AncestroComun(int.Parse(par[0]), int.Parse(par[1])));
    }
}`,
    solutionCode: `using System;

${NODO_Y_ARBOL_BASE}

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

    public int AncestroComun(int a, int b)
    {
        NodoArbol actual = raiz;
        while (true)
        {
            if (a < actual.Valor && b < actual.Valor)
            {
                actual = actual.Izq;
            }
            else if (a > actual.Valor && b > actual.Valor)
            {
                actual = actual.Der;
            }
            else
            {
                return actual.Valor;
            }
        }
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
        string[] par = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        Console.WriteLine("Ancestro común: " + arbol.AncestroComun(int.Parse(par[0]), int.Parse(par[1])));
    }
}`,
    hints: [
      "¿Qué significa que `a` sea menor que el nodo y `b` sea mayor?",
      "Mientras ambos estén del mismo lado, baja por ese lado.",
      "Si uno de los dos ES el nodo actual, ese nodo es el ancestro común.",
    ],
    difficulty: "medium",
    xpReward: 28,
    structure: {
      classes: [
        CONTRATO_NODO,
        {
          name: "ArbolBST",
          stores: [{ type: "NodoArbol" }],
          methods: [
            { name: "Insertar", paramCount: 1 },
            { name: "AncestroComun", returnType: "int", paramCount: 2 },
          ],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "7\n50 30 70 20 40 60 80\n20 40\n",
        expectedStdout: "Ancestro común: 30\n",
      },
      { visible: false, stdin: "5\n8 3 10 1 6\n1 10\n", expectedStdout: "Ancestro común: 8\n" },
      { visible: false, stdin: "4\n8 3 1 6\n1 3\n", expectedStdout: "Ancestro común: 3\n" },
      { visible: false, stdin: "3\n2 1 3\n3 3\n", expectedStdout: "Ancestro común: 3\n" },
    ],
  },
] satisfies PracticeExerciseDefinition[];
