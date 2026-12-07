import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "pa2-reglas-de-descuento",
    title: "Reglas de descuento en un diccionario",
    description:
      "Guarda cada regla como un `Func<int, int>` en un diccionario y aplícala por nombre.",
    prompt: `## Reglas de descuento

La papelería del plantel calcula el precio final según el tipo de cliente. Guarda las reglas en un \`Dictionary<string, Func<int, int>>\` (nada de \`if\` por tipo en el ciclo principal):

| Tipo | Regla (enteros, la división trunca) |
| --- | --- |
| \`NINGUNO\` | \`m\` |
| \`ESTUDIANTE\` | \`m - m * 10 / 100\` |
| \`MAYOREO\` | si \`m >= 1000\`: \`m - m * 15 / 100\`; si no, \`m\` |
| \`CUPON\` | si \`m >= 200\`: \`m - 50\`; si no, \`m\` |

Si el tipo no está en el diccionario, imprime \`TIPO: DESCONOCIDO\`.

**Entrada**: línea 1 \`n\`; luego \`n\` líneas \`TIPO monto\`.

**Salida**: una línea \`TIPO: final\` por compra.

\`\`\`
NINGUNO: 500
ESTUDIANTE: 225
MAYOREO: 1020
CUPON: 199
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, Func<int, int>> reglas = new Dictionary<string, Func<int, int>>();
        // TODO: registra las cuatro reglas con lambdas

        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            // TODO: busca la regla con TryGetValue e imprime
        }
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, Func<int, int>> reglas = new Dictionary<string, Func<int, int>>();
        reglas["NINGUNO"] = m => m;
        reglas["ESTUDIANTE"] = m => m - m * 10 / 100;
        reglas["MAYOREO"] = m => m >= 1000 ? m - m * 15 / 100 : m;
        reglas["CUPON"] = m => m >= 200 ? m - 50 : m;

        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            string tipo = partes[0];
            int monto = int.Parse(partes[1]);
            Func<int, int> regla;
            if (reglas.TryGetValue(tipo, out regla))
            {
                Console.WriteLine(tipo + ": " + regla(monto));
            }
            else
            {
                Console.WriteLine(tipo + ": DESCONOCIDO");
            }
        }
    }
}`,
    hints: [
      "¿Qué tipo de valor guarda el diccionario y cómo lo invocas una vez que lo obtienes?",
      "`reglas[\"CUPON\"] = m => m >= 200 ? m - 50 : m;` registra una regla con una lambda.",
      "Usa `TryGetValue(tipo, out regla)` para no lanzar excepción con tipos desconocidos.",
    ],
    difficulty: "easy",
    xpReward: 25,
    testCases: [
      {
        visible: true,
        stdin: "4\nNINGUNO 500\nESTUDIANTE 250\nMAYOREO 1200\nCUPON 199\n",
        expectedStdout: "NINGUNO: 500\nESTUDIANTE: 225\nMAYOREO: 1020\nCUPON: 199\n",
        description: "Las cuatro reglas",
      },
      {
        visible: false,
        stdin: "3\nMAYOREO 999\nCUPON 200\nVIP 300\n",
        expectedStdout: "MAYOREO: 999\nCUPON: 150\nVIP: DESCONOCIDO\n",
        description: "Fronteras y tipo desconocido",
      },
      {
        visible: false,
        stdin: "2\nESTUDIANTE 95\nMAYOREO 1000\n",
        expectedStdout: "ESTUDIANTE: 86\nMAYOREO: 850\n",
        description: "Truncamiento y frontera de mayoreo",
      },
    ],
  },
  {
    slug: "pa2-contar-con-predicados",
    title: "Contar con predicados",
    description:
      "Escribe un solo método de conteo y reutilízalo con tres `Predicate<int>` distintos.",
    prompt: `## Contar con predicados

Escribe \`static int Contar(List<int> datos, Predicate<int> condicion)\` y úsalo **tres veces** con lambdas distintas:

1. Pares (\`x % 2 == 0\`).
2. Negativos.
3. Múltiplos de \`k\` (\`k >= 1\`).

**Entrada**

- Línea 1: enteros separados por espacio.
- Línea 2: \`k\`.

**Salida**

\`\`\`
Pares: 3
Negativos: 2
Múltiplos de 3: 4
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static int Contar(List<int> datos, Predicate<int> condicion)
    {
        // TODO
        return 0;
    }

    static void Main()
    {
        List<int> datos = new List<int>();
        foreach (string parte in Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries))
        {
            datos.Add(int.Parse(parte));
        }
        int k = int.Parse(Console.ReadLine());
        // TODO: tres llamadas a Contar
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static int Contar(List<int> datos, Predicate<int> condicion)
    {
        int total = 0;
        foreach (int x in datos)
        {
            if (condicion(x)) total++;
        }
        return total;
    }

    static void Main()
    {
        List<int> datos = new List<int>();
        foreach (string parte in Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries))
        {
            datos.Add(int.Parse(parte));
        }
        int k = int.Parse(Console.ReadLine());

        Console.WriteLine("Pares: " + Contar(datos, x => x % 2 == 0));
        Console.WriteLine("Negativos: " + Contar(datos, x => x < 0));
        Console.WriteLine("Múltiplos de " + k + ": " + Contar(datos, x => x % k == 0));
    }
}`,
    hints: [
      "¿Qué cambia entre los tres conteos: el recorrido o sólo la condición?",
      "Dentro de `Contar`, `condicion(x)` devuelve `bool`; suma 1 cuando es verdadera.",
      "La tercera lambda captura `k`: `x => x % k == 0`. Recuerda que 0 es múltiplo de cualquier `k`.",
    ],
    difficulty: "easy",
    xpReward: 25,
    testCases: [
      {
        visible: true,
        stdin: "6 -3 9 0 -4 7\n3\n",
        expectedStdout: "Pares: 3\nNegativos: 2\nMúltiplos de 3: 4\n",
        description: "Mezcla con cero y negativos",
      },
      {
        visible: false,
        stdin: "1 3 5\n2\n",
        expectedStdout: "Pares: 0\nNegativos: 0\nMúltiplos de 2: 0\n",
        description: "Ninguno cumple",
      },
      {
        visible: false,
        stdin: "-10 -5 20\n5\n",
        expectedStdout: "Pares: 2\nNegativos: 2\nMúltiplos de 5: 3\n",
        description: "Todos múltiplos",
      },
    ],
  },
  {
    slug: "pa2-componer-funciones",
    title: "Componer funciones",
    description:
      "Combina una secuencia de operaciones en un único `Func<int, int>` y aplícalo a varios valores.",
    prompt: `## Componer funciones

Escribe:

\`\`\`csharp
static Func<int, int> Componer(Func<int, int> f, Func<int, int> g)   // x => g(f(x))
static Func<int, int> Crear(string op, int v)                       // SUMA, RESTA o MULT
\`\`\`

Empieza con la identidad \`x => x\` y compón, en orden, cada operación leída. Al final aplica la función resultante a cada valor.

**Entrada**

- Línea 1: \`m\`, número de operaciones (puede ser 0).
- Siguientes \`m\` líneas: \`OP valor\` con \`OP\` en \`SUMA\`, \`RESTA\`, \`MULT\`.
- Última línea: valores separados por espacio.

**Salida**: una línea \`x -> resultado\` por valor.

\`\`\`
1 -> 7
5 -> 15
0 -> 5
\`\`\``,
    starterCode: `using System;

class Program
{
    static Func<int, int> Componer(Func<int, int> f, Func<int, int> g)
    {
        // TODO
        return f;
    }

    static Func<int, int> Crear(string op, int v)
    {
        // TODO
        return x => x;
    }

    static void Main()
    {
        int m = int.Parse(Console.ReadLine());
        Func<int, int> total = x => x;
        for (int i = 0; i < m; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            // TODO: compón la operación leída
        }
        string[] valores = Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        // TODO: imprime x -> total(x)
    }
}`,
    solutionCode: `using System;

class Program
{
    static Func<int, int> Componer(Func<int, int> f, Func<int, int> g)
    {
        return x => g(f(x));
    }

    static Func<int, int> Crear(string op, int v)
    {
        if (op == "SUMA") return x => x + v;
        if (op == "RESTA") return x => x - v;
        return x => x * v;
    }

    static void Main()
    {
        int m = int.Parse(Console.ReadLine());
        Func<int, int> total = x => x;
        for (int i = 0; i < m; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            total = Componer(total, Crear(partes[0], int.Parse(partes[1])));
        }
        string[] valores = Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        foreach (string texto in valores)
        {
            int valor = int.Parse(texto);
            Console.WriteLine(valor + " -> " + total(valor));
        }
    }
}`,
    hints: [
      "Si `f` se aplica primero y `g` después, ¿cómo escribes eso como una sola lambda?",
      "`total = Componer(total, nueva);` funciona porque `Componer` recibe el valor ACTUAL de `total` en su parámetro `f`.",
      "Con `m = 0`, `total` sigue siendo la identidad y cada valor sale igual.",
    ],
    difficulty: "medium",
    xpReward: 30,
    testCases: [
      {
        visible: true,
        stdin: "3\nSUMA 3\nMULT 2\nRESTA 1\n1 5 0\n",
        expectedStdout: "1 -> 7\n5 -> 15\n0 -> 5\n",
        description: "Tres operaciones en orden",
      },
      {
        visible: false,
        stdin: "1\nMULT -1\n4 -6\n",
        expectedStdout: "4 -> -4\n-6 -> 6\n",
        description: "Cambio de signo",
      },
      {
        visible: false,
        stdin: "2\nRESTA 10\nMULT 3\n10 2\n",
        expectedStdout: "10 -> 0\n2 -> -24\n",
        description: "El orden importa",
      },
      {
        visible: false,
        stdin: "0\n7\n",
        expectedStdout: "7 -> 7\n",
        description: "Sin operaciones: identidad",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
