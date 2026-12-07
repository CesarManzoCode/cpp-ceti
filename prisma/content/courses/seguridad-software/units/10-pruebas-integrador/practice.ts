import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "seg-fuzz-longitudes",
    title: "Generador de longitudes límite",
    description: "Genera automáticamente los casos de borde para un campo con longitud mínima y máxima.",
    prompt: `## Casos de borde automáticos

Un campo acepta textos con longitud entre \`min\` y \`max\` (inclusive). Lee una línea \`min max\`.

Genera las longitudes candidatas en este orden: \`min-1\`, \`min\`, \`max\`, \`max+1\`. Omite las negativas y las repetidas (si ya apareció antes).

Para cada longitud \`L\` que quede, construye un texto de \`L\` letras \`a\`, valídalo y escribe \`longitud <L>: VALIDA\` o \`longitud <L>: INVALIDA\`.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static int min, max;

    static bool Valida(string s)
    {
        return s.Length >= min && s.Length <= max;
    }

    static void Main()
    {
        string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        min = int.Parse(p[0]);
        max = int.Parse(p[1]);
        int[] candidatas = { min - 1, min, max, max + 1 };
        List<int> vistas = new List<int>();
        // TODO
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static int min, max;

    static bool Valida(string s)
    {
        return s.Length >= min && s.Length <= max;
    }

    static void Main()
    {
        string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        min = int.Parse(p[0]);
        max = int.Parse(p[1]);
        int[] candidatas = { min - 1, min, max, max + 1 };
        List<int> vistas = new List<int>();
        foreach (int largo in candidatas)
        {
            if (largo < 0 || vistas.Contains(largo)) continue;
            vistas.Add(largo);
            string texto = new string('a', largo);
            Console.WriteLine("longitud " + largo + ": " + (Valida(texto) ? "VALIDA" : "INVALIDA"));
        }
    }
}`,
    hints: [
      "¿Qué pasa con las candidatas cuando `min` y `max` son iguales?",
      "Salen repetidas: guarda las que ya probaste en una lista y sáltate las repetidas.",
      "`new string('a', largo)` construye el texto de prueba.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: "3 16\n",
        expectedStdout: "longitud 2: INVALIDA\nlongitud 3: VALIDA\nlongitud 16: VALIDA\nlongitud 17: INVALIDA\n",
        visible: true,
        description: "Usuario de 3 a 16 caracteres",
      },
      {
        stdin: "0 5\n",
        expectedStdout: "longitud 0: VALIDA\nlongitud 5: VALIDA\nlongitud 6: INVALIDA\n",
        visible: false,
        description: "Mínimo cero: no hay longitud negativa",
      },
      {
        stdin: "8 8\n",
        expectedStdout: "longitud 7: INVALIDA\nlongitud 8: VALIDA\nlongitud 9: INVALIDA\n",
        visible: false,
        description: "Longitud exacta: sin repetidos",
      },
    ],
  },
  {
    slug: "seg-casos-abuso-cupones",
    title: "Cupones contra casos de abuso",
    description: "Aplica cupones de descuento de la cafetería resistiendo los abusos más comunes.",
    prompt: `## Cupones de la cafetería

Lee \`n\` cupones: \`CODIGO descuento minutoExpira\`. Después \`m\` usos: \`usuario codigo total minuto\`.

Compara los códigos en **mayúsculas** (\`ToUpperInvariant\`), así \`bienvenida\` y \`BIENVENIDA\` son el mismo cupón. Para cada uso, en este orden:

1. Código desconocido → \`<usuario>: NO EXISTE\`
2. \`minuto\` mayor que \`minutoExpira\` → \`<usuario>: EXPIRADO\` (no cuenta como usado)
3. Ese usuario ya usó ese cupón → \`<usuario>: YA USADO\`
4. Si no → \`<usuario>: <total> -> <total - descuento>\` (nunca menor que 0) y el cupón queda usado por ese usuario.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, int> descuento = new Dictionary<string, int>();
        Dictionary<string, int> expira = new Dictionary<string, int>();
        HashSet<string> usados = new HashSet<string>();

        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string codigo = p[0].ToUpperInvariant();
            descuento[codigo] = int.Parse(p[1]);
            expira[codigo] = int.Parse(p[2]);
        }

        int m = int.Parse(Console.ReadLine());
        for (int k = 0; k < m; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO
        }
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, int> descuento = new Dictionary<string, int>();
        Dictionary<string, int> expira = new Dictionary<string, int>();
        HashSet<string> usados = new HashSet<string>();

        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string codigo = p[0].ToUpperInvariant();
            descuento[codigo] = int.Parse(p[1]);
            expira[codigo] = int.Parse(p[2]);
        }

        int m = int.Parse(Console.ReadLine());
        for (int k = 0; k < m; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string usuario = p[0];
            string codigo = p[1].ToUpperInvariant();
            int total = int.Parse(p[2]);
            int minuto = int.Parse(p[3]);

            if (!descuento.ContainsKey(codigo))
            {
                Console.WriteLine(usuario + ": NO EXISTE");
                continue;
            }
            if (minuto > expira[codigo])
            {
                Console.WriteLine(usuario + ": EXPIRADO");
                continue;
            }
            string llave = usuario + "|" + codigo;
            if (usados.Contains(llave))
            {
                Console.WriteLine(usuario + ": YA USADO");
                continue;
            }
            usados.Add(llave);
            int final = Math.Max(0, total - descuento[codigo]);
            Console.WriteLine(usuario + ": " + total + " -> " + final);
        }
    }
}`,
    hints: [
      "¿Qué pasaría si comparas `bienvenida` contra `BIENVENIDA` sin normalizar?",
      "El mismo cupón se podría usar dos veces cambiando mayúsculas: canonicaliza antes de buscar.",
      "Guarda `usuario + \"|\" + codigo` en un `HashSet` para recordar los usos.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: "2\nBIENVENIDA 50 100\nVERANO 30 10\n4\nana BIENVENIDA 200 5\nana bienvenida 200 6\nluis VERANO 100 20\nluis BIENVENIDA 30 7\n",
        expectedStdout: "ana: 200 -> 150\nana: YA USADO\nluis: EXPIRADO\nluis: 30 -> 0\n",
        visible: true,
        description: "Reúso con minúsculas, expirado y total negativo",
      },
      {
        stdin: "1\nX 10 0\n2\na X 100 0\nb Y 100 0\n",
        expectedStdout: "a: 100 -> 90\nb: NO EXISTE\n",
        visible: false,
        description: "Minuto exacto de expiración y código inventado",
      },
      {
        stdin: "1\nZ 5 50\n3\na Z 10 51\na Z 10 50\na Z 10 50\n",
        expectedStdout: "a: EXPIRADO\na: 10 -> 5\na: YA USADO\n",
        visible: false,
        description: "Un intento expirado no consume el cupón",
      },
    ],
  },
  {
    slug: "seg-regresion-traversal",
    title: "Regresión de path traversal",
    description: "Corre una suite de regresión contra el normalizador de rutas y reporta qué casos fallan.",
    prompt: `## Suite de regresión de rutas

Usa el mismo normalizador de la lección de path traversal:

- Si la ruta empieza con \`/\` → \`BLOQUEADO\`.
- Recorre los segmentos separados por \`/\`: ignora \`""\` y \`.\`; con \`..\` quita el último, pero si no hay ninguno → \`BLOQUEADO\`; cualquier otro se agrega.
- Si al final no quedó ningún segmento → \`BLOQUEADO\`. Si no → \`PERMITIDO\`.

**Entrada:** \`n\` y después \`n\` líneas \`ruta ESPERADO\` (\`ESPERADO\` es \`PERMITIDO\` o \`BLOQUEADO\`).

**Salida:** por cada caso \`i\` (desde 1): \`Caso <i>: PASA\` si el normalizador da lo esperado, o \`Caso <i>: FALLA\` si no. Al final: \`Resultado: <pasan>/<n>\`.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static string Resolver(string ruta)
    {
        // TODO: regresa "PERMITIDO" o "BLOQUEADO"
        return "PERMITIDO";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int pasan = 0;
        for (int i = 1; i <= n; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO
        }
        Console.WriteLine("Resultado: " + pasan + "/" + n);
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static string Resolver(string ruta)
    {
        if (ruta.StartsWith("/", StringComparison.Ordinal)) return "BLOQUEADO";
        List<string> pila = new List<string>();
        foreach (string s in ruta.Split('/'))
        {
            if (s == "" || s == ".") continue;
            if (s == "..")
            {
                if (pila.Count == 0) return "BLOQUEADO";
                pila.RemoveAt(pila.Count - 1);
            }
            else
            {
                pila.Add(s);
            }
        }
        return pila.Count == 0 ? "BLOQUEADO" : "PERMITIDO";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int pasan = 0;
        for (int i = 1; i <= n; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            if (Resolver(p[0]) == p[1])
            {
                pasan++;
                Console.WriteLine("Caso " + i + ": PASA");
            }
            else
            {
                Console.WriteLine("Caso " + i + ": FALLA");
            }
        }
        Console.WriteLine("Resultado: " + pasan + "/" + n);
    }
}`,
    hints: [
      "¿Qué regresa el normalizador para `a/../../b`, que sube dos niveles después de bajar uno?",
      "`BLOQUEADO`: el segundo `..` encuentra la pila vacía. Si el caso esperaba `PERMITIDO`, la prueba falla.",
      "Separa la línea en dos partes: `p[0]` es la ruta y `p[1]` lo esperado.",
    ],
    difficulty: "medium",
    xpReward: 26,
    testCases: [
      {
        stdin: "3\ndocs/a.txt PERMITIDO\n../x BLOQUEADO\n/etc/passwd BLOQUEADO\n",
        expectedStdout: "Caso 1: PASA\nCaso 2: PASA\nCaso 3: PASA\nResultado: 3/3\n",
        visible: true,
        description: "Ruta normal, escape y absoluta",
      },
      {
        stdin: "3\na/../../b PERMITIDO\na/./b/.. PERMITIDO\n. PERMITIDO\n",
        expectedStdout: "Caso 1: FALLA\nCaso 2: PASA\nCaso 3: FALLA\nResultado: 1/3\n",
        visible: false,
        description: "Expectativas equivocadas",
      },
      {
        stdin: "1\nx//y BLOQUEADO\n",
        expectedStdout: "Caso 1: FALLA\nResultado: 0/1\n",
        visible: false,
        description: "Doble barra se normaliza",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
