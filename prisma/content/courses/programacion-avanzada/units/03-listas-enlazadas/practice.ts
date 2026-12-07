import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "pa1-lista-invertir",
    title: "Invertir una lista enlazada",
    description: "Invierte la lista en su lugar cambiando la dirección de cada referencia.",
    prompt: `## Invertir en su lugar

Implementa \`Nodo\` y \`ListaEnlazada\` (campo \`cabeza\`) con \`InsertarFinal(int)\`, \`string Texto()\` (formato \`v1 -> ... -> null\`) y \`void Invertir()\`.

\`Invertir()\` NO crea nodos nuevos ni usa colecciones: recorre la lista con tres referencias (\`anterior\`, \`actual\`, \`siguiente\`) y voltea cada \`Siguiente\`.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` enteros (al final, en orden).

**Salida**
\`\`\`
Original: <Texto() antes>
Invertida: <Texto() después>
\`\`\``,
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

    public void Invertir()
    {
        // TODO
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
        Console.WriteLine("Original: " + lista.Texto());
        lista.Invertir();
        Console.WriteLine("Invertida: " + lista.Texto());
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

    public void Invertir()
    {
        Nodo anterior = null;
        Nodo actual = cabeza;
        while (actual != null)
        {
            Nodo siguiente = actual.Siguiente;
            actual.Siguiente = anterior;
            anterior = actual;
            actual = siguiente;
        }
        cabeza = anterior;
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
        int n = int.Parse(Console.ReadLine());
        string[] datos = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ListaEnlazada lista = new ListaEnlazada();
        for (int i = 0; i < n; i++)
        {
            lista.InsertarFinal(int.Parse(datos[i]));
        }
        Console.WriteLine("Original: " + lista.Texto());
        lista.Invertir();
        Console.WriteLine("Invertida: " + lista.Texto());
    }
}`,
    hints: [
      "Si volteas `actual.Siguiente`, ¿cómo llegas después al resto de la lista?",
      "Guarda `siguiente = actual.Siguiente` ANTES de cambiarlo.",
      "Al terminar, `anterior` apunta al último nodo original: esa es la nueva cabeza.",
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
            { name: "Invertir", returnType: "void", paramCount: 0 },
            { name: "Texto", returnType: "string", paramCount: 0 },
          ],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "4\n1 2 3 4\n",
        expectedStdout: "Original: 1 -> 2 -> 3 -> 4 -> null\nInvertida: 4 -> 3 -> 2 -> 1 -> null\n",
      },
      {
        visible: false,
        stdin: "1\n5\n",
        expectedStdout: "Original: 5 -> null\nInvertida: 5 -> null\n",
      },
      {
        visible: false,
        stdin: "3\n9 8 7\n",
        expectedStdout: "Original: 9 -> 8 -> 7 -> null\nInvertida: 7 -> 8 -> 9 -> null\n",
      },
    ],
  },
  {
    slug: "pa1-lista-insertar-ordenado",
    title: "Lista que se mantiene ordenada",
    description: "Inserta cada valor en su lugar para que la lista quede siempre ascendente.",
    prompt: `## Lista de espera ordenada

Implementa \`Nodo\` y \`ListaEnlazada\` (campo \`cabeza\`) con \`void InsertarOrdenado(int valor)\` y \`string Texto()\`.

\`InsertarOrdenado\` coloca el valor de forma que la lista quede **ascendente**; si hay valores iguales, el nuevo va **después** de los existentes. No ordenes al final ni uses colecciones de .NET.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` enteros.

**Salida:** \`Texto()\` con el formato \`v1 -> ... -> null\`.

**Ejemplo:** \`5\` y \`4 1 3 1 2\` → \`1 -> 1 -> 2 -> 3 -> 4 -> null\`.`,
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

    public void InsertarOrdenado(int valor)
    {
        // TODO: caso cabeza y caso general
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
            lista.InsertarOrdenado(int.Parse(datos[i]));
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

    public void InsertarOrdenado(int valor)
    {
        Nodo nuevo = new Nodo(valor);
        if (cabeza == null || valor < cabeza.Valor)
        {
            nuevo.Siguiente = cabeza;
            cabeza = nuevo;
            return;
        }
        Nodo actual = cabeza;
        while (actual.Siguiente != null && actual.Siguiente.Valor <= valor)
        {
            actual = actual.Siguiente;
        }
        nuevo.Siguiente = actual.Siguiente;
        actual.Siguiente = nuevo;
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
        int n = int.Parse(Console.ReadLine());
        string[] datos = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ListaEnlazada lista = new ListaEnlazada();
        for (int i = 0; i < n; i++)
        {
            lista.InsertarOrdenado(int.Parse(datos[i]));
        }
        Console.WriteLine(lista.Texto());
    }
}`,
    hints: [
      "¿Cuándo el nuevo valor debe convertirse en la cabeza?",
      "Avanza mientras el SIGUIENTE nodo tenga un valor menor o igual al nuevo.",
      "Enlaza primero `nuevo.Siguiente = actual.Siguiente` y luego `actual.Siguiente = nuevo`.",
    ],
    difficulty: "medium",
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
            { name: "InsertarOrdenado", paramCount: 1 },
            { name: "Texto", returnType: "string", paramCount: 0 },
          ],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "5\n4 1 3 1 2\n",
        expectedStdout: "1 -> 1 -> 2 -> 3 -> 4 -> null\n",
      },
      { visible: false, stdin: "1\n0\n", expectedStdout: "0 -> null\n" },
      { visible: false, stdin: "4\n9 7 5 3\n", expectedStdout: "3 -> 5 -> 7 -> 9 -> null\n" },
      { visible: false, stdin: "4\n-2 10 -5 3\n", expectedStdout: "-5 -> -2 -> 3 -> 10 -> null\n" },
    ],
  },
  {
    slug: "pa1-lista-playlist",
    title: "Lista de reproducción doble",
    description: "Navega hacia adelante y hacia atrás por una lista doblemente enlazada de canciones.",
    prompt: `## Reproductor del camión

