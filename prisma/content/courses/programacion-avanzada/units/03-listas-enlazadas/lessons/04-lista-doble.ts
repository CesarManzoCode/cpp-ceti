import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "lista-doble",
  title: "Lista doblemente enlazada",
  description:
    "Agrega una referencia `Anterior` a cada nodo para recorrer la lista en ambos sentidos e insertar en los dos extremos.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Dos flechas por nodo

\`\`\`
null ← [A] ⇄ [B] ⇄ [C] → null
       cabeza        cola
\`\`\`

Cada \`NodoDoble\` guarda \`Anterior\` y \`Siguiente\`. A cambio de un poco más de memoria ganas:

- Recorrido **inverso**: empieza en la \`cola\` y avanza con \`Anterior\`.
- Insertar o eliminar en ambos extremos en O(1).

Regla de oro: cada vez que enlazas, actualiza **las dos direcciones**.`,
    },
    {
      type: "code_example",
      code: `using System;

class NodoDoble
{
    public int Valor;
    public NodoDoble Anterior;
    public NodoDoble Siguiente;
    public NodoDoble(int valor) { Valor = valor; }
}

class Program
{
    static void Main()
    {
        NodoDoble cabeza = null;
        NodoDoble cola = null;
        int[] datos = { 1, 2, 3 };

        foreach (int x in datos)
        {
            NodoDoble nuevo = new NodoDoble(x);
            if (cabeza == null)
            {
                cabeza = nuevo;
                cola = nuevo;
            }
            else
            {
                cola.Siguiente = nuevo;
                nuevo.Anterior = cola;
                cola = nuevo;
            }
        }

        Console.Write("Adelante:");
        for (NodoDoble n = cabeza; n != null; n = n.Siguiente) Console.Write(" " + n.Valor);
        Console.WriteLine();
        Console.Write("Atrás:");
        for (NodoDoble n = cola; n != null; n = n.Anterior) Console.Write(" " + n.Valor);
        Console.WriteLine();
    }
}`,
      explanation:
        "Al insertar al final se enlazan las dos direcciones: el viejo último apunta al nuevo y el nuevo apunta de regreso al viejo. Así el recorrido desde la cola funciona.",
      runnable: true,
      expectedOutput: `Adelante: 1 2 3
Atrás: 3 2 1`,
    },
    {
      type: "quiz",
      question:
        "Insertas al INICIO de una lista doble no vacía. Además de `nuevo.Siguiente = cabeza;` y `cabeza = nuevo;`, ¿qué asignación falta?",
      options: [
        "`cola = nuevo;`",
        "`cabeza.Anterior = nuevo;` (antes de mover la cabeza)",
        "`nuevo.Anterior = cabeza;`",
        "Ninguna",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "La cola no cambia al insertar al inicio de una lista no vacía.",
        "",
        "El nuevo nodo es el primero: su `Anterior` debe quedar en null.",
        "Sin ella, el recorrido hacia atrás se detendría antes del nuevo nodo.",
      ],
      explanation:
        "La vieja cabeza debe apuntar hacia atrás al nuevo nodo; si no, la lista queda enlazada en un solo sentido.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa `InsertarFinal` en una lista no vacía: los tres huecos enlazan en ambos sentidos y mueven la cola.",
      template: `cola.Siguiente = {{0}};
nuevo.Anterior = {{1}};
{{2}} = nuevo;`,
      blanks: [{ answer: "nuevo" }, { answer: "cola" }, { answer: "cola" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Fila con clientes preferentes

En la ventanilla de la cooperativa, cada número **negativo** representa un cliente preferente que se forma **al inicio**; los números mayores o iguales a 0 se forman **al final**.

Implementa \`NodoDoble\` (\`int Valor\`, \`NodoDoble Anterior\`, \`NodoDoble Siguiente\`) y \`ListaDoble\` (campos \`cabeza\` y \`cola\`) con \`InsertarInicio\`, \`InsertarFinal\`, \`string Adelante()\` y \`string Atras()\`. Sin colecciones de .NET.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` enteros, procesados en orden.

**Salida**
\`\`\`
Adelante: <valores de cabeza a cola separados por espacio>
Atrás: <valores de cola a cabeza>
\`\`\`

**Ejemplo:** \`4\` y \`1 2 -3 4\` → \`Adelante: -3 1 2 4\` y \`Atrás: 4 2 1 -3\`.`,
        starterCode: `using System;

class NodoDoble
{
    public int Valor;
    public NodoDoble Anterior;
    public NodoDoble Siguiente;
    public NodoDoble(int valor) { Valor = valor; }
}

class ListaDoble
{
    private NodoDoble cabeza;
    private NodoDoble cola;

    public void InsertarInicio(int valor)
    {
        // TODO
    }

    public void InsertarFinal(int valor)
    {
        // TODO
    }

    public string Adelante()
    {
        // TODO
        return "";
    }

    public string Atras()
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
        ListaDoble fila = new ListaDoble();
        for (int i = 0; i < n; i++)
        {
            int x = int.Parse(datos[i]);
            if (x < 0) fila.InsertarInicio(x);
            else fila.InsertarFinal(x);
        }
        Console.WriteLine("Adelante:" + fila.Adelante());
        Console.WriteLine("Atrás:" + fila.Atras());
    }
}`,
        solutionCode: `using System;

class NodoDoble
{
    public int Valor;
    public NodoDoble Anterior;
    public NodoDoble Siguiente;
    public NodoDoble(int valor) { Valor = valor; }
}

class ListaDoble
{
    private NodoDoble cabeza;
    private NodoDoble cola;

    public void InsertarInicio(int valor)
    {
        NodoDoble nuevo = new NodoDoble(valor);
        if (cabeza == null)
        {
            cabeza = nuevo;
            cola = nuevo;
            return;
        }
        nuevo.Siguiente = cabeza;
        cabeza.Anterior = nuevo;
        cabeza = nuevo;
    }

    public void InsertarFinal(int valor)
    {
        NodoDoble nuevo = new NodoDoble(valor);
        if (cabeza == null)
        {
            cabeza = nuevo;
            cola = nuevo;
            return;
        }
        cola.Siguiente = nuevo;
        nuevo.Anterior = cola;
        cola = nuevo;
    }

    public string Adelante()
    {
        string texto = "";
        for (NodoDoble n = cabeza; n != null; n = n.Siguiente)
        {
            texto += " " + n.Valor;
        }
        return texto;
    }

    public string Atras()
    {
        string texto = "";
        for (NodoDoble n = cola; n != null; n = n.Anterior)
        {
            texto += " " + n.Valor;
        }
        return texto;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] datos = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ListaDoble fila = new ListaDoble();
        for (int i = 0; i < n; i++)
        {
            int x = int.Parse(datos[i]);
            if (x < 0) fila.InsertarInicio(x);
            else fila.InsertarFinal(x);
        }
        Console.WriteLine("Adelante:" + fila.Adelante());
        Console.WriteLine("Atrás:" + fila.Atras());
    }
}`,
        hints: [
          "¿Qué referencias cambian cuando insertas en una lista vacía?",
          "Al insertar al inicio: `nuevo.Siguiente = cabeza; cabeza.Anterior = nuevo; cabeza = nuevo;`.",
          "`Adelante()` y `Atras()` regresan cada valor precedido de un espacio; `Main` ya pone la etiqueta.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "NodoDoble",
              fields: [
                { name: "Valor", type: "int" },
                { name: "Anterior", type: "NodoDoble" },
                { name: "Siguiente", type: "NodoDoble" },
              ],
            },
            {
              name: "ListaDoble",
              fields: [
                { name: "cabeza", type: "NodoDoble" },
                { name: "cola", type: "NodoDoble" },
              ],
              methods: [
                { name: "InsertarInicio", paramCount: 1 },
                { name: "InsertarFinal", paramCount: 1 },
                { name: "Adelante", returnType: "string", paramCount: 0 },
                { name: "Atras", returnType: "string", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "4\n1 2 -3 4\n",
            expectedStdout: "Adelante: -3 1 2 4\nAtrás: 4 2 1 -3\n",
          },
          { visible: false, stdin: "1\n-9\n", expectedStdout: "Adelante: -9\nAtrás: -9\n" },
          {
            visible: false,
            stdin: "5\n-1 -2 3 -4 5\n",
            expectedStdout: "Adelante: -4 -2 -1 3 5\nAtrás: 5 3 -1 -2 -4\n",
          },
          { visible: false, stdin: "3\n0 7 0\n", expectedStdout: "Adelante: 0 7 0\nAtrás: 0 7 0\n" },
        ],
      },
    },
  ],
});
