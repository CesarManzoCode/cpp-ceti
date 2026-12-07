import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "seg-lista-filtradas",
    title: "Contraseñas filtradas",
    description: "Compara candidatas contra una lista de filtraciones recibida como entrada.",
    prompt: `## Lista de filtraciones

Lee \`n\` y después \`n\` contraseñas filtradas. Luego lee \`m\` y \`m\` candidatas. Para cada candidata, en este orden:

1. Menos de 10 caracteres → \`RECHAZADA: corta\`
2. Aparece exactamente en la lista → \`RECHAZADA: filtrada\`
3. Si no → \`OK\``,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        HashSet<string> filtradas = new HashSet<string>();
        int n = int.Parse(Console.ReadLine());
        // TODO: llena el conjunto, lee las candidatas y decide
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        HashSet<string> filtradas = new HashSet<string>();
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            filtradas.Add(Console.ReadLine());
        }

        int m = int.Parse(Console.ReadLine());
        for (int i = 0; i < m; i++)
        {
            string candidata = Console.ReadLine();
            if (candidata.Length < 10) Console.WriteLine("RECHAZADA: corta");
            else if (filtradas.Contains(candidata)) Console.WriteLine("RECHAZADA: filtrada");
            else Console.WriteLine("OK");
        }
    }
}`,
    hints: [
      "¿Qué colección busca en tiempo constante sin importar cuántas filtradas haya?",
      "Un `HashSet<string>` con `Contains`.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: "2\nqwerty123456\niloveyou2020\n3\nqwerty123456\nabc\nmi perro firulais\n",
        expectedStdout: "RECHAZADA: filtrada\nRECHAZADA: corta\nOK\n",
        visible: true,
        description: "Filtrada, corta y aceptada",
      },
      {
        stdin: "1\nsecreto12345\n2\nsecreto1234\nsecreto12345\n",
        expectedStdout: "OK\nRECHAZADA: filtrada\n",
        visible: false,
        description: "Coincidencia exacta",
      },
      {
        stdin: "0\n2\n123456789\n1234567890\n",
        expectedStdout: "RECHAZADA: corta\nOK\n",
        visible: false,
        description: "Lista vacía y frontera de 10",
      },
    ],
  },
  {
    slug: "seg-verificar-hash",
    title: "Verificador con hash y tiempo constante",
    description: "Combina hash con sal y comparación en tiempo constante.",
    prompt: `## Verificador

