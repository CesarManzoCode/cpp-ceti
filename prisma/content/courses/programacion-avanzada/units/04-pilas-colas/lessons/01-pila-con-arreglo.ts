import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "pila-con-arreglo",
  title: "Una pila hecha con un arreglo",
  description:
    "Implementa Push, Pop y Peek sobre un arreglo y un índice `tope`: el último que entra es el primero que sale.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# LIFO: último en entrar, primero en salir

Una **pila** sólo deja tocar el elemento de arriba, como una pila de charolas en la cafetería.

Con un arreglo \`datos\` y un entero \`tope\` (cuántos elementos hay):

| Operación | Código | Costo |
| --- | --- | --- |
| Push(x) | \`datos[tope] = x; tope++;\` | O(1) |
| Pop() | \`tope--; return datos[tope];\` | O(1) |
| Peek() | \`return datos[tope - 1];\` | O(1) |
| EstaVacia() | \`return tope == 0;\` | O(1) |

Antes de \`Pop\` o \`Peek\` revisa que la pila no esté vacía.`,
    },
    {
      type: "code_example",
      code: `using System;

class PilaArreglo
{
    private int[] datos = new int[100];
    private int tope = 0;

    public void Push(int x) { datos[tope] = x; tope++; }
    public int Pop() { tope--; return datos[tope]; }
    public int Peek() { return datos[tope - 1]; }
    public bool EstaVacia() { return tope == 0; }
    public int Cantidad() { return tope; }
}

class Program
{
    static void Main()
    {
        PilaArreglo pila = new PilaArreglo();
        pila.Push(1);
        pila.Push(2);
        pila.Push(3);
        Console.WriteLine("Sale: " + pila.Pop());
        Console.WriteLine("Tope: " + pila.Peek());
        Console.WriteLine("Elementos: " + pila.Cantidad());
    }
}`,
      explanation:
        "`Pop` no borra el valor del arreglo: sólo baja `tope`, y la próxima `Push` lo sobrescribe. Para la pila, lo que está arriba de `tope` ya no existe.",
      runnable: true,
      expectedOutput: `Sale: 3
Tope: 2
Elementos: 2`,
    },
    {
      type: "quiz",
      question: "Haces Push(4), Push(7), Pop(), Push(9), Peek(). ¿Qué regresa Peek()?",
      options: ["4", "7", "9", "La pila está vacía"],
      correctIndex: 2,
      feedbackPerOption: [
        "El 4 está en el fondo: no es el tope.",
        "El 7 ya salió con el Pop().",
        "",
        "Quedan dos elementos: 4 y 9.",
      ],
      explanation: "Tras el Pop queda [4]; luego entra el 9 y queda arriba: [4, 9].",
    },
    {
      type: "matching",
      prompt: "Relaciona cada situación con la estructura que mejor la modela.",
      pairs: [
        { left: "Botón \"deshacer\" de un editor", right: "Pila (LIFO)" },
        { left: "Fila de la cafetería", right: "Cola (FIFO)" },
        { left: "Llamadas a funciones en ejecución", right: "Pila de llamadas" },
        { left: "Impresiones enviadas a la impresora del taller", right: "Cola de impresión" },
      ],
    },
    {
      type: "fill_blank",
      prompt:
        "Completa `Pop`: el hueco 0 baja el tope y el hueco 1 es la posición del valor que sale.",
      template: `public int Pop()
{
    {{0}};
    return datos[{{1}}];
}`,
      blanks: [{ answer: "tope--", pattern: "tope--|--tope|tope\\s*-=\\s*1" }, { answer: "tope" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Charolas de la cafetería

Implementa \`class PilaArreglo\` con los campos \`int[] datos\` (capacidad 100) e \`int tope\`, y los métodos \`Push(int)\`, \`int Pop()\`, \`int Peek()\`, \`bool EstaVacia()\` y \`int Cantidad()\`. **No uses** \`Stack<T>\` ni \`List<T>\`.

**Entrada:** línea 1 \`q\` (q ≤ 100); después \`q\` comandos, uno por línea:
- \`PUSH x\`: apila x (no imprime nada).
- \`POP\`: imprime el valor que sale, o \`VACIA\` si no hay elementos.
- \`PEEK\`: imprime el tope sin sacarlo, o \`VACIA\`.

Al terminar imprime \`Elementos: <cantidad>\`.`,
        starterCode: `using System;

class PilaArreglo
{
    private int[] datos = new int[100];
    private int tope = 0;

    public void Push(int x)
    {
        // TODO
    }

    public int Pop()
    {
        // TODO
        return 0;
    }

    public int Peek()
    {
        // TODO
        return 0;
    }

    public bool EstaVacia()
    {
        // TODO
        return true;
    }

    public int Cantidad()
    {
        return tope;
    }
}

class Program
{
    static void Main()
    {
        int q = int.Parse(Console.ReadLine());
        PilaArreglo pila = new PilaArreglo();
        for (int i = 0; i < q; i++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO: atiende PUSH, POP y PEEK
        }
        Console.WriteLine("Elementos: " + pila.Cantidad());
    }
}`,
        solutionCode: `using System;

class PilaArreglo
{
    private int[] datos = new int[100];
    private int tope = 0;

    public void Push(int x)
    {
        datos[tope] = x;
        tope++;
    }

    public int Pop()
    {
        tope--;
        return datos[tope];
    }

    public int Peek()
    {
        return datos[tope - 1];
    }

    public bool EstaVacia()
    {
        return tope == 0;
    }

    public int Cantidad()
    {
        return tope;
    }
}

class Program
{
    static void Main()
    {
        int q = int.Parse(Console.ReadLine());
        PilaArreglo pila = new PilaArreglo();
        for (int i = 0; i < q; i++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            if (partes[0] == "PUSH")
            {
                pila.Push(int.Parse(partes[1]));
            }
            else if (pila.EstaVacia())
            {
                Console.WriteLine("VACIA");
            }
            else if (partes[0] == "POP")
            {
                Console.WriteLine(pila.Pop());
            }
            else
            {
                Console.WriteLine(pila.Peek());
            }
        }
        Console.WriteLine("Elementos: " + pila.Cantidad());
    }
}`,
        hints: [
          "¿Qué valor de `tope` indica que la pila está vacía?",
          "Revisa `EstaVacia()` antes de llamar a `Pop` o `Peek`.",
          "`Peek` lee `datos[tope - 1]` sin modificar `tope`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        structure: {
          classes: [
            {
              name: "PilaArreglo",
              fields: [
                { name: "datos", type: "int[]" },
                { name: "tope", type: "int" },
              ],
              methods: [
                { name: "Push", paramCount: 1 },
                { name: "Pop", returnType: "int", paramCount: 0 },
                { name: "Peek", returnType: "int", paramCount: 0 },
                { name: "EstaVacia", returnType: "bool", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "6\nPUSH 5\nPUSH 8\nPEEK\nPOP\nPOP\nPOP\n",
            expectedStdout: "8\n8\n5\nVACIA\nElementos: 0\n",
          },
          {
            visible: false,
            stdin: "3\nPOP\nPUSH 1\nPEEK\n",
            expectedStdout: "VACIA\n1\nElementos: 1\n",
          },
          {
            visible: false,
            stdin: "5\nPUSH 3\nPUSH 4\nPUSH 5\nPOP\nPEEK\n",
            expectedStdout: "5\n4\nElementos: 2\n",
          },
        ],
      },
    },
  ],
});
