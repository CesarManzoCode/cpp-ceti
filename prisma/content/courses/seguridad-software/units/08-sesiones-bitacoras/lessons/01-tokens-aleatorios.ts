import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "tokens-aleatorios",
  title: "Tokens de sesión aleatorios",
  description:
    "Genera identificadores de sesión impredecibles con un generador criptográfico y suficiente longitud.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Un token es una llave temporal

Tras iniciar sesión, el servidor entrega un **token** y lo recibe en cada petición. Quien tenga el token **es** el usuario, así que debe ser imposible de adivinar:

- **No** uses números consecutivos (\`sesion=1043\` → prueba \`1044\`).
- **No** uses la hora, el nombre o \`System.Random\`: su secuencia es predecible.
- **Sí** usa un generador criptográfico: \`RandomNumberGenerator\`.
- Usa al menos **128 bits** (16 bytes); 32 bytes es común.

Como los bytes no son texto, se representan en hexadecimal (2 caracteres por byte).`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Security.Cryptography;

class Program
{
    static string NuevoToken(int bytes)
    {
        byte[] datos = new byte[bytes];
        using (RandomNumberGenerator rng = RandomNumberGenerator.Create())
        {
            rng.GetBytes(datos);
        }
        return BitConverter.ToString(datos).Replace("-", "");
    }

    static void Main()
    {
        string a = NuevoToken(32);
        string b = NuevoToken(32);
        Console.WriteLine("Longitud: " + a.Length);
        Console.WriteLine("Distintos: " + (a != b ? "SI" : "NO"));
    }
}`,
      explanation:
        "El token cambia en cada ejecución, así que no se imprime: se imprimen propiedades verificables. 32 bytes dan 64 caracteres hexadecimales.",
      runnable: true,
      expectedOutput: `Longitud: 64
Distintos: SI`,
    },
    {
      type: "quiz",
      question: "¿Por qué no se debe usar `new Random()` para generar tokens de sesión?",
      options: [
        "Porque es muy lento",
        "Porque su secuencia es predecible: con algunos valores observados se pueden calcular los siguientes",
        "Porque sólo genera números pares",
        "Porque no existe en C#",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Es rápido; ése no es el problema.",
        "",
        "Genera cualquier número en el rango pedido.",
        "Existe, pero está pensado para simulaciones y juegos, no para seguridad.",
      ],
      explanation: "`Random` está diseñado para ser reproducible; un token necesita ser impredecible.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la creación del generador criptográfico y el llenado del arreglo.",
      template: `using (RandomNumberGenerator rng = RandomNumberGenerator.{{0}}())
{
    rng.{{1}}(datos);
}`,
      blanks: [{ answer: "Create" }, { answer: "GetBytes" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Generador de tokens

Implementa la clase \`GeneradorTokens\`: su constructor recibe el número de bytes y \`Nuevo()\` regresa un token hexadecimal generado con \`RandomNumberGenerator\`.

**Entrada:** una línea \`n bytes\`.

- Si \`bytes\` es menor que 16: imprime \`RECHAZADO: minimo 16 bytes\` y termina.
- Si no, genera \`n\` tokens y cuenta cuántos son distintos (con un \`HashSet\`).

**Salida:**

\`\`\`
Longitud: <caracteres de cada token>
Distintos: <k> de <n>
\`\`\`

No imprimas los tokens: cambian en cada ejecución.`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Security.Cryptography;

class GeneradorTokens
{
    private int bytes;

    public GeneradorTokens(int bytes)
    {
        this.bytes = bytes;
    }

    public string Nuevo()
    {
        // TODO: bytes aleatorios criptograficos en hexadecimal
        return "";
    }
}

class Program
{
    static void Main()
    {
        string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int n = int.Parse(p[0]);
        int bytes = int.Parse(p[1]);
        // TODO
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Security.Cryptography;

class GeneradorTokens
{
    private int bytes;

    public GeneradorTokens(int bytes)
    {
        this.bytes = bytes;
    }

    public string Nuevo()
    {
        byte[] datos = new byte[bytes];
        using (RandomNumberGenerator rng = RandomNumberGenerator.Create())
        {
            rng.GetBytes(datos);
        }
        return BitConverter.ToString(datos).Replace("-", "");
    }
}

class Program
{
    static void Main()
    {
        string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int n = int.Parse(p[0]);
        int bytes = int.Parse(p[1]);
        if (bytes < 16)
        {
            Console.WriteLine("RECHAZADO: minimo 16 bytes");
            return;
        }

        GeneradorTokens generador = new GeneradorTokens(bytes);
        HashSet<string> distintos = new HashSet<string>();
        int longitud = 0;
        for (int i = 0; i < n; i++)
        {
            string token = generador.Nuevo();
            longitud = token.Length;
            distintos.Add(token);
        }
        Console.WriteLine("Longitud: " + longitud);
        Console.WriteLine("Distintos: " + distintos.Count + " de " + n);
    }
}`,
        hints: [
          "¿Cuántos caracteres hexadecimales produce cada byte?",
          "Dos: por eso 16 bytes dan 32 caracteres.",
          "`HashSet.Add` ignora repetidos; `Count` dice cuántos distintos hubo.",
        ],
        difficulty: "medium",
        xpReward: 28,
        structure: {
          classes: [
            {
              name: "GeneradorTokens",
              constructors: [{ paramCount: 1 }],
              methods: [{ name: "Nuevo", returnType: "string", paramCount: 0 }],
              requiresConstructs: ["RandomNumberGenerator"],
            },
          ],
        },
        testCases: [
          {
            stdin: "3 32\n",
            expectedStdout: "Longitud: 64\nDistintos: 3 de 3\n",
            visible: true,
            description: "Tres tokens de 32 bytes",
          },
          {
            stdin: "5 16\n",
            expectedStdout: "Longitud: 32\nDistintos: 5 de 5\n",
            visible: false,
            description: "Mínimo aceptable",
          },
          {
            stdin: "2 8\n",
            expectedStdout: "RECHAZADO: minimo 16 bytes\n",
            visible: false,
            description: "Demasiado corto",
          },
        ],
      },
    },
  ],
});
