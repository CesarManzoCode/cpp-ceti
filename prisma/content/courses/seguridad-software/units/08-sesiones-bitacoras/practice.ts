import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "seg-token-recuperacion",
    title: "Token de recuperación de un solo uso",
    description: "Acepta un token de recuperación sólo una vez y sólo dentro de su vigencia.",
    prompt: `## Recuperar contraseña

Lee \`n\` y después \`n\` comandos (los minutos no decrecen):

- \`EMITIR token minuto\` → registra el token e imprime \`EMITIDO\`.
- \`USAR token minuto\`, revisando en este orden:
  1. no existe → \`DESCONOCIDO\`
  2. ya se usó → \`YA USADO\`
  3. \`minuto - emitido > 10\` → \`EXPIRADO\`
  4. si no → márcalo como usado e imprime \`ACEPTADO\``,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, int> emitidos = new Dictionary<string, int>();
        HashSet<string> usados = new HashSet<string>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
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
        Dictionary<string, int> emitidos = new Dictionary<string, int>();
        HashSet<string> usados = new HashSet<string>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string token = p[1];
            int minuto = int.Parse(p[2]);

            if (p[0] == "EMITIR")
            {
                emitidos[token] = minuto;
                Console.WriteLine("EMITIDO");
            }
            else if (!emitidos.ContainsKey(token)) Console.WriteLine("DESCONOCIDO");
            else if (usados.Contains(token)) Console.WriteLine("YA USADO");
            else if (minuto - emitidos[token] > 10) Console.WriteLine("EXPIRADO");
            else
            {
                usados.Add(token);
                Console.WriteLine("ACEPTADO");
            }
        }
    }
}`,
    hints: [
      "¿Qué estructura recuerda los tokens que ya se usaron?",
      "Un `HashSet<string>` de usados, además del diccionario de emisión.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: "4\nEMITIR r1 0\nUSAR r1 5\nUSAR r1 6\nUSAR r2 6\n",
        expectedStdout: "EMITIDO\nACEPTADO\nYA USADO\nDESCONOCIDO\n",
        visible: true,
        description: "Uso, reutilización y token inexistente",
      },
      {
        stdin: "3\nEMITIR q 10\nUSAR q 21\nUSAR q 22\n",
        expectedStdout: "EMITIDO\nEXPIRADO\nEXPIRADO\n",
        visible: false,
        description: "Un minuto después del límite",
      },
      {
        stdin: "3\nEMITIR a 0\nEMITIR b 1\nUSAR b 11\n",
        expectedStdout: "EMITIDO\nEMITIDO\nACEPTADO\n",
        visible: false,
        description: "Justo en el límite de 10 minutos",
      },
    ],
  },
  {
    slug: "seg-enmascarar-datos",
    title: "Enmascarar datos personales",
    description: "Aplica la regla de enmascarado correcta según el tipo de dato.",
    prompt: `## Datos personales en reportes

