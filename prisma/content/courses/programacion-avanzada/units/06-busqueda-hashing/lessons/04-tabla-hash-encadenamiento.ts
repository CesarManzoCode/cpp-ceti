import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "tabla-hash-encadenamiento",
  title: "Tabla hash con encadenamiento",
  description:
    "Resuelve las colisiones guardando en cada cubeta una lista enlazada y vigila el factor de carga.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Cada cubeta es una lista

Con **encadenamiento**, \`cubetas[i]\` es la cabeza de una lista enlazada con todas las claves cuyo hash es \`i\`:

- **Poner(clave, valor):** calcula la cubeta; si la clave ya está en su lista, actualiza el valor; si no, inserta un nodo al inicio.
- **Obtener(clave):** recorre sólo la lista de su cubeta.

**Factor de carga** α = elementos / cubetas. Es el largo promedio de cada lista: mientras α sea pequeño (≤ 1, por ejemplo), cada operación es O(1) en promedio. Si crece mucho, las listas se alargan y conviene **redimensionar** (más cubetas y reinsertar todo).`,
    },
    {
      type: "code_example",
      code: `using System;

class NodoHash
{
    public int Clave;
    public NodoHash Siguiente;
    public NodoHash(int clave) { Clave = clave; }
}

class Program
{
    static void Main()
    {
        int m = 3;
        NodoHash[] cubetas = new NodoHash[m];
        int[] claves = { 10, 4, 7, 5 };

        foreach (int k in claves)
        {
            int i = k % m;
            NodoHash nuevo = new NodoHash(k);
            nuevo.Siguiente = cubetas[i];
            cubetas[i] = nuevo;
        }

        for (int i = 0; i < m; i++)
        {
            Console.Write("Cubeta " + i + ":");
            for (NodoHash n = cubetas[i]; n != null; n = n.Siguiente)
            {
                Console.Write(" " + n.Clave);
            }
            Console.WriteLine();
        }
    }
}`,
      explanation:
        "10, 4 y 7 dejan residuo 1: colisionan y forman una lista en la cubeta 1 (cada nueva entra al inicio). El 5 va solo a la cubeta 2 y la 0 queda vacía.",
      runnable: true,
      expectedOutput: `Cubeta 0:
Cubeta 1: 7 4 10
Cubeta 2: 5`,
    },
    {
      type: "quiz",
      question: "Una tabla tiene 50 cubetas y 200 elementos. ¿Cuál es su factor de carga y qué conviene hacer?",
      options: [
        "0.25; nada",
        "4; redimensionar a más cubetas",
        "200; nada, el encadenamiento lo resuelve",
        "50; borrar elementos",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Es al revés: elementos entre cubetas.",
        "",
        "El encadenamiento evita perder datos, pero las listas de 4 en promedio hacen más lenta cada búsqueda.",
        "El factor de carga no es el número de cubetas.",
      ],
      explanation: "α = 200 / 50 = 4: cada búsqueda recorre en promedio 4 nodos. Redimensionar baja α.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la inserción al inicio de la cadena: el hueco 0 enlaza el nuevo nodo con la lista actual de la cubeta y el hueco 1 lo convierte en la nueva cabeza.",
      template: `int i = Hash(clave);
NodoHash nuevo = new NodoHash(clave, valor);
nuevo.Siguiente = {{0}};
{{1}} = nuevo;
cantidad++;`,
      blanks: [{ answer: "cubetas[i]" }, { answer: "cubetas[i]" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Directorio de alumnos

Implementa una tabla hash con encadenamiento **sin** \`Dictionary\`, \`Hashtable\` ni \`List\`:

- \`NodoHash\` con \`string Clave\`, \`string Valor\` y \`NodoHash Siguiente\`.
- \`TablaHash\` con el campo \`NodoHash[] cubetas\`, un constructor que recibe \`m\` y los métodos \`void Poner(string clave, string valor)\` (actualiza si la clave existe), \`string Obtener(string clave)\` (regresa \`null\` si no existe) y \`double FactorCarga()\`.
- Hash: \`h = (h * 31 + c) % m\` por cada carácter.

**Entrada:** línea 1 \`m\`; línea 2 \`q\`; luego \`q\` comandos \`PONER clave valor\` u \`OBTENER clave\`.

**Salida:** por cada \`OBTENER\`, el valor o \`NO ENCONTRADO\`. Al final, \`Carga: <factor con 2 decimales>\` (formato invariante, p. ej. \`0.40\`).`,
        starterCode: `using System;
using System.Globalization;

class NodoHash
{
    public string Clave;
    public string Valor;
    public NodoHash Siguiente;

    public NodoHash(string clave, string valor)
    {
        Clave = clave;
        Valor = valor;
    }
}

class TablaHash
{
    private NodoHash[] cubetas;
    private int cantidad = 0;

    public TablaHash(int m)
    {
        cubetas = new NodoHash[m];
    }

    private int Hash(string clave)
    {
        // TODO
        return 0;
    }

    public void Poner(string clave, string valor)
    {
        // TODO
    }

    public string Obtener(string clave)
    {
        // TODO
        return null;
    }

    public double FactorCarga()
    {
        return (double)cantidad / cubetas.Length;
    }
}

class Program
{
    static void Main()
    {
        int m = int.Parse(Console.ReadLine());
        int q = int.Parse(Console.ReadLine());
        TablaHash tabla = new TablaHash(m);
        for (int i = 0; i < q; i++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO
        }
        Console.WriteLine("Carga: " + tabla.FactorCarga().ToString("F2", CultureInfo.InvariantCulture));
    }
}`,
        solutionCode: `using System;
using System.Globalization;

class NodoHash
{
    public string Clave;
    public string Valor;
    public NodoHash Siguiente;

    public NodoHash(string clave, string valor)
    {
        Clave = clave;
        Valor = valor;
    }
}

class TablaHash
{
    private NodoHash[] cubetas;
    private int cantidad = 0;

    public TablaHash(int m)
    {
        cubetas = new NodoHash[m];
    }

    private int Hash(string clave)
    {
        int h = 0;
        foreach (char c in clave)
        {
            h = (h * 31 + c) % cubetas.Length;
        }
        return h;
    }

    public void Poner(string clave, string valor)
    {
        int i = Hash(clave);
        for (NodoHash n = cubetas[i]; n != null; n = n.Siguiente)
        {
            if (n.Clave == clave)
            {
                n.Valor = valor;
                return;
            }
        }
        NodoHash nuevo = new NodoHash(clave, valor);
        nuevo.Siguiente = cubetas[i];
        cubetas[i] = nuevo;
        cantidad++;
    }

    public string Obtener(string clave)
    {
        for (NodoHash n = cubetas[Hash(clave)]; n != null; n = n.Siguiente)
        {
            if (n.Clave == clave)
            {
                return n.Valor;
            }
        }
        return null;
    }

    public double FactorCarga()
    {
        return (double)cantidad / cubetas.Length;
    }
}

class Program
{
    static void Main()
    {
        int m = int.Parse(Console.ReadLine());
        int q = int.Parse(Console.ReadLine());
        TablaHash tabla = new TablaHash(m);
        for (int i = 0; i < q; i++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            if (partes[0] == "PONER")
            {
                tabla.Poner(partes[1], partes[2]);
            }
            else
            {
                string valor = tabla.Obtener(partes[1]);
                Console.WriteLine(valor == null ? "NO ENCONTRADO" : valor);
            }
        }
        Console.WriteLine("Carga: " + tabla.FactorCarga().ToString("F2", CultureInfo.InvariantCulture));
    }
}`,
        hints: [
          "¿Qué debe pasar si haces PONER con una clave que ya existe?",
          "Antes de insertar, recorre la lista de la cubeta buscando la clave; si está, sólo cambia el valor.",
          "Incrementa `cantidad` únicamente cuando insertas un nodo nuevo.",
        ],
        difficulty: "hard",
        xpReward: 35,
        structure: {
          classes: [
            {
              name: "NodoHash",
              fields: [
                { name: "Clave", type: "string" },
                { name: "Valor", type: "string" },
                { name: "Siguiente", type: "NodoHash" },
              ],
            },
            {
              name: "TablaHash",
              fields: [{ name: "cubetas", type: "NodoHash[]" }],
              constructors: [{ paramCount: 1 }],
              methods: [
                { name: "Poner", paramCount: 2 },
                { name: "Obtener", returnType: "string", paramCount: 1 },
                { name: "FactorCarga", returnType: "double", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "5\n6\nPONER A01 Ana\nPONER B02 Beto\nOBTENER A01\nOBTENER C03\nPONER A01 Alma\nOBTENER A01\n",
            expectedStdout: "Ana\nNO ENCONTRADO\nAlma\nCarga: 0.40\n",
          },
          {
            visible: false,
            stdin: "1\n4\nPONER x 1\nPONER y 2\nOBTENER y\nOBTENER x\n",
            expectedStdout: "2\n1\nCarga: 2.00\n",
            description: "Todo colisiona en una cubeta",
          },
          {
            visible: false,
            stdin: "3\n2\nOBTENER z\nPONER z Zeta\n",
            expectedStdout: "NO ENCONTRADO\nCarga: 0.33\n",
          },
        ],
      },
    },
  ],
});