Implementa \`NodoCancion\` (\`string Titulo\`, \`NodoCancion Anterior\`, \`NodoCancion Siguiente\`) y \`Playlist\` con los campos \`cabeza\`, \`cola\` y \`actual\` y los métodos:

- \`Agregar(string titulo)\`: al final. La primera canción agregada queda como \`actual\`.
- \`Avanzar()\`: pasa a la siguiente si existe; si no, se queda.
- \`Retroceder()\`: pasa a la anterior si existe; si no, se queda.
- \`string Actual()\`: título de la canción actual.

Sin colecciones de .NET ni arreglos para la lista.

**Entrada**
- Línea 1: \`n\` (n ≥ 1); siguientes \`n\` líneas: un título por línea.
- Línea siguiente: \`m\`; después \`m\` líneas con \`SIG\` o \`ANT\`.

**Salida:** tras cada comando, el título actual en su propia línea.`,
    starterCode: `using System;

class NodoCancion
{
    public string Titulo;
    public NodoCancion Anterior;
    public NodoCancion Siguiente;
    public NodoCancion(string titulo) { Titulo = titulo; }
}

class Playlist
{
    private NodoCancion cabeza;
    private NodoCancion cola;
    private NodoCancion actual;

    public void Agregar(string titulo)
    {
        // TODO
    }

    public void Avanzar()
    {
        // TODO
    }

    public void Retroceder()
    {
        // TODO
    }

    public string Actual()
    {
        return actual.Titulo;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        Playlist lista = new Playlist();
        for (int i = 0; i < n; i++)
        {
            lista.Agregar(Console.ReadLine().Trim());
        }
        int m = int.Parse(Console.ReadLine());
        for (int i = 0; i < m; i++)
        {
            string comando = Console.ReadLine().Trim();
            // TODO: SIG avanza, ANT retrocede
            Console.WriteLine(lista.Actual());
        }
    }
}`,
    solutionCode: `using System;

class NodoCancion
{
    public string Titulo;
    public NodoCancion Anterior;
    public NodoCancion Siguiente;
    public NodoCancion(string titulo) { Titulo = titulo; }
}

class Playlist
{
    private NodoCancion cabeza;
    private NodoCancion cola;
    private NodoCancion actual;

    public void Agregar(string titulo)
    {
        NodoCancion nuevo = new NodoCancion(titulo);
        if (cabeza == null)
        {
            cabeza = nuevo;
            cola = nuevo;
            actual = nuevo;
            return;
        }
        cola.Siguiente = nuevo;
        nuevo.Anterior = cola;
        cola = nuevo;
    }

    public void Avanzar()
    {
        if (actual.Siguiente != null)
        {
            actual = actual.Siguiente;
        }
    }

    public void Retroceder()
    {
        if (actual.Anterior != null)
        {
            actual = actual.Anterior;
        }
    }

    public string Actual()
    {
        return actual.Titulo;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        Playlist lista = new Playlist();
        for (int i = 0; i < n; i++)
        {
            lista.Agregar(Console.ReadLine().Trim());
        }
        int m = int.Parse(Console.ReadLine());
        for (int i = 0; i < m; i++)
        {
            string comando = Console.ReadLine().Trim();
            if (comando == "SIG")
            {
                lista.Avanzar();
            }
            else
            {
                lista.Retroceder();
            }
            Console.WriteLine(lista.Actual());
        }
    }
}`,
    hints: [
      "¿Qué referencia del nodo actual te dice si hay una canción siguiente?",
      "Avanzar sólo si `actual.Siguiente != null`; retroceder sólo si `actual.Anterior != null`.",
      "Al agregar la primera canción, asigna también `actual`.",
    ],
    difficulty: "medium",
    xpReward: 28,
    structure: {
      classes: [
        {
          name: "NodoCancion",
          fields: [
            { name: "Titulo", type: "string" },
            { name: "Anterior", type: "NodoCancion" },
            { name: "Siguiente", type: "NodoCancion" },
          ],
        },
        {
          name: "Playlist",
          fields: [
            { name: "cabeza", type: "NodoCancion" },
            { name: "cola", type: "NodoCancion" },
            { name: "actual", type: "NodoCancion" },
          ],
          methods: [
            { name: "Agregar", paramCount: 1 },
            { name: "Avanzar", paramCount: 0 },
            { name: "Retroceder", paramCount: 0 },
            { name: "Actual", returnType: "string", paramCount: 0 },
          ],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "3\nUno\nDos\nTres\n4\nSIG\nSIG\nSIG\nANT\n",
        expectedStdout: "Dos\nTres\nTres\nDos\n",
      },
      { visible: false, stdin: "1\nSolo\n2\nANT\nSIG\n", expectedStdout: "Solo\nSolo\n" },
      {
        visible: false,
        stdin: "4\nA\nB\nC\nD\n5\nANT\nSIG\nSIG\nANT\nSIG\n",
        expectedStdout: "A\nB\nC\nB\nC\n",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
