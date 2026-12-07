import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "seg-cesar-fuerza-bruta",
    title: "Fuerza bruta contra César",
    description: "Comprueba que 26 claves se agotan en un instante cuando conoces una palabra del mensaje.",
    prompt: `## Recuperar la clave

Lee dos líneas: un texto cifrado con César (sólo mayúsculas \`A\`–\`Z\` y espacios) y una palabra que sabes que aparece en el mensaje original (normalízala a mayúsculas).

Prueba las claves \`k\` de 0 a 25. Para cada una descifra (\`'A' + (c - 'A' - k + 26) % 26\` en las letras; los espacios se copian) y, si el resultado contiene la palabra, imprime \`Clave <k>: <texto descifrado>\`.

Si ninguna clave funciona: \`Sin coincidencias\`.`,
    starterCode: `using System;
using System.Text;

class Program
{
    static void Main()
    {
        string cifrado = Console.ReadLine();
        string pista = Console.ReadLine().Trim().ToUpperInvariant();
        bool alguna = false;
        for (int k = 0; k < 26; k++)
        {
            // TODO: descifra con k y busca la pista
        }
        if (!alguna) Console.WriteLine("Sin coincidencias");
    }
}`,
    solutionCode: `using System;
using System.Text;

class Program
{
    static void Main()
    {
        string cifrado = Console.ReadLine();
        string pista = Console.ReadLine().Trim().ToUpperInvariant();
        bool alguna = false;
        for (int k = 0; k < 26; k++)
        {
            StringBuilder sb = new StringBuilder();
            foreach (char c in cifrado)
            {
                if (c >= 'A' && c <= 'Z') sb.Append((char)('A' + (c - 'A' - k + 26) % 26));
                else sb.Append(c);
            }
            string texto = sb.ToString();
            if (texto.Contains(pista))
            {
                Console.WriteLine("Clave " + k + ": " + texto);
                alguna = true;
            }
        }
        if (!alguna) Console.WriteLine("Sin coincidencias");
    }
}`,
    hints: [
      "¿Por qué hay que sumar 26 antes del módulo al descifrar?",
      "Para que `c - 'A' - k` nunca quede negativo.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: "STX AJRTX JS JQ HJYN\nCETI\n",
        expectedStdout: "Clave 5: NOS VEMOS EN EL CETI\n",
        visible: true,
        description: "Clave 5",
      },
      {
        stdin: "HOLA MUNDO\nmundo\n",
        expectedStdout: "Clave 0: HOLA MUNDO\n",
        visible: false,
        description: "Clave 0 y pista en minúsculas",
      },
      {
        stdin: "ABC\nXYZ\n",
        expectedStdout: "Clave 3: XYZ\n",
        visible: false,
        description: "Vuelta al alfabeto",
      },
      {
        stdin: "AAA\nAB\n",
        expectedStdout: "Sin coincidencias\n",
        visible: false,
        description: "Ninguna clave produce la pista",
      },
    ],
  },
  {
    slug: "seg-integridad-archivos",
    title: "Monitor de integridad",
    description: "Compara huellas SHA-256 de archivos contra una línea base para detectar cambios.",
    prompt: `## ¿Qué archivos cambiaron?

Implementa la clase \`Integridad\` con el método \`static string Huella(string contenido)\` que regresa el SHA-256 en hexadecimal.

**Entrada:** \`n\` y \`n\` líneas \`nombre contenido\` (línea base; el contenido es el resto de la línea). Luego \`m\` y \`m\` líneas con el estado actual, mismo formato. Guarda de la línea base **sólo las huellas**, no el contenido.

**Salida:**

- Por cada archivo actual, en orden: \`<nombre>: SIN CAMBIOS\`, \`<nombre>: MODIFICADO\` o \`<nombre>: NUEVO\` (si no estaba en la base).
- Después, los archivos de la base que ya no aparecen, ordenados alfabéticamente (\`string.CompareOrdinal\`): \`<nombre>: ELIMINADO\`.`,
    starterCode: `using System;
using System.Collections.Generic;
using System.Security.Cryptography;
using System.Text;

class Integridad
{
    public static string Huella(string contenido)
    {
        // TODO: SHA-256 en hexadecimal
        return "";
    }
}

class Program
{
    static void Main()
    {
        Dictionary<string, string> referencia = new Dictionary<string, string>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, 2);
            // TODO: guarda la huella
        }
        // TODO: lee el estado actual, compara y reporta eliminados
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Security.Cryptography;
using System.Text;

class Integridad
{
    public static string Huella(string contenido)
    {
        using (SHA256 sha = SHA256.Create())
        {
            return BitConverter.ToString(sha.ComputeHash(Encoding.UTF8.GetBytes(contenido))).Replace("-", "");
        }
    }
}

class Program
{
    static void Main()
    {
        Dictionary<string, string> referencia = new Dictionary<string, string>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, 2);
            referencia[p[0]] = Integridad.Huella(p.Length > 1 ? p[1] : "");
        }

        HashSet<string> vistos = new HashSet<string>();
        int m = int.Parse(Console.ReadLine());
        for (int k = 0; k < m; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, 2);
            string nombre = p[0];
            string huella = Integridad.Huella(p.Length > 1 ? p[1] : "");
            vistos.Add(nombre);

            if (!referencia.ContainsKey(nombre)) Console.WriteLine(nombre + ": NUEVO");
            else if (referencia[nombre] == huella) Console.WriteLine(nombre + ": SIN CAMBIOS");
            else Console.WriteLine(nombre + ": MODIFICADO");
        }

        List<string> eliminados = new List<string>();
        foreach (string nombre in referencia.Keys)
        {
            if (!vistos.Contains(nombre)) eliminados.Add(nombre);
        }
        eliminados.Sort(string.CompareOrdinal);
        foreach (string nombre in eliminados)
        {
            Console.WriteLine(nombre + ": ELIMINADO");
        }
    }
}`,
    hints: [
      "¿Cómo separas el nombre del contenido si el contenido puede tener espacios?",
      "`Split(new char[] { ' ' }, 2)` corta sólo en el primer espacio.",
      "Ordena los eliminados: el orden de las claves de un `Dictionary` no está garantizado.",
    ],
    difficulty: "hard",
    xpReward: 32,
    structure: {
      classes: [
        {
          name: "Integridad",
          methods: [{ name: "Huella", returnType: "string", paramCount: 1, static: true }],
          requiresConstructs: ["SHA256"],
        },
      ],
    },
    testCases: [
      {
        stdin: "3\nconfig.txt puerto=80\nindex.html <h1>Hola</h1>\nlogo.png PNG123\n3\nconfig.txt puerto=8080\nindex.html <h1>Hola</h1>\nbackdoor.php codigo raro\n",
        expectedStdout:
          "config.txt: MODIFICADO\nindex.html: SIN CAMBIOS\nbackdoor.php: NUEVO\nlogo.png: ELIMINADO\n",
        visible: true,
        description: "Modificado, intacto, nuevo y eliminado",
      },
      {
        stdin: "1\na.txt uno dos\n1\na.txt uno dos\n",
        expectedStdout: "a.txt: SIN CAMBIOS\n",
        visible: false,
        description: "Contenido con espacios sin cambios",
      },
      {
        stdin: "2\nz.txt 1\nb.txt 2\n0\n",
        expectedStdout: "b.txt: ELIMINADO\nz.txt: ELIMINADO\n",
        visible: false,
        description: "Todos eliminados, en orden alfabético",
      },
    ],
  },
  {
    slug: "seg-hmac-api",
    title: "Autenticar peticiones con HMAC",
    description: "Verifica que cada petición venga firmada con el secreto del cliente que dice ser.",
    prompt: `## API firmada

Cada cliente (caja registradora) comparte un secreto con el servidor y firma sus mensajes con HMAC-SHA256.

**Entrada:** \`n\` y \`n\` líneas \`cliente secreto\`. Luego \`m\` y \`m\` peticiones \`cliente claveUsada mensaje\` (el mensaje es el resto de la línea). La firma que envía el cliente es \`HMAC(claveUsada, mensaje)\`.

Para cada petición:

- Si el cliente no está registrado → \`<cliente>: CLIENTE DESCONOCIDO\`
- Calcula la firma esperada con el secreto registrado y compárala **en tiempo constante** con la enviada → \`<cliente>: AUTENTICA\` o \`<cliente>: RECHAZADA\``,
    starterCode: `using System;
using System.Collections.Generic;
using System.Security.Cryptography;
using System.Text;

class Program
{
    static string Hmac(string clave, string mensaje)
    {
        // TODO
        return "";
    }

    static bool IgualesTiempoConstante(string a, string b)
    {
        // TODO
        return false;
    }

    static void Main()
    {
        Dictionary<string, string> secretos = new Dictionary<string, string>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            secretos[p[0]] = p[1];
        }
        int m = int.Parse(Console.ReadLine());
        for (int k = 0; k < m; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, 3);
            // TODO
        }
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Security.Cryptography;
using System.Text;

class Program
{
    static string Hmac(string clave, string mensaje)
    {
        using (HMACSHA256 hmac = new HMACSHA256(Encoding.UTF8.GetBytes(clave)))
        {
            return BitConverter.ToString(hmac.ComputeHash(Encoding.UTF8.GetBytes(mensaje))).Replace("-", "");
        }
    }

    static bool IgualesTiempoConstante(string a, string b)
    {
        if (a.Length != b.Length) return false;
        int diferencia = 0;
        for (int i = 0; i < a.Length; i++)
        {
            diferencia |= a[i] ^ b[i];
        }
        return diferencia == 0;
    }

    static void Main()
    {
        Dictionary<string, string> secretos = new Dictionary<string, string>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            secretos[p[0]] = p[1];
        }
        int m = int.Parse(Console.ReadLine());
        for (int k = 0; k < m; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, 3);
            string cliente = p[0];
            string claveUsada = p[1];
            string mensaje = p.Length > 2 ? p[2] : "";

            if (!secretos.ContainsKey(cliente))
            {
                Console.WriteLine(cliente + ": CLIENTE DESCONOCIDO");
                continue;
            }
            string enviada = Hmac(claveUsada, mensaje);
            string esperada = Hmac(secretos[cliente], mensaje);
            Console.WriteLine(cliente + ": " + (IgualesTiempoConstante(enviada, esperada) ? "AUTENTICA" : "RECHAZADA"));
        }
    }
}`,
    hints: [
      "¿Con qué secreto calcula el servidor la firma esperada: el que manda el cliente o el registrado?",
      "Siempre el registrado: lo que manda el cliente es lo que se está verificando.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: "2\ncaja1 s3cr3t\ncaja2 0tr0\n3\ncaja1 s3cr3t VENTA 100\ncaja2 s3cr3t VENTA 200\ncaja9 x VENTA 1\n",
        expectedStdout: "caja1: AUTENTICA\ncaja2: RECHAZADA\ncaja9: CLIENTE DESCONOCIDO\n",
        visible: true,
        description: "Auténtica, secreto ajeno y cliente desconocido",
      },
      {
        stdin: "1\nk abc\n2\nk abc CORTE\nk ABC CORTE\n",
        expectedStdout: "k: AUTENTICA\nk: RECHAZADA\n",
        visible: false,
        description: "El secreto distingue mayúsculas",
      },
      {
        stdin: "1\nx q\n1\ny q HOLA\n",
        expectedStdout: "y: CLIENTE DESCONOCIDO\n",
        visible: false,
        description: "Cliente no registrado con secreto válido",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
