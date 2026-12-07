import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "pila-nodos-parentesis",
  title: "Pila con nodos: paréntesis balanceados",
  description:
    "Construye una pila sin límite de capacidad con nodos y úsala para validar que cada símbolo de apertura tenga su cierre.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Una pila que crece lo que necesite

Con nodos, la pila es una lista enlazada donde **sólo se inserta y se quita en la cabeza** (el \`tope\`):

- \`Push\` = insertar al inicio.
- \`Pop\` = quitar la cabeza.

Ya no hay capacidad fija.

**Aplicación:** en \`{[()]}\` cada cierre debe coincidir con la apertura **más reciente** que sigue abierta. "Más reciente" = LIFO = pila:

1. Apertura \`( [ {\` → Push.
2. Cierre → la pila no debe estar vacía y el Pop debe ser su pareja.
3. Al final la pila debe quedar vacía.`,
    },
    {
      type: "code_example",
      code: `using System;

class NodoPila
{
    public char Valor;
    public NodoPila Siguiente;
    public NodoPila(char valor) { Valor = valor; }
}

class PilaNodos
{
    private NodoPila tope;

    public void Push(char c)
    {
        NodoPila nuevo = new NodoPila(c);
        nuevo.Siguiente = tope;
        tope = nuevo;
    }

    public char Pop()
    {
        char valor = tope.Valor;
        tope = tope.Siguiente;
        return valor;
    }

    public bool EstaVacia() { return tope == null; }
}

class Program
{
    static void Main()
    {
        PilaNodos pila = new PilaNodos();
        foreach (char c in "abc")
        {
            pila.Push(c);
        }
        string salida = "";
        while (!pila.EstaVacia())
        {
            salida += pila.Pop();
        }
        Console.WriteLine("Salida: " + salida);
    }
}`,
      explanation:
        "Entraron a, b, c y salen en orden inverso. Una pila invierte cualquier secuencia: por eso sirve para emparejar lo más reciente.",
      runnable: true,
      expectedOutput: `Salida: cba`,
    },
    {
      type: "quiz",
      question: "Al validar `([)]`, ¿en qué símbolo se detecta el error?",
      options: [
        "En el primer `(`",
        "En el `)`: el tope de la pila es `[`",
        "En el `]` final",
        "No hay error: hay dos aperturas y dos cierres",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Las aperturas siempre se apilan sin problema.",
        "",
        "Se detecta antes: el `)` ya no coincide.",
        "Contar no basta: importa el ORDEN en que se cierran.",
      ],
      explanation:
        "Tras `(` y `[`, el tope es `[`; llega `)` y su pareja sería `(`: desbalanceado.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la regla del cierre: el hueco 0 detecta que no hay apertura pendiente y el hueco 1 obtiene la apertura más reciente.",
      template: `if (c == ')' || c == ']' || c == '}')
{
    if ({{0}}) return false;
    char abierto = {{1}};
    if (!Pareja(abierto, c)) return false;
}`,
      blanks: [{ answer: "pila.EstaVacia()" }, { answer: "pila.Pop()" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Validador de fórmulas

Implementa \`NodoPila\` (\`char Valor\`, \`NodoPila Siguiente\`) y \`PilaNodos\` (campo \`NodoPila tope\`) con \`Push(char)\`, \`char Pop()\` y \`bool EstaVacia()\`. **No uses** \`Stack<T>\`.

Escribe \`static bool Balanceada(string s)\` que use tu pila. Considera \`()\`, \`[]\` y \`{}\`; cualquier otro carácter se ignora.

**Entrada:** línea 1 \`t\`; después \`t\` líneas no vacías, cada una una expresión sin espacios.

**Salida:** por expresión, \`SI\` si está balanceada o \`NO\` si no.`,
        starterCode: `using System;

class NodoPila
{
    public char Valor;
    public NodoPila Siguiente;
    public NodoPila(char valor) { Valor = valor; }
}

class PilaNodos
{
    private NodoPila tope;

    public void Push(char c)
    {
        // TODO
    }

    public char Pop()
    {
        // TODO
        return ' ';
    }

    public bool EstaVacia()
    {
        return tope == null;
    }
}

class Program
{
    static bool Balanceada(string s)
    {
        PilaNodos pila = new PilaNodos();
        // TODO
        return false;
    }

    static void Main()
    {
        int t = int.Parse(Console.ReadLine());
        for (int i = 0; i < t; i++)
        {
            string expresion = Console.ReadLine().Trim();
            Console.WriteLine(Balanceada(expresion) ? "SI" : "NO");
        }
    }
}`,
        solutionCode: `using System;

class NodoPila
{
    public char Valor;
    public NodoPila Siguiente;
    public NodoPila(char valor) { Valor = valor; }
}

class PilaNodos
{
    private NodoPila tope;

    public void Push(char c)
    {
        NodoPila nuevo = new NodoPila(c);
        nuevo.Siguiente = tope;
        tope = nuevo;
    }

    public char Pop()
    {
        char valor = tope.Valor;
        tope = tope.Siguiente;
        return valor;
    }

    public bool EstaVacia()
    {
        return tope == null;
    }
}

class Program
{
    static bool Pareja(char abierto, char cerrado)
    {
        return (abierto == '(' && cerrado == ')')
            || (abierto == '[' && cerrado == ']')
            || (abierto == '{' && cerrado == '}');
    }

    static bool Balanceada(string s)
    {
        PilaNodos pila = new PilaNodos();
        foreach (char c in s)
        {
            if (c == '(' || c == '[' || c == '{')
            {
                pila.Push(c);
            }
            else if (c == ')' || c == ']' || c == '}')
            {
                if (pila.EstaVacia())
                {
                    return false;
                }
                if (!Pareja(pila.Pop(), c))
                {
                    return false;
                }
            }
        }
        return pila.EstaVacia();
    }

    static void Main()
    {
        int t = int.Parse(Console.ReadLine());
        for (int i = 0; i < t; i++)
        {
            string expresion = Console.ReadLine().Trim();
            Console.WriteLine(Balanceada(expresion) ? "SI" : "NO");
        }
    }
}`,
        hints: [
          "¿Qué debe pasar con la pila cuando llega un cierre y no hay nada apilado?",
          "Escribe una función `Pareja(abierto, cerrado)` para no repetir comparaciones.",
          "Al terminar el recorrido, una pila con aperturas pendientes significa `NO`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "NodoPila",
              fields: [
                { name: "Valor", type: "char" },
                { name: "Siguiente", type: "NodoPila" },
              ],
            },
            {
              name: "PilaNodos",
              fields: [{ name: "tope", type: "NodoPila" }],
              methods: [
                { name: "Push", paramCount: 1 },
                { name: "Pop", returnType: "char", paramCount: 0 },
                { name: "EstaVacia", returnType: "bool", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "3\n([]{})\n([)]\n((\n",
            expectedStdout: "SI\nNO\nNO\n",
          },
          { visible: false, stdin: "2\n}\n{[()()]}\n", expectedStdout: "NO\nSI\n" },
          { visible: false, stdin: "1\na(b)c[d]\n", expectedStdout: "SI\n" },
          { visible: false, stdin: "2\n(]\n[{}](\n", expectedStdout: "NO\nNO\n" },
        ],
      },
    },
  ],
});
