import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "hash-con-sal",
  title: "Hash con sal y algoritmo lento",
  description:
    "Guarda contraseñas como hashes con sal única y entiende por qué el algoritmo debe ser lento.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Nunca guardes la contraseña

Un **hash** es una función de un solo sentido: de la contraseña sale una huella fija, pero de la huella no se regresa a la contraseña. Al iniciar sesión se calcula el hash de lo que escribió el usuario y se **compara con el guardado**.

Dos problemas y sus soluciones:

- **Contraseñas iguales dan hashes iguales** y existen tablas precalculadas. Solución: una **sal**, un valor aleatorio distinto por usuario que se mezcla antes de calcular el hash y se guarda junto a él.
- **SHA-256 es demasiado rápido**: una tarjeta gráfica prueba miles de millones de contraseñas por segundo. Solución: un **algoritmo lento a propósito** (PBKDF2, bcrypt, Argon2) que repite el cálculo miles de veces.

En este curso usamos SHA-256 para ver el mecanismo; en producción usa un algoritmo de contraseñas.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Security.Cryptography;
using System.Text;

class Program
{
    static string Hash(string sal, string clave)
    {
        using (SHA256 sha = SHA256.Create())
        {
            byte[] bytes = sha.ComputeHash(Encoding.UTF8.GetBytes(sal + clave));
            return BitConverter.ToString(bytes).Replace("-", "");
        }
    }

    static void Main()
    {
        string a = Hash("x9f2", "tacos");
        string b = Hash("x9f2", "tacos");
        string c = Hash("k7q1", "tacos");
        Console.WriteLine("Longitud del hash: " + a.Length);
        Console.WriteLine("Misma sal: " + (a == b ? "IGUALES" : "DISTINTOS"));
        Console.WriteLine("Sal distinta: " + (a == c ? "IGUALES" : "DISTINTOS"));
    }
}`,
      explanation:
        "SHA-256 produce 32 bytes, que en hexadecimal son 64 caracteres. Con la misma sal el hash es reproducible; con otra sal, la misma contraseña produce un hash completamente distinto.",
      runnable: true,
      expectedOutput: `Longitud del hash: 64
Misma sal: IGUALES
Sal distinta: DISTINTOS`,
    },
    {
      type: "theory",
      markdown: `# Lento a propósito

