import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "pa1-deshacer-editor",
    title: "Deshacer en un editor",
    description: "Usa una pila de palabras con nodos para implementar el botón de deshacer.",
    prompt: `## Ctrl + Z

Un editor guarda cada palabra escrita en una pila. \`DESHACER\` quita la última palabra (si no hay ninguna, no hace nada).

Implementa \`NodoPalabra\` (\`string Valor\`, \`NodoPalabra Siguiente\`) y \`PilaPalabras\` (campo \`NodoPalabra tope\`) con \`Push(string)\`, \`string Pop()\`, \`bool EstaVacia()\` y \`string TextoDesdeFondo()\`, que regresa las palabras de la MÁS ANTIGUA a la más reciente separadas por un espacio (pista: recursión sobre los nodos). Sin \`Stack<T>\` ni \`List<T>\`.

**Entrada:** línea 1 \`q\`; luego \`q\` comandos \`ESCRIBIR palabra\` o \`DESHACER\`.

**Salida:** el texto final, o \`(sin texto)\` si quedó vacío.`,
    starterCode: `using System;

class NodoPalabra
{
    public string Valor;
    public NodoPalabra Siguiente;
    public NodoPalabra(string valor) { Valor = valor; }
}

class PilaPalabras
{
    private NodoPalabra tope;

    public void Push(string palabra)
    {
        // TODO
    }

    public string Pop()
    {
        // TODO
        return "";
    }

    public bool EstaVacia()
    {
        return tope == null;
    }

    public string TextoDesdeFondo()
    {
        // TODO
        return "";
    }
}

class Program
{
    static void Main()
    {
        int q = int.Parse(Console.ReadLine());
        PilaPalabras pila = new PilaPalabras();
        for (int i = 0; i < q; i++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO
        }
        // TODO: imprime el texto final
    }
}`,
    solutionCode: `using System;

class NodoPalabra
{
    public string Valor;
    public NodoPalabra Siguiente;
    public NodoPalabra(string valor) { Valor = valor; }
}

class PilaPalabras
{
    private NodoPalabra tope;

    public void Push(string palabra)
    {
        NodoPalabra nuevo = new NodoPalabra(palabra);
        nuevo.Siguiente = tope;
        tope = nuevo;
    }

    public string Pop()
    {
        string valor = tope.Valor;
        tope = tope.Siguiente;
        return valor;
    }

    public bool EstaVacia()
    {
        return tope == null;
    }

    private string Desde(NodoPalabra nodo)
    {
        if (nodo == null)
        {
            return "";
        }
        string anteriores = Desde(nodo.Siguiente);
        return anteriores.Length == 0 ? nodo.Valor : anteriores + " " + nodo.Valor;
    }

    public string TextoDesdeFondo()
    {
        return Desde(tope);
    }
}

class Program
{
    static void Main()
    {
        int q = int.Parse(Console.ReadLine());
        PilaPalabras pila = new PilaPalabras();
        for (int i = 0; i < q; i++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            if (partes[0] == "ESCRIBIR")
            {
                pila.Push(partes[1]);
            }
            else if (!pila.EstaVacia())
            {
                pila.Pop();
            }
        }
        Console.WriteLine(pila.EstaVacia() ? "(sin texto)" : pila.TextoDesdeFondo());
    }
}`,
    hints: [
      "¿Qué pasa si llega `DESHACER` y la pila está vacía?",
      "El tope es la palabra MÁS reciente; para imprimir desde el fondo, primero arma el texto del resto de la pila.",
      "Una función recursiva `Desde(nodo)` puede regresar `Desde(nodo.Siguiente) + \" \" + nodo.Valor`.",
    ],
    difficulty: "medium",
    xpReward: 28,
    structure: {
      classes: [
        {
          name: "NodoPalabra",
          fields: [
            { name: "Valor", type: "string" },
            { name: "Siguiente", type: "NodoPalabra" },
          ],
        },
        {
          name: "PilaPalabras",
          fields: [{ name: "tope", type: "NodoPalabra" }],
          methods: [
            { name: "Push", paramCount: 1 },
            { name: "Pop", returnType: "string", paramCount: 0 },
            { name: "EstaVacia", returnType: "bool", paramCount: 0 },
            { name: "TextoDesdeFondo", returnType: "string", paramCount: 0 },
          ],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "5\nESCRIBIR hola\nESCRIBIR mundo\nDESHACER\nESCRIBIR ceti\nESCRIBIR gdl\n",
        expectedStdout: "hola ceti gdl\n",
      },
      {
        visible: false,
        stdin: "3\nESCRIBIR a\nDESHACER\nDESHACER\n",
        expectedStdout: "(sin texto)\n",
      },
      { visible: false, stdin: "2\nESCRIBIR x\nESCRIBIR y\n", expectedStdout: "x y\n" },
    ],
  },
  {
    slug: "pa1-infija-a-postfija",
    title: "De infija a postfija",
    description: "Convierte expresiones con jerarquía y paréntesis a notación postfija usando una pila de operadores.",
    prompt: `## Traductor de expresiones

Convierte expresiones infijas a postfijas con el algoritmo de la pila de operadores:

- Dígito → va directo a la salida.
- \`(\` → Push.
- \`)\` → saca operadores a la salida hasta encontrar \`(\` (que se descarta).
- Operador → mientras el tope sea un operador (no \`(\`) con jerarquía **mayor o igual**, sácalo a la salida; luego Push del actual. Jerarquía: \`* /\` = 2, \`+ -\` = 1.
- Al final, vacía la pila en la salida.

Implementa tu propia pila de \`char\` con nodos (clases \`NodoChar\` y \`PilaChar\` con \`Push\`, \`Pop\`, \`Peek\`, \`EstaVacia\`). Sin \`Stack<T>\`.

**Entrada:** línea 1 \`t\`; luego \`t\` expresiones válidas sin espacios, con operandos de un dígito.

**Salida:** cada expresión postfija con los símbolos separados por un espacio.`,
    starterCode: `using System;

class NodoChar
{
    public char Valor;
    public NodoChar Siguiente;
    public NodoChar(char valor) { Valor = valor; }
}

class PilaChar
{
    private NodoChar tope;

    public void Push(char c) { /* TODO */ }
    public char Pop() { /* TODO */ return ' '; }
    public char Peek() { /* TODO */ return ' '; }
    public bool EstaVacia() { return tope == null; }
}

class Program
{
    static string APostfija(string expresion)
    {
        // TODO
        return "";
    }

    static void Main()
    {
        int t = int.Parse(Console.ReadLine());
        for (int i = 0; i < t; i++)
        {
            Console.WriteLine(APostfija(Console.ReadLine().Trim()));
        }
    }
}`,
    solutionCode: `using System;

class NodoChar
{
    public char Valor;
    public NodoChar Siguiente;
    public NodoChar(char valor) { Valor = valor; }
}

class PilaChar
{
    private NodoChar tope;

    public void Push(char c)
    {
        NodoChar nuevo = new NodoChar(c);
        nuevo.Siguiente = tope;
        tope = nuevo;
    }

    public char Pop()
    {
        char c = tope.Valor;
        tope = tope.Siguiente;
        return c;
    }

    public char Peek()
    {
        return tope.Valor;
    }

    public bool EstaVacia()
    {
        return tope == null;
    }
}

class Program
{
    static int Jerarquia(char op)
    {
        if (op == '*' || op == '/') return 2;
        if (op == '+' || op == '-') return 1;
        return 0;
    }

    static string Agregar(string salida, char c)
    {
        return salida.Length == 0 ? c.ToString() : salida + " " + c;
    }

    static string APostfija(string expresion)
    {
        PilaChar pila = new PilaChar();
        string salida = "";
        foreach (char c in expresion)
        {
            if (char.IsDigit(c))
            {
                salida = Agregar(salida, c);
            }
            else if (c == '(')
            {
                pila.Push(c);
            }
            else if (c == ')')
            {
                while (pila.Peek() != '(')
                {
                    salida = Agregar(salida, pila.Pop());
                }
                pila.Pop();
            }
            else
            {
                while (!pila.EstaVacia() && pila.Peek() != '(' && Jerarquia(pila.Peek()) >= Jerarquia(c))
                {
                    salida = Agregar(salida, pila.Pop());
                }
                pila.Push(c);
            }
        }
        while (!pila.EstaVacia())
        {
            salida = Agregar(salida, pila.Pop());
        }
        return salida;
    }

    static void Main()
    {
        int t = int.Parse(Console.ReadLine());
        for (int i = 0; i < t; i++)
        {
            Console.WriteLine(APostfija(Console.ReadLine().Trim()));
        }
    }
}`,
    hints: [
      "¿Por qué `9-5-1` debe dar `9 5 - 1 -` y no `9 5 1 - -`?",
      "Con jerarquía IGUAL también se saca el operador de la pila: así se respeta la asociatividad izquierda.",
      "Al cerrar un paréntesis, saca hasta el `(` y descártalo sin imprimirlo.",
    ],
    difficulty: "hard",
    xpReward: 35,
    structure: {
      classes: [
        {
          name: "NodoChar",
          fields: [
            { name: "Valor", type: "char" },
            { name: "Siguiente", type: "NodoChar" },
          ],
        },
        {
          name: "PilaChar",
          stores: [{ type: "NodoChar" }],
          methods: [
            { name: "Push", paramCount: 1 },
            { name: "Pop", returnType: "char", paramCount: 0 },
            { name: "Peek", returnType: "char", paramCount: 0 },
            { name: "EstaVacia", returnType: "bool", paramCount: 0 },
          ],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "2\n3+4*2\n(1+2)*3\n",
        expectedStdout: "3 4 2 * +\n1 2 + 3 *\n",
      },
      { visible: false, stdin: "1\n9-5-1\n", expectedStdout: "9 5 - 1 -\n" },
      { visible: false, stdin: "2\n(8-(3+1))/2\n7\n", expectedStdout: "8 3 1 + - 2 /\n7\n" },
      { visible: false, stdin: "1\n6/3*2+1\n", expectedStdout: "6 3 / 2 * 1 +\n" },
    ],
  },
  {
    slug: "pa1-cola-dos-pilas",
    title: "Cola hecha con dos pilas",
    description: "Construye una cola FIFO a partir de dos pilas LIFO y cuenta cuántos elementos se trasladan.",
    prompt: `## Cola con dos pilas

Implementa \`PilaSimple\` (con arreglo de capacidad 100: \`Push\`, \`Pop\`, \`EstaVacia\`) y \`ColaDosPilas\` con dos campos \`PilaSimple entrada\` y \`PilaSimple salida\`:

- \`Encolar(x)\`: Push en \`entrada\`.
- \`Desencolar()\`: si \`salida\` está vacía, pasa TODOS los elementos de \`entrada\` a \`salida\` (Pop de una, Push en la otra) contando cada elemento movido; luego Pop de \`salida\`.

Sin \`Queue<T>\`, \`Stack<T>\` ni \`List<T>\`.

**Entrada:** línea 1 \`q\` (q ≤ 100); luego \`q\` comandos \`ENCOLAR x\` o \`DESENCOLAR\`.

**Salida:** por cada \`DESENCOLAR\` el valor o \`VACIA\`; al final \`Movimientos: <elementos trasladados>\`.`,
    starterCode: `using System;

class PilaSimple
{
    private int[] datos = new int[100];
    private int tope = 0;

    public void Push(int x) { /* TODO */ }
    public int Pop() { /* TODO */ return 0; }
    public bool EstaVacia() { return tope == 0; }
}

class ColaDosPilas
{
    private PilaSimple entrada = new PilaSimple();
    private PilaSimple salida = new PilaSimple();
    public int Movimientos = 0;

    public void Encolar(int x)
    {
        // TODO
    }

    public bool EstaVacia()
    {
        return entrada.EstaVacia() && salida.EstaVacia();
    }

    public int Desencolar()
    {
        // TODO
        return 0;
    }
}

class Program
{
    static void Main()
    {
        int q = int.Parse(Console.ReadLine());
        ColaDosPilas cola = new ColaDosPilas();
        for (int i = 0; i < q; i++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO
        }
        Console.WriteLine("Movimientos: " + cola.Movimientos);
    }
}`,
    solutionCode: `using System;

class PilaSimple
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

    public bool EstaVacia()
    {
        return tope == 0;
    }
}

class ColaDosPilas
{
    private PilaSimple entrada = new PilaSimple();
    private PilaSimple salida = new PilaSimple();
    public int Movimientos = 0;

    public void Encolar(int x)
    {
        entrada.Push(x);
    }

    public bool EstaVacia()
    {
        return entrada.EstaVacia() && salida.EstaVacia();
    }

    public int Desencolar()
    {
        if (salida.EstaVacia())
        {
            while (!entrada.EstaVacia())
            {
                salida.Push(entrada.Pop());
                Movimientos++;
            }
        }
        return salida.Pop();
    }
}

class Program
{
    static void Main()
    {
        int q = int.Parse(Console.ReadLine());
        ColaDosPilas cola = new ColaDosPilas();
        for (int i = 0; i < q; i++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            if (partes[0] == "ENCOLAR")
            {
                cola.Encolar(int.Parse(partes[1]));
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
        Console.WriteLine("Movimientos: " + cola.Movimientos);
    }
}`,
    hints: [
      "Al pasar los elementos de una pila a otra, ¿en qué orden quedan?",
      "Sólo trasladas cuando `salida` está vacía; si no, el siguiente en salir ya está en su tope.",
      "Cada elemento se traslada a lo más una vez: el costo amortizado es O(1).",
    ],
    difficulty: "medium",
    xpReward: 30,
    structure: {
      classes: [
        {
          name: "PilaSimple",
          methods: [
            { name: "Push", paramCount: 1 },
            { name: "Pop", returnType: "int", paramCount: 0 },
            { name: "EstaVacia", returnType: "bool", paramCount: 0 },
          ],
        },
        {
          name: "ColaDosPilas",
          fields: [
            { name: "entrada", type: "PilaSimple" },
            { name: "salida", type: "PilaSimple" },
          ],
          methods: [
            { name: "Encolar", paramCount: 1 },
            { name: "Desencolar", returnType: "int", paramCount: 0 },
          ],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "6\nENCOLAR 1\nENCOLAR 2\nDESENCOLAR\nENCOLAR 3\nDESENCOLAR\nDESENCOLAR\n",
        expectedStdout: "1\n2\n3\nMovimientos: 3\n",
      },
      { visible: false, stdin: "2\nDESENCOLAR\nENCOLAR 5\n", expectedStdout: "VACIA\nMovimientos: 0\n" },
      {
        visible: false,
        stdin: "5\nENCOLAR 4\nENCOLAR 5\nENCOLAR 6\nDESENCOLAR\nDESENCOLAR\n",
        expectedStdout: "4\n5\nMovimientos: 3\n",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
