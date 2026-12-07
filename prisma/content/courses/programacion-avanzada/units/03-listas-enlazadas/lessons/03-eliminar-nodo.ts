import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "eliminar-nodo",
  title: "Eliminar un nodo",
  description:
    "Quita un valor de la lista \"saltándolo\": ajusta la referencia del nodo anterior y cuida el caso de la cabeza.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Eliminar es saltarse un nodo

Para quitar el nodo \`B\` de \`A → B → C\`, haz que \`A\` apunte a \`C\`:

\`\`\`
A.Siguiente = A.Siguiente.Siguiente;
\`\`\`

El nodo \`B\` queda sin referencias y el recolector de basura de .NET lo libera.

Dos casos especiales:
1. **Lista vacía** → no hay nada que eliminar.
2. **El valor está en la cabeza** → no hay nodo anterior: mueve la cabeza (\`cabeza = cabeza.Siguiente\`).

En los demás casos detente en el nodo **anterior** al que buscas: por eso se compara \`actual.Siguiente.Valor\`.`,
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

class Program
{
    static void Main()
    {
        Nodo cabeza = new Nodo(1);
        cabeza.Siguiente = new Nodo(2);
        cabeza.Siguiente.Siguiente = new Nodo(3);

        // Eliminar el 2: el 1 ahora apunta al 3
        cabeza.Siguiente = cabeza.Siguiente.Siguiente;

        for (Nodo actual = cabeza; actual != null; actual = actual.Siguiente)
        {
            Console.Write(actual.Valor + " -> ");
        }
        Console.WriteLine("null");
    }
}`,
      explanation:
        "Una sola asignación quita el nodo del medio. Nadie se recorre de lugar como en un arreglo: eliminar ya ubicado el anterior es O(1).",
      runnable: true,
      expectedOutput: `1 -> 3 -> null`,
    },
    {
      type: "quiz",
      question: "¿Por qué el ciclo de `Eliminar` compara `actual.Siguiente.Valor` y no `actual.Valor`?",
      options: [
        "Porque es más rápido",
        "Porque para desenlazar un nodo necesitas quedarte en el nodo ANTERIOR",
        "Porque `actual.Valor` siempre es null",
        "Por convención de C#",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "La cantidad de pasos es la misma.",
        "",
        "`Valor` es un `int`: nunca es null.",
        "No es estilo: sin el anterior no puedes cambiar su `Siguiente`.",
      ],
      explanation:
        "La lista simple no tiene referencia hacia atrás; si te paras en el nodo a borrar ya no puedes modificar al anterior.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada situación de `Eliminar(x)` con lo que debe hacer.",
      pairs: [
        { left: "La lista está vacía", right: "Regresar false" },
        { left: "x está en la cabeza", right: "cabeza = cabeza.Siguiente" },
        { left: "x está en medio", right: "anterior.Siguiente = anterior.Siguiente.Siguiente" },
        { left: "x no aparece", right: "Recorrer hasta el final y regresar false" },
      ],
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: el hueco 0 mueve la cabeza cuando el valor está al inicio y el hueco 1 desenlaza el nodo que sigue a `actual`.",
      template: `if (cabeza.Valor == valor)
{
    cabeza = {{0}};
    return true;
}
// ... avanzar hasta el anterior ...
actual.Siguiente = {{1}};
return true;`,
      blanks: [{ answer: "cabeza.Siguiente" }, { answer: "actual.Siguiente.Siguiente" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Bajas de un grupo

Implementa \`Nodo\` (\`int Valor\`, \`Nodo Siguiente\`) y \`ListaEnlazada\` (campo \`cabeza\`) con:

- \`InsertarFinal(int valor)\`.
- \`bool Eliminar(int valor)\`: quita la **primera** aparición; regresa \`true\` si eliminó algo.
- \`string Texto()\`: \`v1 -> ... -> null\` (lista vacía → \`null\`).

No uses colecciones de .NET ni arreglos para guardar la lista.

**Entrada**
- Línea 1: \`n\`. Línea 2: \`n\` enteros (al final, en orden).
- Línea 3: \`m\`. Línea 4: \`m\` valores a eliminar, en orden.

**Salida:** por cada valor, \`Eliminado <x>\` o \`No existe <x>\`; al final \`Texto()\`.`,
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

    public void InsertarFinal(int valor)
    {
        // TODO
    }

    public bool Eliminar(int valor)
    {
        // TODO: lista vacía, cabeza y caso general
        return false;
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

        int m = int.Parse(Console.ReadLine());
        string[] bajas = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        for (int i = 0; i < m; i++)
        {
            int x = int.Parse(bajas[i]);
            Console.WriteLine((lista.Eliminar(x) ? "Eliminado " : "No existe ") + x);
        }
        Console.WriteLine(lista.Texto());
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

    public void InsertarFinal(int valor)
    {
        Nodo nuevo = new Nodo(valor);
        if (cabeza == null)
        {
            cabeza = nuevo;
            return;
        }
        Nodo actual = cabeza;
        while (actual.Siguiente != null)
        {
            actual = actual.Siguiente;
        }
        actual.Siguiente = nuevo;
    }

    public bool Eliminar(int valor)
    {
        if (cabeza == null)
        {
            return false;
        }
        if (cabeza.Valor == valor)
        {
            cabeza = cabeza.Siguiente;
            return true;
        }
        Nodo actual = cabeza;
        while (actual.Siguiente != null && actual.Siguiente.Valor != valor)
        {
            actual = actual.Siguiente;
        }
        if (actual.Siguiente == null)
        {
            return false;
        }
        actual.Siguiente = actual.Siguiente.Siguiente;
        return true;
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

        int m = int.Parse(Console.ReadLine());
        string[] bajas = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        for (int i = 0; i < m; i++)
        {
            int x = int.Parse(bajas[i]);
            Console.WriteLine((lista.Eliminar(x) ? "Eliminado " : "No existe ") + x);
        }
        Console.WriteLine(lista.Texto());
    }
}`,
        hints: [
          "¿Qué nodo es el que hay que modificar para quitar al que contiene x?",
          "Avanza mientras `actual.Siguiente != null && actual.Siguiente.Valor != valor`.",
          "Si al salir del ciclo `actual.Siguiente` es null, el valor no estaba.",
        ],
        difficulty: "medium",
        xpReward: 30,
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
                { name: "InsertarFinal", paramCount: 1 },
                { name: "Eliminar", returnType: "bool", paramCount: 1 },
                { name: "Texto", returnType: "string", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "5\n1 2 3 2 4\n3\n2 1 9\n",
            expectedStdout: "Eliminado 2\nEliminado 1\nNo existe 9\n3 -> 2 -> 4 -> null\n",
          },
          {
            visible: false,
            stdin: "2\n5 6\n2\n5 6\n",
            expectedStdout: "Eliminado 5\nEliminado 6\nnull\n",
            description: "Queda vacía",
          },
          {
            visible: false,
            stdin: "3\n7 7 7\n2\n7 8\n",
            expectedStdout: "Eliminado 7\nNo existe 8\n7 -> 7 -> null\n",
            description: "Sólo la primera aparición",
          },
          {
            visible: false,
            stdin: "4\n1 2 3 4\n1\n4\n",
            expectedStdout: "Eliminado 4\n1 -> 2 -> 3 -> null\n",
            description: "Elimina el último",
          },
        ],
      },
    },
  ],
});
