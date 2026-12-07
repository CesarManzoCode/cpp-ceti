import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "seg-validar-correo",
    title: "Correo institucional",
    description: "Canonicaliza y valida correos del dominio del plantel con lista blanca.",
    prompt: `## Sólo correos @ceti.mx

Lee \`n\` y después \`n\` correos. Canonicaliza cada uno con \`Trim()\` y \`ToLowerInvariant()\`. Es **válido** si cumple todo:

- contiene exactamente un \`@\`;
- termina en \`@ceti.mx\`;
- la parte antes del \`@\` no está vacía y sólo tiene \`a\`–\`z\`, \`0\`–\`9\` o \`.\`.

**Salida:** \`VALIDO: <canon>\` o \`INVALIDO: <canon>\` por cada correo.`,
    starterCode: `using System;

class Program
{
    static bool EsValido(string s)
    {
        // TODO
        return false;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string canon = Console.ReadLine().Trim().ToLowerInvariant();
            Console.WriteLine((EsValido(canon) ? "VALIDO: " : "INVALIDO: ") + canon);
        }
    }
}`,
    solutionCode: `using System;

class Program
{
    static bool EsValido(string s)
    {
        int arrobas = 0;
        foreach (char c in s)
        {
            if (c == '@') arrobas++;
        }
        if (arrobas != 1) return false;

        string dominio = "@ceti.mx";
        if (!s.EndsWith(dominio, StringComparison.Ordinal)) return false;

        string local = s.Substring(0, s.Length - dominio.Length);
        if (local.Length == 0) return false;
        foreach (char c in local)
        {
            bool permitido = (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9') || c == '.';
            if (!permitido) return false;
        }
        return true;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string canon = Console.ReadLine().Trim().ToLowerInvariant();
            Console.WriteLine((EsValido(canon) ? "VALIDO: " : "INVALIDO: ") + canon);
        }
    }
}`,
    hints: [
      "¿Cómo obtienes la parte local si ya sabes que el texto termina en `@ceti.mx`?",
      "`s.Substring(0, s.Length - 8)` quita los 8 caracteres del dominio.",
      "Usa `EndsWith(..., StringComparison.Ordinal)` para comparar carácter por carácter.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: "3\nAna.Lopez@CETI.mx\nluis@gmail.com\n@ceti.mx\n",
        expectedStdout: "VALIDO: ana.lopez@ceti.mx\nINVALIDO: luis@gmail.com\nINVALIDO: @ceti.mx\n",
        visible: true,
        description: "Mayúsculas, otro dominio y parte local vacía",
      },
      {
        stdin: "3\n  pepe99@ceti.mx\nmal@@ceti.mx\nx<y@ceti.mx\n",
        expectedStdout: "VALIDO: pepe99@ceti.mx\nINVALIDO: mal@@ceti.mx\nINVALIDO: x<y@ceti.mx\n",
        visible: false,
        description: "Espacios, doble arroba y carácter no permitido",
      },
      {
        stdin: "2\na@ceti.mx.evil.com\nb@ceti.mx\n",
        expectedStdout: "INVALIDO: a@ceti.mx.evil.com\nVALIDO: b@ceti.mx\n",
        visible: false,
        description: "Dominio que sólo empieza parecido",
      },
    ],
  },
  {
    slug: "seg-rango-calificaciones",
    title: "Calificaciones válidas",
    description: "Descarta capturas inválidas sin que el programa se caiga y promedia las válidas.",
    prompt: `## Promedio sólo con datos válidos

Lee \`n\` y después \`n\` líneas de texto. Una calificación es válida si es un entero entre 0 y 100.

**Salida:**

\`\`\`
Validas: <v>, Invalidas: <i>
Promedio: <promedio>
\`\`\`

El promedio es de las válidas, con dos decimales (\`ToString("F2", CultureInfo.InvariantCulture)\`). Si no hay válidas imprime \`Promedio: N/A\`.`,
    starterCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int validas = 0, invalidas = 0, suma = 0;
        for (int k = 0; k < n; k++)
        {
            string texto = Console.ReadLine();
            // TODO: TryParse y rango
        }
        // TODO: imprime
    }
}`,
    solutionCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int validas = 0, invalidas = 0, suma = 0;
        for (int k = 0; k < n; k++)
        {
            string texto = Console.ReadLine() ?? "";
            int valor;
            if (int.TryParse(texto, out valor) && valor >= 0 && valor <= 100)
            {
                validas++;
                suma += valor;
            }
            else
            {
                invalidas++;
            }
        }
        Console.WriteLine("Validas: " + validas + ", Invalidas: " + invalidas);
        if (validas == 0)
        {
            Console.WriteLine("Promedio: N/A");
        }
        else
        {
            double promedio = (double)suma / validas;
            Console.WriteLine("Promedio: " + promedio.ToString("F2", CultureInfo.InvariantCulture));
        }
    }
}`,
    hints: [
      "¿Qué pasa si divides entre cero válidas?",
      "Convierte a `double` antes de dividir para no perder decimales.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "5\n90\n85\n101\nabc\n70\n",
        expectedStdout: "Validas: 3, Invalidas: 2\nPromedio: 81.67\n",
        visible: true,
        description: "Fuera de rango y texto",
      },
      {
        stdin: "3\n-1\n\n100\n",
        expectedStdout: "Validas: 1, Invalidas: 2\nPromedio: 100.00\n",
        visible: false,
        description: "Negativo y línea vacía",
      },
      {
        stdin: "2\nx\n999\n",
        expectedStdout: "Validas: 0, Invalidas: 2\nPromedio: N/A\n",
        visible: false,
        description: "Ninguna válida",
      },
    ],
  },
  {
    slug: "seg-telefono-canonico",
    title: "Teléfono canónico",
    description: "Lleva teléfonos escritos de muchas formas a 10 dígitos antes de validarlos.",
    prompt: `## Diez dígitos, una sola forma

Lee \`n\` y después \`n\` teléfonos. Canonicaliza cada uno:

1. Quita espacios, guiones \`-\` y paréntesis \`(\` \`)\`.
2. Si el resultado empieza con \`+52\`, quita esos tres caracteres.

Después valida: debe tener **exactamente 10 caracteres** y **todos** deben ser dígitos.

**Salida:** \`VALIDO: <canon>\` o \`INVALIDO\`.`,
    starterCode: `using System;
using System.Text;

class Program
{
    static string Canonizar(string s)
    {
        // TODO
        return s;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string canon = Canonizar(Console.ReadLine());
            // TODO: valida e imprime
        }
    }
}`,
    solutionCode: `using System;
using System.Text;

class Program
{
    static string Canonizar(string s)
    {
        StringBuilder sb = new StringBuilder();
        foreach (char c in s)
        {
            if (c == ' ' || c == '-' || c == '(' || c == ')') continue;
            sb.Append(c);
        }
        string r = sb.ToString();
        if (r.StartsWith("+52", StringComparison.Ordinal)) r = r.Substring(3);
        return r;
    }

    static bool EsValido(string s)
    {
        if (s.Length != 10) return false;
        foreach (char c in s)
        {
            if (c < '0' || c > '9') return false;
        }
        return true;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string canon = Canonizar(Console.ReadLine());
            Console.WriteLine(EsValido(canon) ? "VALIDO: " + canon : "INVALIDO");
        }
    }
}`,
    hints: [
      "¿Qué haces primero: quitar separadores o quitar el `+52`?",
      "Un `StringBuilder` te deja copiar sólo los caracteres que no son separadores.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: "3\n33 1234 5678\n+52 (33) 1234-5678\n12345\n",
        expectedStdout: "VALIDO: 3312345678\nVALIDO: 3312345678\nINVALIDO\n",
        visible: true,
        description: "Dos formas del mismo número y uno corto",
      },
      {
        stdin: "2\n33-1234-567a\n+1 3312345678\n",
        expectedStdout: "INVALIDO\nINVALIDO\n",
        visible: false,
        description: "Letra y lada de otro país",
      },
      {
        stdin: "1\n(55)55555555\n",
        expectedStdout: "VALIDO: 5555555555\n",
        visible: false,
        description: "Paréntesis sin espacios",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
