import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "cola-circular",
  title: "Cola circular con arreglo",
  description:
    "Implementa una cola FIFO sobre un arreglo fijo que reutiliza las casillas liberadas dando la vuelta con `%`.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# FIFO sin recorrer elementos

Una **cola** atiende en orden de llegada: se encola al final y se desencola al frente.

Si al desencolar movieras todos los elementos una casilla a la izquierda, cada operación costaría O(n). La **cola circular** evita eso guardando:

- \`frente\`: índice del primer elemento.
- \`cantidad\`: cuántos hay.

\`\`\`
Encolar:     datos[(frente + cantidad) % capacidad] = x;  cantidad++;
Desencolar:  x = datos[frente];  frente = (frente + 1) % capacidad;  cantidad--;
\`\`\`

El \`%\` hace que, al pasar de la última casilla, se regrese a la 0.`,
    },
    {
      type: "code_example",
      code: `using System;

class ColaCircular
{
    private int[] datos;
    private int frente = 0;
    private int cantidad = 0;

    public ColaCircular(int capacidad) { datos = new int[capacidad]; }

    public void Encolar(int x)
    {
        datos[(frente + cantidad) % datos.Length] = x;
        cantidad++;
    }

    public int Desencolar()
    {
        int x = datos[frente];
        frente = (frente + 1) % datos.Length;
        cantidad--;
        return x;
    }

    public string Texto()
    {
        string s = "";
        for (int i = 0; i < cantidad; i++)
        {
            s += " " + datos[(frente + i) % datos.Length];
        }
        return s;
    }

    public string Interno() { return string.Join(" ", datos); }
}

class Program
{
    static void Main()
    {
        ColaCircular cola = new ColaCircular(3);
        cola.Encolar(1);
        cola.Encolar(2);
        cola.Encolar(3);
        Console.WriteLine("Sale: " + cola.Desencolar());
        cola.Encolar(4);
        Console.WriteLine("Cola:" + cola.Texto());
        Console.WriteLine("Arreglo interno: " + cola.Interno());
    }
}`,
      explanation:
        "Tras sacar el 1, `frente` vale 1. El 4 se guarda en `(1 + 2) % 3 = 0`: reutiliza la casilla que quedó libre. En orden de cola se lee 2 3 4, aunque en el arreglo esté como 4 2 3.",
      runnable: true,
      expectedOutput: `Sale: 1
Cola: 2 3 4
Arreglo interno: 4 2 3`,
    },
    {
      type: "quiz",
      question:
        "Capacidad 5, `frente = 3`, `cantidad = 4`. ¿En qué índice se guarda el siguiente elemento encolado?",
      options: ["7", "2", "4", "0"],
      correctIndex: 1,
      feedbackPerOption: [
        "El arreglo sólo tiene índices 0 a 4: falta aplicar `% 5`.",
        "",
        "El 4 ya está ocupado: los elementos están en 3, 4, 0 y 1.",
        "El 0 también está ocupado.",
      ],
      explanation: "(3 + 4) % 5 = 2.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa `Desencolar`: el hueco 0 es el nuevo valor de `frente` (con vuelta) y el hueco 1 actualiza la cantidad.",
      template: `int x = datos[frente];
frente = {{0}};
{{1}};
return x;`,
      blanks: [
        { answer: "(frente + 1) % datos.Length" },
        { answer: "cantidad--", pattern: "cantidad--|--cantidad|cantidad\\s*-=\\s*1" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Buzón de impresión del taller

Implementa \`class ColaCircular\` con los campos \`int[] datos\`, \`int frente\` e \`int cantidad\`, un constructor que recibe la capacidad y los métodos \`bool Encolar(int x)\` (regresa \`false\` si está llena), \`int Desencolar()\`, \`bool EstaVacia()\` y \`string Texto()\`. **No uses** \`Queue<T>\` ni \`List<T>\`, y no recorras elementos al desencolar.

**Entrada:** línea 1 la capacidad \`k\` (k ≥ 1); línea 2 \`q\`; después \`q\` comandos:
- \`ENCOLAR x\`: si la cola está llena imprime \`LLENA\` (si no, no imprime nada).
- \`DESENCOLAR\`: imprime el valor que sale, o \`VACIA\`.

Al final imprime \`Cola:\` seguido de cada elemento en orden FIFO, cada uno precedido por un espacio.`,
        starterCode: `using System;

class ColaCircular
{
    private int[] datos;
    private int frente = 0;
    private int cantidad = 0;

    public ColaCircular(int capacidad)
    {
        datos = new int[capacidad];
    }

    public bool Encolar(int x)
    {
        // TODO
        return false;
    }

    public int Desencolar()
    {
        // TODO
        return 0;
    }

    public bool EstaVacia()
    {
        return cantidad == 0;
    }

    public string Texto()
    {
        // TODO: cada elemento precedido por un espacio
        return "";
    }
}

class Program
{
    static void Main()
    {
        int k = int.Parse(Console.ReadLine());
        int q = int.Parse(Console.ReadLine());
        ColaCircular cola = new ColaCircular(k);
        for (int i = 0; i < q; i++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO: atiende ENCOLAR y DESENCOLAR
        }
        Console.WriteLine("Cola:" + cola.Texto());
    }
}`,
        solutionCode: `using System;

class ColaCircular
{
    private int[] datos;
    private int frente = 0;
    private int cantidad = 0;

    public ColaCircular(int capacidad)
    {
        datos = new int[capacidad];
    }

    public bool Encolar(int x)
    {
        if (cantidad == datos.Length)
        {
            return false;
        }
        datos[(frente + cantidad) % datos.Length] = x;
        cantidad++;
        return true;
    }

    public int Desencolar()
    {
        int x = datos[frente];
        frente = (frente + 1) % datos.Length;
        cantidad--;
        return x;
    }

    public bool EstaVacia()
    {
        return cantidad == 0;
    }

    public string Texto()
    {
        string s = "";
        for (int i = 0; i < cantidad; i++)
        {
            s += " " + datos[(frente + i) % datos.Length];
        }
        return s;
    }
}

class Program
{
    static void Main()
    {
        int k = int.Parse(Console.ReadLine());
        int q = int.Parse(Console.ReadLine());
        ColaCircular cola = new ColaCircular(k);
        for (int i = 0; i < q; i++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            if (partes[0] == "ENCOLAR")
            {
                if (!cola.Encolar(int.Parse(partes[1])))
                {
                    Console.WriteLine("LLENA");
                }
            }
            else if (cola.EstaVacia())
            {
                Console.WriteLine("VACIA");
            }
            else
            {
                Console.WriteLine(cola.Desencolar());
            }
        }
        Console.WriteLine("Cola:" + cola.Texto());
    }
}`,
        hints: [
          "¿Cómo sabes que la cola está llena usando sólo `cantidad`?",
          "La casilla libre al final es `(frente + cantidad) % datos.Length`.",
          "Para imprimir, recorre i de 0 a cantidad − 1 y lee `datos[(frente + i) % datos.Length]`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "ColaCircular",
              fields: [
                { name: "datos", type: "int[]" },
                { name: "frente", type: "int" },
                { name: "cantidad", type: "int" },
              ],
              constructors: [{ paramCount: 1 }],
              methods: [
                { name: "Encolar", returnType: "bool", paramCount: 1 },
                { name: "Desencolar", returnType: "int", paramCount: 0 },
                { name: "EstaVacia", returnType: "bool", paramCount: 0 },
                { name: "Texto", returnType: "string", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "3\n6\nENCOLAR 1\nENCOLAR 2\nENCOLAR 3\nENCOLAR 4\nDESENCOLAR\nENCOLAR 5\n",
            expectedStdout: "LLENA\n1\nCola: 2 3 5\n",
          },
          {
            visible: false,
            stdin: "2\n3\nDESENCOLAR\nENCOLAR 9\nDESENCOLAR\n",
            expectedStdout: "VACIA\n9\nCola:\n",
            description: "Termina vacía",
          },
          {
            visible: false,
            stdin: "2\n7\nENCOLAR 1\nENCOLAR 2\nDESENCOLAR\nENCOLAR 3\nDESENCOLAR\nENCOLAR 4\nENCOLAR 5\n",
            expectedStdout: "1\n2\nLLENA\nCola: 3 4\n",
            description: "Da la vuelta al arreglo",
          },
        ],
      },
    },
  ],
});
