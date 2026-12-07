import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "insertar-final-buscar",
  title: "Insertar al final y buscar",
  description:
    "Mantén una referencia a la cola para insertar al final en O(1) y busca un valor recorriendo los nodos.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# La cola ahorra el recorrido

Para insertar al final sin recorrer toda la lista, guarda también la referencia al **último nodo** (\`cola\`):

- Lista vacía → el nuevo nodo es cabeza **y** cola.
- Si no → \`cola.Siguiente = nuevo;\` y luego \`cola = nuevo;\`.

**Buscar** sí es O(n): no hay índices, así que recorres desde la cabeza contando posiciones hasta encontrar el valor o llegar a \`null\` (regresa -1).`,
    },
    {
      type: "code_example",
      code: `using System;

class Nodo
{
    public int Valor;
    public Nodo Siguiente;
    public Nodo(int valor) { Valor = valor; }
}

class ListaEnlazada
{
    private Nodo cabeza;
    private Nodo cola;

    public void InsertarFinal(int valor)
    {
        Nodo nuevo = new Nodo(valor);
        if (cabeza == null)
        {
            cabeza = nuevo;
            cola = nuevo;
        }
        else
        {
            cola.Siguiente = nuevo;
            cola = nuevo;
        }
    }

    public int Buscar(int valor)
    {
        int posicion = 0;
        Nodo actual = cabeza;
        while (actual != null)
        {
            if (actual.Valor == valor) return posicion;
            posicion++;
            actual = actual.Siguiente;
        }
        return -1;
    }

    public string Texto()
    {
        string texto = "";
        for (Nodo actual = cabeza; actual != null; actual = actual.Siguiente)
        {
            texto += actual.Valor + " -> ";
        }
        return texto + "null";
    }
}

class Program
{
    static void Main()
    {
        ListaEnlazada lista = new ListaEnlazada();
        lista.InsertarFinal(4);
        lista.InsertarFinal(8);
        lista.InsertarFinal(15);
        Console.WriteLine(lista.Texto());
        Console.WriteLine("Buscar 8: " + lista.Buscar(8));
        Console.WriteLine("Buscar 99: " + lista.Buscar(99));
    }
}`,
      explanation:
        "Con la cola, cada inserción al final cambia sólo dos referencias. Un `for` también recorre nodos: inicia en la cabeza y avanza con `Siguiente`.",
      runnable: true,
      expectedOutput: `4 -> 8 -> 15 -> null
Buscar 8: 1
Buscar 99: -1`,
    },
    {
      type: "quiz",
      question: "En `InsertarFinal`, ¿qué pasa si olvidas la línea `cola = nuevo;`?",
      options: [
        "Nada, la lista funciona igual",
        "La siguiente inserción sobrescribe el `Siguiente` del nodo viejo y se pierde el nodo recién insertado",
        "Se lanza una excepción en la primera inserción",
        "La lista se vuelve doble",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "La cola quedaría apuntando a un nodo que ya no es el último.",
        "",
        "La primera inserción entra por la rama `cabeza == null`, que sí asigna la cola.",
        "Una lista doble necesita una referencia `Anterior` en cada nodo.",
      ],
      explanation:
        "`cola` dejaría de ser el último nodo: el siguiente `cola.Siguiente = nuevo` reemplaza al nodo anterior en vez de agregarse después.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la rama de lista NO vacía: el hueco 0 enlaza el último nodo con el nuevo y el hueco 1 actualiza la cola.",
      template: `if (cabeza == null)
{
    cabeza = nuevo;
    cola = nuevo;
}
else
{
    {{0}} = nuevo;
    {{1}} = nuevo;
}`,
      blanks: [{ answer: "cola.Siguiente" }, { answer: "cola" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Fila de inscripciones

Implementa \`Nodo\` (\`int Valor\`, \`Nodo Siguiente\`) y \`ListaEnlazada\` con campos \`cabeza\` y \`cola\` y los métodos:

- \`InsertarFinal(int valor)\` en O(1) usando la cola.
- \`int Buscar(int valor)\`: posición (base 0) de la primera aparición o -1.
- \`string Texto()\`: \`v1 -> v2 -> ... -> null\`.

No uses \`List<T>\`, \`LinkedList<T>\` ni arreglos para guardar la lista.

**Entrada**
- Línea 1: \`n\` (n ≥ 1). Línea 2: \`n\` enteros (insértalos al final en orden).
- Línea 3: \`q\`. Línea 4: \`q\` valores a buscar.

**Salida:** primero \`Texto()\`; después una línea \`Buscar <x>: <posición>\` por consulta.`,
        starterCode: `using System;

class Nodo
{
    public int Valor;
    public Nodo Siguiente;
    public Nodo(int valor) { Valor = valor; }
}

class ListaEnlazada
{
    private Nodo cabeza;
    private Nodo cola;

    public void InsertarFinal(int valor)
    {
        // TODO
    }

    public int Buscar(int valor)
    {
        // TODO
        return -1;
    }

    public string Texto()
    {
        // TODO
        return "null";
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] datos = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ListaEnlazada lista = new ListaEnlazada();
        for (int i = 0; i < n; i++)
        {
            lista.InsertarFinal(int.Parse(datos[i]));
        }
        Console.WriteLine(lista.Texto());

        int q = int.Parse(Console.ReadLine());
        string[] consultas = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        for (int i = 0; i < q; i++)
        {
            int x = int.Parse(consultas[i]);
            Console.WriteLine("Buscar " + x + ": " + lista.Buscar(x));
        }
    }
}`,
        solutionCode: `using System;

class Nodo
{
    public int Valor;
    public Nodo Siguiente;
    public Nodo(int valor) { Valor = valor; }
}

class ListaEnlazada
{
    private Nodo cabeza;
    private Nodo cola;

    public void InsertarFinal(int valor)
    {
        Nodo nuevo = new Nodo(valor);
        if (cabeza == null)
        {
            cabeza = nuevo;
            cola = nuevo;
        }
        else
        {
            cola.Siguiente = nuevo;
            cola = nuevo;
        }
    }

    public int Buscar(int valor)
    {
        int posicion = 0;
        Nodo actual = cabeza;
        while (actual != null)
        {
            if (actual.Valor == valor)
            {
                return posicion;
            }
            posicion++;
            actual = actual.Siguiente;
        }
        return -1;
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
        string[] datos = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ListaEnlazada lista = new ListaEnlazada();
        for (int i = 0; i < n; i++)
        {
            lista.InsertarFinal(int.Parse(datos[i]));
        }
        Console.WriteLine(lista.Texto());

        int q = int.Parse(Console.ReadLine());
        string[] consultas = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        for (int i = 0; i < q; i++)
        {
            int x = int.Parse(consultas[i]);
            Console.WriteLine("Buscar " + x + ": " + lista.Buscar(x));
        }
    }
}`,
        hints: [
          "¿Qué dos referencias cambian cuando la lista está vacía?",
          "En `Buscar`, lleva un contador de posición que avance junto con `actual`.",
          "Regresa en cuanto lo encuentres para reportar la PRIMERA aparición.",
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
              fields: [
                { name: "cabeza", type: "Nodo" },
                { name: "cola", type: "Nodo" },
              ],
              methods: [
                { name: "InsertarFinal", paramCount: 1 },
                { name: "Buscar", returnType: "int", paramCount: 1 },
                { name: "Texto", returnType: "string", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "4\n5 8 2 8\n2\n8 3\n",
            expectedStdout: "5 -> 8 -> 2 -> 8 -> null\nBuscar 8: 1\nBuscar 3: -1\n",
          },
          {
            visible: false,
            stdin: "1\n4\n1\n4\n",
            expectedStdout: "4 -> null\nBuscar 4: 0\n",
          },
          {
            visible: false,
            stdin: "3\n-1 0 1\n3\n1 -1 2\n",
            expectedStdout: "-1 -> 0 -> 1 -> null\nBuscar 1: 2\nBuscar -1: 0\nBuscar 2: -1\n",
          },
        ],
      },
    },
  ],
});
