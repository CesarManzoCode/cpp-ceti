import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "nodo-y-recorrido",
  title: "Nodos enlazados y recorrido",
  description:
    "Construye una lista con nodos que apuntan al siguiente, inserta al inicio en O(1) y recórrela hasta `null`.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Una cadena de nodos

Un arreglo guarda sus elementos juntos en memoria. Una **lista enlazada** guarda cada dato en un **nodo** que además apunta al siguiente:

\`\`\`
cabeza → [10 | •] → [20 | •] → [30 | null]
\`\`\`

\`\`\`csharp
class Nodo
{
    public int Valor;
    public Nodo Siguiente;   // referencia al próximo nodo (o null)
}
\`\`\`

La lista sólo necesita recordar la **cabeza**. Para recorrerla: empieza en la cabeza y avanza con \`actual = actual.Siguiente\` hasta llegar a \`null\`.`,
    },
    {
      type: "code_example",
      code: `using System;

class Nodo
{
    public int Valor;
    public Nodo Siguiente;

    public Nodo(int valor)
    {
        Valor = valor;
        Siguiente = null;
    }
}

class Program
{
    static void Main()
    {
        Nodo cabeza = new Nodo(10);
        cabeza.Siguiente = new Nodo(20);
        cabeza.Siguiente.Siguiente = new Nodo(30);

        string texto = "";
        int nodos = 0;
        Nodo actual = cabeza;
        while (actual != null)
        {
            texto += actual.Valor + " -> ";
            nodos++;
            actual = actual.Siguiente;
        }
        Console.WriteLine(texto + "null");
        Console.WriteLine("Nodos: " + nodos);
    }
}`,
      explanation:
        "Los nodos se enlazaron a mano. El recorrido no usa índices: sólo sigue las referencias `Siguiente` hasta encontrar `null`.",
      runnable: true,
      expectedOutput: `10 -> 20 -> 30 -> null
Nodos: 3`,
    },
    {
      type: "quiz",
      question: "Para insertar un valor AL INICIO de una lista enlazada de n nodos, ¿cuánto trabajo se necesita?",
      options: [
        "O(1): crear el nodo, apuntarlo a la cabeza y mover la cabeza",
        "O(n): recorrer toda la lista",
        "O(n): recorrer los elementos uno a la derecha como en un arreglo",
        "O(log n)",
      ],
      correctIndex: 0,
      feedbackPerOption: [
        "",
        "No hace falta llegar al final para insertar al inicio.",
        "En una lista enlazada nadie se recorre: sólo cambian dos referencias.",
        "No hay ninguna división del problema a la mitad.",
      ],
      explanation:
        "Insertar al inicio cambia dos referencias, sin importar cuántos nodos haya.",
    },
    {
      type: "code_completion",
      prompt: "Ordena las líneas de `InsertarInicio`.",
      lines: [
        "public void InsertarInicio(int valor)",
        "{",
        "    Nodo nuevo = new Nodo(valor);",
        "    nuevo.Siguiente = cabeza;",
        "    cabeza = nuevo;",
        "    cantidad++;",
        "}",
      ],
      explanation:
        "Si mueves la cabeza ANTES de enlazar el nuevo nodo, pierdes la referencia al resto de la lista.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el recorrido: el hueco 0 es la condición para seguir avanzando y el hueco 1 avanza al siguiente nodo.",
      template: `Nodo actual = cabeza;
while ({{0}})
{
    Console.WriteLine(actual.Valor);
    actual = {{1}};
}`,
      blanks: [
        { answer: "actual != null", pattern: "actual\\s*!=\\s*null" },
        { answer: "actual.Siguiente" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Pila de expedientes

En la oficina de control escolar cada expediente nuevo se coloca **al inicio**. Implementa:

- \`class Nodo\` con los campos \`int Valor\` y \`Nodo Siguiente\`.
- \`class ListaEnlazada\` con un campo \`Nodo cabeza\` y los métodos \`InsertarInicio(int valor)\`, \`int Contar()\` y \`string Texto()\`.

**Prohibido** usar \`List<T>\`, \`LinkedList<T>\` o arreglos para guardar los datos de la lista: la lista ES la cadena de nodos.

\`Texto()\` regresa los valores desde la cabeza con el formato \`v1 -> v2 -> ... -> null\`.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` enteros, que se insertan al inicio en ese orden.

**Salida**
\`\`\`
<Texto()>
Nodos: <Contar()>
\`\`\`

**Ejemplo:** \`3\` y \`10 20 30\` → \`30 -> 20 -> 10 -> null\` y \`Nodos: 3\`.`,
        starterCode: `using System;

class Nodo
{
    public int Valor;
    public Nodo Siguiente;

    public Nodo(int valor)
    {
        Valor = valor;
    }
}

class ListaEnlazada
{
    private Nodo cabeza;
    private int cantidad;

    public void InsertarInicio(int valor)
    {
        // TODO
    }

    public int Contar()
    {
        return cantidad;
    }

    public string Texto()
    {
        // TODO: recorre desde la cabeza
        return "null";
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ListaEnlazada lista = new ListaEnlazada();
        for (int i = 0; i < n; i++)
        {
            lista.InsertarInicio(int.Parse(partes[i]));
        }
        Console.WriteLine(lista.Texto());
        Console.WriteLine("Nodos: " + lista.Contar());
    }
}`,
        solutionCode: `using System;

class Nodo
{
    public int Valor;
    public Nodo Siguiente;

    public Nodo(int valor)
    {
        Valor = valor;
    }
}

class ListaEnlazada
{
    private Nodo cabeza;
    private int cantidad;

    public void InsertarInicio(int valor)
    {
        Nodo nuevo = new Nodo(valor);
        nuevo.Siguiente = cabeza;
        cabeza = nuevo;
        cantidad++;
    }

    public int Contar()
    {
        return cantidad;
    }

    public string Texto()
    {
        string texto = "";
        Nodo actual = cabeza;
        while (actual != null)
        {
            texto += actual.Valor + " -> ";
            actual = actual.Siguiente;
        }
        return texto + "null";
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ListaEnlazada lista = new ListaEnlazada();
        for (int i = 0; i < n; i++)
        {
            lista.InsertarInicio(int.Parse(partes[i]));
        }
        Console.WriteLine(lista.Texto());
        Console.WriteLine("Nodos: " + lista.Contar());
    }
}`,
        hints: [
          "¿A qué debe apuntar el nodo nuevo antes de convertirse en la cabeza?",
          "Orden: `nuevo.Siguiente = cabeza;` y después `cabeza = nuevo;`.",
          "En `Texto()`, concatena `valor + \" -> \"` por cada nodo y agrega `null` al final.",
        ],
        difficulty: "easy",
        xpReward: 28,
        structure: {
          classes: [
            {
              name: "Nodo",
              fields: [
                { name: "Valor", type: "int" },
                { name: "Siguiente", type: "Nodo" },
              ],
            },
            {
              name: "ListaEnlazada",
              stores: [{ type: "Nodo" }],
              methods: [
                { name: "InsertarInicio", paramCount: 1 },
                { name: "Contar", returnType: "int", paramCount: 0 },
                { name: "Texto", returnType: "string", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "3\n10 20 30\n",
            expectedStdout: "30 -> 20 -> 10 -> null\nNodos: 3\n",
          },
          { visible: false, stdin: "1\n7\n", expectedStdout: "7 -> null\nNodos: 1\n" },
          {
            visible: false,
            stdin: "5\n1 2 3 4 5\n",
            expectedStdout: "5 -> 4 -> 3 -> 2 -> 1 -> null\nNodos: 5\n",
          },
        ],
      },
    },
  ],
});
