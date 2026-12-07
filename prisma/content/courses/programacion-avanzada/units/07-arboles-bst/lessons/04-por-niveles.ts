import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "por-niveles",
  title: "Recorrido por niveles",
  description:
    "Recorre el árbol nivel por nivel con una cola: primero la raíz, luego sus hijos, luego sus nietos.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Por anchura, con una cola

Los recorridos pre/in/post bajan hasta el fondo antes de pasar al vecino (profundidad, pila implícita de la recursión). El recorrido **por niveles** (anchura) usa una **cola**:

1. Encola la raíz.
2. Mientras la cola no esté vacía: desencola un nodo, visítalo y encola sus hijos (izquierdo y luego derecho).

Para separar los niveles, antes de procesar un nivel guarda cuántos nodos hay en la cola: ésos son exactamente los de ese nivel.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class NodoArbol
{
    public int Valor;
    public NodoArbol Izq;
    public NodoArbol Der;
    public NodoArbol(int valor) { Valor = valor; }
}

class Program
{
    static void Main()
    {
        NodoArbol raiz = new NodoArbol(8);
        raiz.Izq = new NodoArbol(3);
        raiz.Der = new NodoArbol(10);
        raiz.Izq.Izq = new NodoArbol(1);
        raiz.Izq.Der = new NodoArbol(6);

        Queue<NodoArbol> cola = new Queue<NodoArbol>();
        cola.Enqueue(raiz);
        string salida = "";
        while (cola.Count > 0)
        {
            NodoArbol n = cola.Dequeue();
            salida += " " + n.Valor;
            if (n.Izq != null) cola.Enqueue(n.Izq);
            if (n.Der != null) cola.Enqueue(n.Der);
        }
        Console.WriteLine("Niveles:" + salida);
    }
}`,
      explanation:
        "La cola ya la implementaste a mano en la unidad 4; aquí usamos `Queue<T>` de .NET como herramienta auxiliar. La estructura que estudiamos es el árbol.",
      runnable: true,
      expectedOutput: `Niveles: 8 3 10 1 6`,
    },
    {
      type: "quiz",
      question: "Si en el recorrido por niveles cambias la cola por una PILA, ¿qué obtienes?",
      options: [
        "El mismo recorrido por niveles",
        "Un recorrido en profundidad",
        "Los valores ordenados",
        "Un error de compilación",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "La pila saca primero lo último que entró: ya no respeta los niveles.",
        "",
        "Para ordenados necesitas inorden sobre un BST.",
        "Compila; sólo cambia el orden de visita.",
      ],
      explanation:
        "Con una pila siempre continúas por el nodo más reciente: bajas en profundidad, como hace la recursión.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la separación por niveles: el hueco 0 guarda cuántos nodos tiene el nivel actual y el hueco 1 saca el siguiente nodo.",
      template: `while (cola.Count > 0)
{
    int enNivel = {{0}};
    for (int i = 0; i < enNivel; i++)
    {
        NodoArbol n = {{1}};
        // visitar y encolar hijos
    }
}`,
      blanks: [{ answer: "cola.Count" }, { answer: "cola.Dequeue()" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Organigrama por niveles

Implementa \`NodoArbol\` y \`ArbolBST\` (campo \`raiz\`, duplicados ignorados) con \`void Insertar(int valor)\` y \`void ImprimirNiveles()\`. Puedes usar \`Queue<NodoArbol>\` de .NET como cola auxiliar; el árbol debe ser tuyo.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` enteros.

**Salida:** una línea por nivel: \`Nivel <k>: <valores de izquierda a derecha>\`, empezando en \`Nivel 1\` (la raíz).`,
        starterCode: `using System;
using System.Collections.Generic;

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

    public void ImprimirNiveles()
    {
        // TODO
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
        arbol.ImprimirNiveles();
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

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

    public void ImprimirNiveles()
    {
        if (raiz == null) return;
        Queue<NodoArbol> cola = new Queue<NodoArbol>();
        cola.Enqueue(raiz);
        int nivel = 1;
        while (cola.Count > 0)
        {
            int enNivel = cola.Count;
            string linea = "Nivel " + nivel + ":";
            for (int i = 0; i < enNivel; i++)
            {
                NodoArbol n = cola.Dequeue();
                linea += " " + n.Valor;
                if (n.Izq != null) cola.Enqueue(n.Izq);
                if (n.Der != null) cola.Enqueue(n.Der);
            }
            Console.WriteLine(linea);
            nivel++;
        }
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
        arbol.ImprimirNiveles();
    }
}`,
        hints: [
          "¿Cuántos nodos de la cola pertenecen al nivel que estás por imprimir?",
          "Guarda `cola.Count` ANTES del ciclo interno: los hijos que encoles ahí son del siguiente nivel.",
          "Encola primero el hijo izquierdo y luego el derecho para imprimir de izquierda a derecha.",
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
                { name: "ImprimirNiveles", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "7\n50 30 70 20 40 60 80\n",
            expectedStdout: "Nivel 1: 50\nNivel 2: 30 70\nNivel 3: 20 40 60 80\n",
          },
          {
            visible: false,
            stdin: "3\n3 2 1\n",
            expectedStdout: "Nivel 1: 3\nNivel 2: 2\nNivel 3: 1\n",
          },
          {
            visible: false,
            stdin: "6\n8 3 10 1 6 14\n",
            expectedStdout: "Nivel 1: 8\nNivel 2: 3 10\nNivel 3: 1 6 14\n",
          },
          { visible: false, stdin: "1\n9\n", expectedStdout: "Nivel 1: 9\n" },
        ],
      },
    },
  ],
});
