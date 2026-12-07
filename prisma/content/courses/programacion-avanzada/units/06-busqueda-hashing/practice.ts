import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "pa1-raiz-entera-binaria",
    title: "Raíz cuadrada entera por búsqueda binaria",
    description: "Busca la respuesta en un rango de números en vez de en un arreglo.",
    prompt: `## Lado del terreno

Un terreno cuadrado debe tener a lo más \`n\` metros cuadrados. ¿Cuál es el mayor lado entero posible? Es decir, el mayor \`r\` con \`r * r <= n\`.

Resuélvelo con **búsqueda binaria sobre el rango [0, n]** (sin \`Math.Sqrt\`). Usa \`long\` para que \`medio * medio\` no se desborde.

**Entrada:** un entero \`n\` (0 ≤ n ≤ 2,000,000,000).

**Salida:** el valor de \`r\`.

**Ejemplo:** \`26\` → \`5\`.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        long n = long.Parse(Console.ReadLine());
        long izq = 0;
        long der = n;
        long respuesta = 0;
        // TODO: búsqueda binaria sobre el rango
        Console.WriteLine(respuesta);
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        long n = long.Parse(Console.ReadLine());
        long izq = 0;
        long der = n;
        long respuesta = 0;
        while (izq <= der)
        {
            long medio = (izq + der) / 2;
            if (medio * medio <= n)
            {
                respuesta = medio;
                izq = medio + 1;
            }
            else
            {
                der = medio - 1;
            }
        }
        Console.WriteLine(respuesta);
    }
}`,
    hints: [
      "Si `medio * medio <= n`, ¿la respuesta puede ser `medio` o algo mayor?",
      "Guarda `medio` como candidato y sigue buscando a la derecha.",
      "Si `medio * medio > n`, la respuesta está a la izquierda.",
    ],
    difficulty: "medium",
    xpReward: 26,
    testCases: [
      { visible: true, stdin: "26\n", expectedStdout: "5\n" },
      { visible: false, stdin: "0\n", expectedStdout: "0\n" },
      { visible: false, stdin: "1\n", expectedStdout: "1\n" },
      { visible: false, stdin: "2147395600\n", expectedStdout: "46340\n" },
      { visible: false, stdin: "99\n", expectedStdout: "9\n" },
    ],
  },
  {
    slug: "pa1-primer-repetido-hash",
    title: "Primer folio repetido con conjunto hash",
    description: "Implementa un conjunto hash con encadenamiento para detectar repetidos en O(n) promedio.",
    prompt: `## Boletos duplicados

Recorre los folios en orden y encuentra el **primero que ya había aparecido antes**.

Implementa \`NodoConjunto\` (\`int Valor\`, \`NodoConjunto Siguiente\`) y \`ConjuntoHash\` con el campo \`NodoConjunto[] cubetas\` (101 cubetas) y los métodos \`bool Contiene(int x)\` y \`void Agregar(int x)\`. La cubeta de \`x\` es \`((x % 101) + 101) % 101\` (así los negativos no dan índices negativos). **No uses** \`HashSet\`, \`Dictionary\` ni \`List\`.

**Entrada:** línea 1 \`n\`; línea 2 los \`n\` folios enteros.

**Salida:** \`Primer repetido: <folio>\` o \`Sin repetidos\`.`,
    starterCode: `using System;

class NodoConjunto
{
    public int Valor;
    public NodoConjunto Siguiente;
    public NodoConjunto(int valor) { Valor = valor; }
}

class ConjuntoHash
{
    private NodoConjunto[] cubetas = new NodoConjunto[101];

    private int Cubeta(int x)
    {
        return ((x % 101) + 101) % 101;
    }

    public bool Contiene(int x)
    {
        // TODO
        return false;
    }

    public void Agregar(int x)
    {
        // TODO
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ConjuntoHash vistos = new ConjuntoHash();
        // TODO
    }
}`,
    solutionCode: `using System;

class NodoConjunto
{
    public int Valor;
    public NodoConjunto Siguiente;
    public NodoConjunto(int valor) { Valor = valor; }
}

class ConjuntoHash
{
    private NodoConjunto[] cubetas = new NodoConjunto[101];

    private int Cubeta(int x)
    {
        return ((x % 101) + 101) % 101;
    }

    public bool Contiene(int x)
    {
        for (NodoConjunto n = cubetas[Cubeta(x)]; n != null; n = n.Siguiente)
        {
            if (n.Valor == x)
            {
                return true;
            }
        }
        return false;
    }

    public void Agregar(int x)
    {
        int i = Cubeta(x);
        NodoConjunto nuevo = new NodoConjunto(x);
        nuevo.Siguiente = cubetas[i];
        cubetas[i] = nuevo;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        ConjuntoHash vistos = new ConjuntoHash();
        for (int i = 0; i < n; i++)
        {
            int folio = int.Parse(partes[i]);
            if (vistos.Contiene(folio))
            {
                Console.WriteLine("Primer repetido: " + folio);
                return;
            }
            vistos.Agregar(folio);
        }
        Console.WriteLine("Sin repetidos");
    }
}`,
    hints: [
      "¿Qué preguntas al conjunto ANTES de agregar cada folio?",
      "`Contiene` sólo recorre la lista de la cubeta de x, no todas.",
      "En C#, `-5 % 101` es -5: por eso se suma 101 y se vuelve a aplicar `%`.",
    ],
    difficulty: "medium",
    xpReward: 30,
    structure: {
      classes: [
        {
          name: "NodoConjunto",
          fields: [
            { name: "Valor", type: "int" },
            { name: "Siguiente", type: "NodoConjunto" },
          ],
        },
        {
          name: "ConjuntoHash",
          fields: [{ name: "cubetas", type: "NodoConjunto[]" }],
          methods: [
            { name: "Contiene", returnType: "bool", paramCount: 1 },
            { name: "Agregar", paramCount: 1 },
          ],
        },
      ],
    },
    testCases: [
      { visible: true, stdin: "6\n3 8 1 8 3 2\n", expectedStdout: "Primer repetido: 8\n" },
      { visible: false, stdin: "3\n1 2 3\n", expectedStdout: "Sin repetidos\n" },
      { visible: false, stdin: "5\n-5 101 -5 0 101\n", expectedStdout: "Primer repetido: -5\n" },
      { visible: false, stdin: "4\n0 101 202 0\n", expectedStdout: "Primer repetido: 0\n" },
    ],
  },
  {
    slug: "pa1-frecuencia-palabras-hash",
    title: "Frecuencia de palabras con tabla hash",
    description: "Cuenta palabras con tu propia tabla hash y repórtalas en orden de primera aparición.",
    prompt: `## Palabras más usadas en un reporte

Cuenta cuántas veces aparece cada palabra con una **tabla hash propia** (encadenamiento, 53 cubetas, hash \`h = (h * 31 + c) % 53\`). **No uses** \`Dictionary\`, \`Hashtable\`, \`List\` ni LINQ.

Implementa \`NodoConteo\` (\`string Palabra\`, \`int Veces\`, \`NodoConteo Siguiente\`) y \`TablaConteo\` con \`NodoConteo[] cubetas\` y \`bool Incrementar(string palabra)\`, que suma 1 y regresa \`true\` si la palabra era NUEVA. Guarda el orden de aparición en un arreglo de \`string\` y consulta los conteos con \`int Veces(string palabra)\`.

**Entrada:** una línea con palabras en minúsculas separadas por un espacio.

**Salida:** \`<palabra>: <veces>\` por cada palabra distinta, en el orden en que apareció por primera vez.`,
    starterCode: `using System;

class NodoConteo
{
    public string Palabra;
    public int Veces;
    public NodoConteo Siguiente;
    public NodoConteo(string palabra) { Palabra = palabra; }
}

class TablaConteo
{
    private NodoConteo[] cubetas = new NodoConteo[53];

    private int Hash(string s)
    {
        // TODO
        return 0;
    }

    public bool Incrementar(string palabra)
    {
        // TODO
        return false;
    }

    public int Veces(string palabra)
    {
        // TODO
        return 0;
    }
}

class Program
{
    static void Main()
    {
        string[] palabras = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        TablaConteo tabla = new TablaConteo();
        string[] orden = new string[palabras.Length];
        int distintas = 0;
        // TODO
    }
}`,
    solutionCode: `using System;

class NodoConteo
{
    public string Palabra;
    public int Veces;
    public NodoConteo Siguiente;
    public NodoConteo(string palabra) { Palabra = palabra; }
}

class TablaConteo
{
    private NodoConteo[] cubetas = new NodoConteo[53];

    private int Hash(string s)
    {
        int h = 0;
        foreach (char c in s)
        {
            h = (h * 31 + c) % cubetas.Length;
        }
        return h;
    }

    public bool Incrementar(string palabra)
    {
        int i = Hash(palabra);
        for (NodoConteo n = cubetas[i]; n != null; n = n.Siguiente)
        {
            if (n.Palabra == palabra)
            {
                n.Veces++;
                return false;
            }
        }
        NodoConteo nuevo = new NodoConteo(palabra);
        nuevo.Veces = 1;
        nuevo.Siguiente = cubetas[i];
        cubetas[i] = nuevo;
        return true;
    }

    public int Veces(string palabra)
    {
        for (NodoConteo n = cubetas[Hash(palabra)]; n != null; n = n.Siguiente)
        {
            if (n.Palabra == palabra)
            {
                return n.Veces;
            }
        }
        return 0;
    }
}

class Program
{
    static void Main()
    {
        string[] palabras = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        TablaConteo tabla = new TablaConteo();
        string[] orden = new string[palabras.Length];
        int distintas = 0;
        foreach (string p in palabras)
        {
            if (tabla.Incrementar(p))
            {
                orden[distintas] = p;
                distintas++;
            }
        }
        for (int i = 0; i < distintas; i++)
        {
            Console.WriteLine(orden[i] + ": " + tabla.Veces(orden[i]));
        }
    }
}`,
    hints: [
      "¿Cómo sabe el programa principal que una palabra apareció por primera vez?",
      "Si `Incrementar` regresa `true`, guarda la palabra en `orden`.",
      "Imprime recorriendo `orden` y pidiendo `Veces` a la tabla.",
    ],
    difficulty: "hard",
    xpReward: 34,
    structure: {
      classes: [
        {
          name: "NodoConteo",
          fields: [
            { name: "Palabra", type: "string" },
            { name: "Veces", type: "int" },
            { name: "Siguiente", type: "NodoConteo" },
          ],
        },
        {
          name: "TablaConteo",
          fields: [{ name: "cubetas", type: "NodoConteo[]" }],
          methods: [
            { name: "Incrementar", returnType: "bool", paramCount: 1 },
            { name: "Veces", returnType: "int", paramCount: 1 },
          ],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "uno dos uno tres dos uno\n",
        expectedStdout: "uno: 3\ndos: 2\ntres: 1\n",
      },
      { visible: false, stdin: "ceti\n", expectedStdout: "ceti: 1\n" },
      { visible: false, stdin: "a b c a b a d\n", expectedStdout: "a: 3\nb: 2\nc: 1\nd: 1\n" },
    ],
  },
] satisfies PracticeExerciseDefinition[];
