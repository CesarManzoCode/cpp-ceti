import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "notacion-postfija",
  title: "Evaluar notación postfija",
  description:
    "Calcula expresiones como `3 4 + 2 *` con una pila: los números se apilan y cada operador usa los dos de arriba.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Sin paréntesis ni jerarquía

En **postfija** el operador va DESPUÉS de sus operandos:

| Infija | Postfija |
| --- | --- |
| \`(3 + 4) * 2\` | \`3 4 + 2 *\` |
| \`5 + 1 * 2\` | \`5 1 2 * +\` |

Para evaluarla, lee los tokens de izquierda a derecha:

1. Número → Push.
2. Operador → \`b = Pop()\`, \`a = Pop()\`, Push(\`a op b\`).

Al final el resultado es el único valor en la pila. ¡Ojo con el orden! El primero que sale es el operando **derecho**.`,
    },
    {
      type: "code_example",
      code: `using System;

class NodoEntero
{
    public long Valor;
    public NodoEntero Siguiente;
    public NodoEntero(long valor) { Valor = valor; }
}

class PilaEnteros
{
    private NodoEntero tope;

    public void Push(long x)
    {
        NodoEntero nuevo = new NodoEntero(x);
        nuevo.Siguiente = tope;
        tope = nuevo;
    }

    public long Pop()
    {
        long x = tope.Valor;
        tope = tope.Siguiente;
        return x;
    }
}

class Program
{
    static void Main()
    {
        string[] tokens = "2 3 + 4 *".Split(' ');
        PilaEnteros pila = new PilaEnteros();
        foreach (string t in tokens)
        {
            if (t == "+" || t == "*")
            {
                long b = pila.Pop();
                long a = pila.Pop();
                pila.Push(t == "+" ? a + b : a * b);
            }
            else
            {
                pila.Push(long.Parse(t));
            }
        }
        Console.WriteLine("Resultado: " + pila.Pop());
    }
}`,
      explanation:
        "Pila: [2] → [2, 3] → `+` saca 3 y 2 y mete 5 → [5] → [5, 4] → `*` saca 4 y 5 y mete 20. Cada token se procesa una vez: O(n).",
      runnable: true,
      expectedOutput: `Resultado: 20`,
    },
    {
      type: "quiz",
      question: "¿Cuánto vale la expresión postfija `8 2 -`?",
      options: ["6", "-6", "10", "4"],
      correctIndex: 0,
      feedbackPerOption: [
        "",
        "El primer Pop es el operando DERECHO (2); el segundo es el izquierdo (8).",
        "El operador es una resta, no una suma.",
        "Eso sería una división.",
      ],
      explanation: "b = Pop() = 2, a = Pop() = 8, resultado a − b = 6.",
    },
    {
      type: "code_completion",
      prompt: "Ordena las líneas que procesan un operador en la evaluación postfija.",
      lines: [
        "long b = pila.Pop();",
        "long a = pila.Pop();",
        "long r = Operar(a, b, token);",
        "pila.Push(r);",
      ],
      explanation:
        "Primero sale el operando derecho, luego el izquierdo; se opera y el resultado regresa a la pila.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa `Operar`: cada hueco es la expresión que regresa ese operador, usando `a` (izquierdo) y `b` (derecho).",
      template: `static long Operar(long a, long b, string op)
{
    if (op == "+") return a + b;
    if (op == "-") return {{0}};
    if (op == "*") return a * b;
    return {{1}};
}`,
      blanks: [{ answer: "a - b" }, { answer: "a / b" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Calculadora postfija

Implementa \`NodoEntero\` y \`PilaEnteros\` (campo \`NodoEntero tope\`, métodos \`Push(long)\` y \`long Pop()\`) sin usar \`Stack<T>\`, y evalúa expresiones postfijas.

- Tokens separados por un espacio.
- Operadores: \`+ - * /\` (\`/\` es división entera de C#).
- Los números pueden ser negativos (\`-3\`): un token es operador sólo si mide 1 carácter y es uno de los cuatro símbolos.
- Todas las expresiones son válidas y no dividen entre 0.

**Entrada:** línea 1 \`t\`; luego \`t\` expresiones, una por línea.

**Salida:** el resultado de cada expresión en su propia línea.`,
        starterCode: `using System;

class NodoEntero
{
    public long Valor;
    public NodoEntero Siguiente;
    public NodoEntero(long valor) { Valor = valor; }
}

class PilaEnteros
{
    private NodoEntero tope;

    public void Push(long x)
    {
        // TODO
    }

    public long Pop()
    {
        // TODO
        return 0;
    }
}

class Program
{
    static long Evaluar(string expresion)
    {
        string[] tokens = expresion.Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        PilaEnteros pila = new PilaEnteros();
        // TODO
        return pila.Pop();
    }

    static void Main()
    {
        int t = int.Parse(Console.ReadLine());
        for (int i = 0; i < t; i++)
        {
            Console.WriteLine(Evaluar(Console.ReadLine()));
        }
    }
}`,
        solutionCode: `using System;

class NodoEntero
{
    public long Valor;
    public NodoEntero Siguiente;
    public NodoEntero(long valor) { Valor = valor; }
}

class PilaEnteros
{
    private NodoEntero tope;

    public void Push(long x)
    {
        NodoEntero nuevo = new NodoEntero(x);
        nuevo.Siguiente = tope;
        tope = nuevo;
    }

    public long Pop()
    {
        long x = tope.Valor;
        tope = tope.Siguiente;
        return x;
    }
}

class Program
{
    static bool EsOperador(string t)
    {
        return t.Length == 1 && "+-*/".IndexOf(t[0]) >= 0;
    }

    static long Operar(long a, long b, string op)
    {
        if (op == "+") return a + b;
        if (op == "-") return a - b;
        if (op == "*") return a * b;
        return a / b;
    }

    static long Evaluar(string expresion)
    {
        string[] tokens = expresion.Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        PilaEnteros pila = new PilaEnteros();
        foreach (string token in tokens)
        {
            if (EsOperador(token))
            {
                long b = pila.Pop();
                long a = pila.Pop();
                pila.Push(Operar(a, b, token));
            }
            else
            {
                pila.Push(long.Parse(token));
            }
        }
        return pila.Pop();
    }

    static void Main()
    {
        int t = int.Parse(Console.ReadLine());
        for (int i = 0; i < t; i++)
        {
            Console.WriteLine(Evaluar(Console.ReadLine()));
        }
    }
}`,
        hints: [
          "¿Cómo distingues el operador `-` del número `-3`?",
          "Un operador mide exactamente 1 carácter; `-3` mide 2.",
          "Recuerda: el primer `Pop()` es el operando derecho.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "NodoEntero",
              fields: [
                { name: "Valor", type: "long" },
                { name: "Siguiente", type: "NodoEntero" },
              ],
            },
            {
              name: "PilaEnteros",
              fields: [{ name: "tope", type: "NodoEntero" }],
              methods: [
                { name: "Push", paramCount: 1 },
                { name: "Pop", returnType: "long", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "2\n3 4 + 2 *\n5 1 2 + 4 * + 3 -\n",
            expectedStdout: "14\n14\n",
          },
          { visible: false, stdin: "1\n7 2 /\n", expectedStdout: "3\n" },
          { visible: false, stdin: "2\n2 3 4 * -\n10 -3 *\n", expectedStdout: "-10\n-30\n" },
          { visible: false, stdin: "1\n42\n", expectedStdout: "42\n" },
        ],
      },
    },
  ],
});