Implementa la clase \`Verificador\` que recibe \`clave\` y \`sal\` en su constructor, guarda **sólo** la sal y el hash SHA-256 de \`sal + clave\` en hexadecimal, y ofrece \`Verificar(intento)\`, que recalcula el hash del intento y lo compara **en tiempo constante** (recorriendo todos los caracteres).

**Entrada:** una línea \`clave sal\`; luego \`n\`; luego \`n\` intentos.

**Salida:** \`Hex: <longitud del hash guardado>\` y, por intento, \`VALIDO\` o \`INVALIDO\`.`,
    starterCode: `using System;
using System.Security.Cryptography;
using System.Text;

class Verificador
{
    private string sal;
    private string hash;

    public Verificador(string clave, string sal)
    {
        // TODO
    }

    public int LongitudHash()
    {
        return hash.Length;
    }

    public bool Verificar(string intento)
    {
        // TODO
        return false;
    }
}

class Program
{
    static void Main()
    {
        string[] r = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        Verificador v = new Verificador(r[0], r[1]);
        Console.WriteLine("Hex: " + v.LongitudHash());
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            Console.WriteLine(v.Verificar(Console.ReadLine()) ? "VALIDO" : "INVALIDO");
        }
    }
}`,
    solutionCode: `using System;
using System.Security.Cryptography;
using System.Text;

class Verificador
{
    private string sal;
    private string hash;

    public Verificador(string clave, string sal)
    {
        this.sal = sal;
        hash = Calcular(sal, clave);
    }

    private static string Calcular(string sal, string clave)
    {
        using (SHA256 sha = SHA256.Create())
        {
            return BitConverter.ToString(sha.ComputeHash(Encoding.UTF8.GetBytes(sal + clave))).Replace("-", "");
        }
    }

    public int LongitudHash()
    {
        return hash.Length;
    }

    public bool Verificar(string intento)
    {
        string calculado = Calcular(sal, intento);
        if (calculado.Length != hash.Length) return false;
        int diferencia = 0;
        for (int i = 0; i < hash.Length; i++)
        {
            diferencia |= calculado[i] ^ hash[i];
        }
        return diferencia == 0;
    }
}

class Program
{
    static void Main()
    {
        string[] r = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        Verificador v = new Verificador(r[0], r[1]);
        Console.WriteLine("Hex: " + v.LongitudHash());
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            Console.WriteLine(v.Verificar(Console.ReadLine()) ? "VALIDO" : "INVALIDO");
        }
    }
}`,
    hints: [
      "¿Qué se guarda en el objeto: la clave o su hash?",
      "Calcula el hash en el constructor y descarta la clave.",
      "La comparación acumula `diferencia |= a[i] ^ b[i]` sin salir antes.",
    ],
    difficulty: "medium",
    xpReward: 30,
    structure: {
      classes: [
        {
          name: "Verificador",
          constructors: [{ paramCount: 2 }],
          methods: [{ name: "Verificar", returnType: "bool", paramCount: 1 }],
          requiresConstructs: ["SHA256"],
        },
      ],
    },
    testCases: [
      {
        stdin: "gatito99 abc\n2\ngatito99\nGatito99\n",
        expectedStdout: "Hex: 64\nVALIDO\nINVALIDO\n",
        visible: true,
        description: "Correcta y con mayúscula",
      },
      {
        stdin: "x y\n3\nx\nX\ny\n",
        expectedStdout: "Hex: 64\nVALIDO\nINVALIDO\nINVALIDO\n",
        visible: false,
        description: "La sal no es la clave",
      },
      {
        stdin: "largaclave123 s4l\n1\nlargaclave12\n",
        expectedStdout: "Hex: 64\nINVALIDO\n",
        visible: false,
        description: "Un carácter de menos",
      },
    ],
  },
  {
    slug: "seg-bloqueo-temporal",
    title: "Bloqueo temporal",
    description: "Bloquea 15 minutos tras 3 fallos para frenar la fuerza bruta sin bloquear para siempre.",
    prompt: `## 15 minutos de castigo

Lee \`n\` y después \`n\` eventos \`usuario resultado minuto\` (\`OK\` o \`FALLO\`; los minutos no decrecen).

- Si el usuario está bloqueado y \`minuto < bloqueoHasta\`: \`<usuario>: BLOQUEADA hasta <bloqueoHasta>\`.
- \`OK\`: el contador de fallos vuelve a 0 → \`<usuario>: ACCESO\`.
- \`FALLO\`: suma 1. Si llega a 3: \`bloqueoHasta = minuto + 15\`, el contador vuelve a 0 e imprime \`<usuario>: FALLO 3/3, BLOQUEADA hasta <bloqueoHasta>\`. Si no: \`<usuario>: FALLO <k>/3\`.

Cuando \`minuto >= bloqueoHasta\`, el bloqueo ya terminó y el evento se procesa normalmente.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, int> fallos = new Dictionary<string, int>();
        Dictionary<string, int> hasta = new Dictionary<string, int>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string u = p[0];
            string resultado = p[1];
            int minuto = int.Parse(p[2]);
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
        Dictionary<string, int> fallos = new Dictionary<string, int>();
        Dictionary<string, int> hasta = new Dictionary<string, int>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string u = p[0];
            string resultado = p[1];
            int minuto = int.Parse(p[2]);

            if (hasta.ContainsKey(u) && minuto < hasta[u])
            {
                Console.WriteLine(u + ": BLOQUEADA hasta " + hasta[u]);
                continue;
            }
            if (!fallos.ContainsKey(u)) fallos[u] = 0;

            if (resultado == "OK")
            {
                fallos[u] = 0;
                Console.WriteLine(u + ": ACCESO");
            }
            else
            {
                fallos[u]++;
                if (fallos[u] == 3)
                {
                    hasta[u] = minuto + 15;
                    fallos[u] = 0;
                    Console.WriteLine(u + ": FALLO 3/3, BLOQUEADA hasta " + hasta[u]);
                }
                else
                {
                    Console.WriteLine(u + ": FALLO " + fallos[u] + "/3");
                }
            }
        }
    }
}`,
    hints: [
      "¿Qué comparación decide si el bloqueo sigue vigente?",
      "`minuto < hasta[u]`: en el minuto exacto de `hasta` ya se permite.",
    ],
    difficulty: "hard",
    xpReward: 32,
    testCases: [
      {
        stdin: "5\nana FALLO 1\nana FALLO 2\nana FALLO 3\nana OK 10\nana OK 18\n",
        expectedStdout:
          "ana: FALLO 1/3\nana: FALLO 2/3\nana: FALLO 3/3, BLOQUEADA hasta 18\nana: BLOQUEADA hasta 18\nana: ACCESO\n",
        visible: true,
        description: "Bloqueo y fin exacto",
      },
      {
        stdin: "4\nluis FALLO 0\nluis FALLO 5\nluis OK 6\nluis FALLO 7\n",
        expectedStdout: "luis: FALLO 1/3\nluis: FALLO 2/3\nluis: ACCESO\nluis: FALLO 1/3\n",
        visible: false,
        description: "Sin llegar al bloqueo",
      },
      {
        stdin: "5\neva FALLO 1\neva FALLO 1\neva FALLO 2\neva OK 16\neva OK 17\n",
        expectedStdout:
          "eva: FALLO 1/3\neva: FALLO 2/3\neva: FALLO 3/3, BLOQUEADA hasta 17\neva: BLOQUEADA hasta 17\neva: ACCESO\n",
        visible: false,
        description: "Un minuto antes y en el minuto exacto",
      },
    ],
  },
  {
    slug: "seg-totp-ventana",
    title: "Ventanas TOTP",
    description: "Decide si un código de un solo uso sigue vigente según su ventana de 30 segundos.",
    prompt: `## ¿Sigue vigente el código?

Lee \`n\` y después \`n\` líneas \`tGenerado tVerificado\` (segundos, enteros no negativos). La ventana de cada instante es \`t / 30\` (división entera).

El servidor acepta el código si las ventanas difieren **a lo más en 1** (tolerancia por relojes desfasados).

**Salida:** \`ventana <a> vs <b>: ACEPTADO\` o \`ventana <a> vs <b>: EXPIRADO\`.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO
        }
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            int a = int.Parse(p[0]) / 30;
            int b = int.Parse(p[1]) / 30;
            string r = Math.Abs(a - b) <= 1 ? "ACEPTADO" : "EXPIRADO";
            Console.WriteLine("ventana " + a + " vs " + b + ": " + r);
        }
    }
}`,
    hints: [
      "¿Qué operación convierte segundos en número de ventana?",
      "`Math.Abs(a - b) <= 1` cubre el reloj adelantado y el atrasado.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: "3\n0 29\n10 45\n0 60\n",
        expectedStdout: "ventana 0 vs 0: ACEPTADO\nventana 0 vs 1: ACEPTADO\nventana 0 vs 2: EXPIRADO\n",
        visible: true,
        description: "Misma ventana, tolerancia y expirado",
      },
      {
        stdin: "2\n100 89\n59 120\n",
        expectedStdout: "ventana 3 vs 2: ACEPTADO\nventana 1 vs 4: EXPIRADO\n",
        visible: false,
        description: "Reloj atrasado y diferencia grande",
      },
      {
        stdin: "1\n90 150\n",
        expectedStdout: "ventana 3 vs 5: EXPIRADO\n",
        visible: false,
        description: "Dos ventanas de diferencia",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