Un algoritmo de contraseñas repite el trabajo muchas veces. En .NET, PBKDF2 está disponible como \`Rfc2898DeriveBytes\`:

\`\`\`csharp
byte[] sal = new byte[16];
using (RandomNumberGenerator rng = RandomNumberGenerator.Create()) rng.GetBytes(sal);
using (Rfc2898DeriveBytes kdf = new Rfc2898DeriveBytes(clave, sal, 100000))
{
    byte[] hash = kdf.GetBytes(32);
}
\`\`\`

Al usuario legítimo le cuesta milisegundos una vez; al atacante, ese costo se multiplica por cada contraseña que prueba. En el reto simularás la idea repitiendo SHA-256 mil veces.`,
    },
    {
      type: "quiz",
      question: "¿Para qué sirve la sal?",
      options: [
        "Para cifrar la contraseña y poder recuperarla",
        "Para que dos usuarios con la misma contraseña tengan hashes distintos e inutilizar tablas precalculadas",
        "Para hacer el hash más corto",
        "Para que el hash sea secreto",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Un hash no se descifra; la sal no cambia eso.",
        "",
        "La longitud del hash no depende de la sal.",
        "La sal se guarda junto al hash; no es secreta.",
      ],
      explanation: "La sal hace único cada hash; la lentitud del algoritmo encarece cada intento.",
    },
    {
      type: "fill_blank",
      prompt: "Completa el cálculo: el método que produce el hash y el valor que se concatena antes de la clave.",
      template: `byte[] bytes = sha.{{0}}(Encoding.UTF8.GetBytes({{1}} + clave));`,
      blanks: [{ answer: "ComputeHash" }, { answer: "sal" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Almacén de usuarios con hash

Implementa la clase \`AlmacenUsuarios\`:

- \`Registrar(usuario, clave, sal)\`: calcula el hash como SHA-256 de \`sal + clave\` y después aplica SHA-256 **999 veces más** sobre el resultado (1000 en total, como "estiramiento"). Guarda sal y hash por usuario (**nunca** la clave) y regresa el hash en hexadecimal.
- \`Verificar(usuario, clave)\`: regresa \`true\` sólo si el usuario existe y el hash recalculado coincide.

**Entrada:** una línea \`usuario clave sal\`; luego \`n\`; luego \`n\` líneas \`usuario clave\`.

**Salida:** \`Hash guardado: <longitud> caracteres\` y, por cada intento, \`<usuario>: ACCESO CONCEDIDO\` o \`<usuario>: ACCESO DENEGADO\` (un usuario inexistente también recibe \`ACCESO DENEGADO\`).`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Security.Cryptography;
using System.Text;

class AlmacenUsuarios
{
    private Dictionary<string, string> sales = new Dictionary<string, string>();
    private Dictionary<string, string> hashes = new Dictionary<string, string>();

    private static string Hash(string sal, string clave)
    {
        // TODO: SHA-256 de sal + clave, repetido 1000 veces en total
        return "";
    }

    public string Registrar(string usuario, string clave, string sal)
    {
        // TODO
        return "";
    }

    public bool Verificar(string usuario, string clave)
    {
        // TODO
        return false;
    }
}

class Program
{
    static void Main()
    {
        AlmacenUsuarios almacen = new AlmacenUsuarios();
        string[] r = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        string hash = almacen.Registrar(r[0], r[1], r[2]);
        Console.WriteLine("Hash guardado: " + hash.Length + " caracteres");

        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            bool ok = almacen.Verificar(p[0], p[1]);
            Console.WriteLine(p[0] + ": " + (ok ? "ACCESO CONCEDIDO" : "ACCESO DENEGADO"));
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Security.Cryptography;
using System.Text;

class AlmacenUsuarios
{
    private Dictionary<string, string> sales = new Dictionary<string, string>();
    private Dictionary<string, string> hashes = new Dictionary<string, string>();

    private static string Hash(string sal, string clave)
    {
        using (SHA256 sha = SHA256.Create())
        {
            byte[] datos = Encoding.UTF8.GetBytes(sal + clave);
            for (int i = 0; i < 1000; i++)
            {
                datos = sha.ComputeHash(datos);
            }
            return BitConverter.ToString(datos).Replace("-", "");
        }
    }

    public string Registrar(string usuario, string clave, string sal)
    {
        string h = Hash(sal, clave);
        sales[usuario] = sal;
        hashes[usuario] = h;
        return h;
    }

    public bool Verificar(string usuario, string clave)
    {
        if (!hashes.ContainsKey(usuario)) return false;
        return Hash(sales[usuario], clave) == hashes[usuario];
    }
}

class Program
{
    static void Main()
    {
        AlmacenUsuarios almacen = new AlmacenUsuarios();
        string[] r = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        string hash = almacen.Registrar(r[0], r[1], r[2]);
        Console.WriteLine("Hash guardado: " + hash.Length + " caracteres");

        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            bool ok = almacen.Verificar(p[0], p[1]);
            Console.WriteLine(p[0] + ": " + (ok ? "ACCESO CONCEDIDO" : "ACCESO DENEGADO"));
        }
    }
}`,
        hints: [
          "¿Qué recibe `ComputeHash` en la segunda vuelta del ciclo?",
          "Los bytes que produjo la vuelta anterior: `datos = sha.ComputeHash(datos);`.",
          "Para verificar, usa la sal guardada de ese usuario, no una nueva.",
        ],
        difficulty: "medium",
        xpReward: 32,
        structure: {
          classes: [
            {
              name: "AlmacenUsuarios",
              methods: [
                { name: "Registrar", returnType: "string", paramCount: 3 },
                { name: "Verificar", returnType: "bool", paramCount: 2 },
              ],
              requiresConstructs: ["SHA256", "ComputeHash"],
            },
          ],
        },
        testCases: [
          {
            stdin: "ana Sol2024Tacos x9f2\n3\nana Sol2024Tacos\nana sol2024tacos\nluis Sol2024Tacos\n",
            expectedStdout:
              "Hash guardado: 64 caracteres\nana: ACCESO CONCEDIDO\nana: ACCESO DENEGADO\nluis: ACCESO DENEGADO\n",
            visible: true,
            description: "Correcta, mayúsculas distintas y usuario inexistente",
          },
          {
            stdin: "beto MiClaveLarga99 s4lt\n2\nbeto MiClaveLarga9\nbeto MiClaveLarga99\n",
            expectedStdout: "Hash guardado: 64 caracteres\nbeto: ACCESO DENEGADO\nbeto: ACCESO CONCEDIDO\n",
            visible: false,
            description: "Un carácter de menos",
          },
          {
            stdin: "eva abc 1\n1\neva abc\n",
            expectedStdout: "Hash guardado: 64 caracteres\neva: ACCESO CONCEDIDO\n",
            visible: false,
            description: "Clave y sal cortas",
          },
        ],
      },
    },
  ],
});