Lee \`n\` y después \`n\` líneas \`TIPO valor\`. Imprime \`TIPO valorEnmascarado\`:

- \`TELEFONO\` → asteriscos excepto los últimos 2 caracteres; si mide 2 o menos, todo asteriscos.
- \`CURP\` → los primeros 4 caracteres y asteriscos en el resto; si mide 4 o menos, todo asteriscos.
- \`CORREO\` → primer carácter + \`***\` + desde la \`@\` (si no hay \`@\` o está al inicio, \`[REDACTADO]\`).
- cualquier otro tipo → \`[REDACTADO]\`.`,
    starterCode: `using System;

class Program
{
    static string Enmascarar(string tipo, string valor)
    {
        // TODO
        return "[REDACTADO]";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            Console.WriteLine(p[0] + " " + Enmascarar(p[0], p[1]));
        }
    }
}`,
    solutionCode: `using System;

class Program
{
    static string Enmascarar(string tipo, string valor)
    {
        if (tipo == "TELEFONO")
        {
            if (valor.Length <= 2) return new string('*', valor.Length);
            return new string('*', valor.Length - 2) + valor.Substring(valor.Length - 2);
        }
        if (tipo == "CURP")
        {
            if (valor.Length <= 4) return new string('*', valor.Length);
            return valor.Substring(0, 4) + new string('*', valor.Length - 4);
        }
        if (tipo == "CORREO")
        {
            int arroba = valor.IndexOf('@');
            if (arroba <= 0) return "[REDACTADO]";
            return valor[0] + "***" + valor.Substring(arroba);
        }
        return "[REDACTADO]";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            Console.WriteLine(p[0] + " " + Enmascarar(p[0], p[1]));
        }
    }
}`,
    hints: [
      "¿Qué cambia entre enmascarar un teléfono y una CURP?",
      "En el teléfono se ven los últimos caracteres; en la CURP, los primeros.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "3\nTELEFONO 3312345678\nCORREO ana.lopez@ceti.mx\nCURP LOMA050101HJCPRN09\n",
        expectedStdout: "TELEFONO ********78\nCORREO a***@ceti.mx\nCURP LOMA**************\n",
        visible: true,
        description: "Teléfono, correo y CURP",
      },
      {
        stdin: "2\nTELEFONO 12\nSECRETO xyz\n",
        expectedStdout: "TELEFONO **\nSECRETO [REDACTADO]\n",
        visible: false,
        description: "Teléfono corto y tipo desconocido",
      },
      {
        stdin: "1\nCORREO z@x.com\n",
        expectedStdout: "CORREO z***@x.com\n",
        visible: false,
        description: "Correo con parte local de un carácter",
      },
    ],
  },
  {
    slug: "seg-detector-fuerza-bruta",
    title: "Detector de fuerza bruta",
    description: "Analiza la bitácora de accesos y alerta cuando una IP acumula fallos en poco tiempo.",
    prompt: `## Alertas por IP

Lee \`n\` y después \`n\` eventos \`minuto ip resultado\` (\`OK\` o \`FALLO\`; los minutos no decrecen).

Por cada \`FALLO\`, guarda el minuto en la lista de esa IP y descarta los fallos con \`minuto <= actual - 10\` (fuera de la ventana de 10 minutos). Si la lista queda con **3 o más** fallos y esa IP todavía no tenía alerta, imprime \`ALERTA: <ip> en minuto <actual>\` (una sola alerta por IP).

Al final imprime \`Total alertas: <k>\`.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, List<int>> fallos = new Dictionary<string, List<int>>();
        HashSet<string> alertadas = new HashSet<string>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            int minuto = int.Parse(p[0]);
            string ip = p[1];
            // TODO
        }
        Console.WriteLine("Total alertas: " + alertadas.Count);
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, List<int>> fallos = new Dictionary<string, List<int>>();
        HashSet<string> alertadas = new HashSet<string>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            int minuto = int.Parse(p[0]);
            string ip = p[1];
            if (p[2] != "FALLO") continue;

            if (!fallos.ContainsKey(ip)) fallos[ip] = new List<int>();
            List<int> lista = fallos[ip];
            lista.Add(minuto);
            lista.RemoveAll(m => m <= minuto - 10);

            if (lista.Count >= 3 && !alertadas.Contains(ip))
            {
                alertadas.Add(ip);
                Console.WriteLine("ALERTA: " + ip + " en minuto " + minuto);
            }
        }
        Console.WriteLine("Total alertas: " + alertadas.Count);
    }
}`,
    hints: [
      "¿Qué método de `List<int>` borra todos los elementos que cumplen una condición?",
      "`lista.RemoveAll(m => m <= minuto - 10)` deja sólo la ventana reciente.",
    ],
    difficulty: "hard",
    xpReward: 32,
    testCases: [
      {
        stdin: "5\n1 10.0.0.5 FALLO\n2 10.0.0.5 FALLO\n3 10.0.0.9 FALLO\n4 10.0.0.5 FALLO\n5 10.0.0.5 OK\n",
        expectedStdout: "ALERTA: 10.0.0.5 en minuto 4\nTotal alertas: 1\n",
        visible: true,
        description: "Tres fallos rápidos",
      },
      {
        stdin: "4\n0 1.1.1.1 FALLO\n5 1.1.1.1 FALLO\n10 1.1.1.1 FALLO\n11 1.1.1.1 FALLO\n",
        expectedStdout: "ALERTA: 1.1.1.1 en minuto 11\nTotal alertas: 1\n",
        visible: false,
        description: "El fallo del minuto 0 sale de la ventana",
      },
      {
        stdin: "3\n1 a FALLO\n2 b FALLO\n3 a OK\n",
        expectedStdout: "Total alertas: 0\n",
        visible: false,
        description: "Sin alertas",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
