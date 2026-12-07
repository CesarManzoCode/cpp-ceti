import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "xor-simetrica-asimetrica",
  title: "XOR, cifrado simétrico y asimétrico",
  description:
    "Cifra con XOR para ver una clave compartida en acción y distingue cuándo se usa cifrado simétrico o asimétrico.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# XOR: la misma operación cifra y descifra

\`a ^ k ^ k == a\`: aplicar XOR dos veces con la misma clave regresa el dato original. Por eso XOR es la pieza básica de muchos cifrados **simétricos**.

Pero XOR con una clave **corta repetida** es débil: si conoces un pedazo del texto original, \`cifrado ^ original\` revela la clave. Y si un byte se cifra consigo mismo da \`00\`, lo que deja patrones visibles.

Los bytes cifrados no son texto legible: se muestran en **hexadecimal** (\`b.ToString("X2")\`, dos dígitos por byte).`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Text;

class Program
{
    static void Main()
    {
        byte[] datos = Encoding.ASCII.GetBytes("CETI");
        byte clave = (byte)'K';

        byte[] cifrado = new byte[datos.Length];
        for (int i = 0; i < datos.Length; i++) cifrado[i] = (byte)(datos[i] ^ clave);

        StringBuilder hex = new StringBuilder();
        foreach (byte b in cifrado) hex.Append(b.ToString("X2"));
        Console.WriteLine("Cifrado: " + hex);

        byte[] descifrado = new byte[cifrado.Length];
        for (int i = 0; i < cifrado.Length; i++) descifrado[i] = (byte)(cifrado[i] ^ clave);
        Console.WriteLine("Descifrado: " + Encoding.ASCII.GetString(descifrado));
    }
}`,
      explanation:
        "`C` es 0x43 y `K` es 0x4B: `0x43 ^ 0x4B = 0x08`. Aplicar XOR otra vez con `K` regresa `CETI`.",
      runnable: true,
      expectedOutput: `Cifrado: 080E1F02
Descifrado: CETI`,
    },
    {
      type: "theory",
      markdown: `# Simétrico contra asimétrico

| | Simétrico | Asimétrico |
| --- | --- | --- |
| Claves | **Una** compartida | Un **par**: pública y privada |
| Ejemplo | AES | RSA, curvas elípticas |
| Velocidad | Muy rápido | Lento |
| Problema | ¿Cómo comparto la clave? | Más costoso de calcular |

En la práctica se combinan: HTTPS usa criptografía asimétrica para **acordar** una clave y después cifra los datos con **simétrica**.

Y una regla de oro: **nunca inventes tu propio cifrado** para producción. Usa algoritmos estándar desde bibliotecas probadas (\`System.Security.Cryptography\`).`,
    },
    {
      type: "matching",
      prompt: "Relaciona cada algoritmo con lo que es.",
      pairs: [
        { left: "AES", right: "Cifrado simétrico" },
        { left: "RSA", right: "Cifrado asimétrico" },
        { left: "SHA-256", right: "Función hash (no cifra)" },
        { left: "HMAC", right: "Integridad y autenticidad con clave" },
      ],
    },
    {
      type: "quiz",
      question:
        "Un compañero propone cifrar las contraseñas de la base con XOR y una clave de 4 letras que él inventó. ¿Qué le respondes?",
      options: [
        "Buena idea: XOR es rápido",
        "Que no: las contraseñas se guardan con un hash lento con sal, y nunca con cifrado casero",
        "Que use una clave de 8 letras",
        "Que lo combine con César para hacerlo más fuerte",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "La velocidad favorece al atacante, y XOR con clave corta se rompe fácil.",
        "",
        "Alargar la clave no arregla el diseño.",
        "Combinar cifrados débiles no produce uno fuerte.",
      ],
      explanation: "Para contraseñas no se cifra: se usa un hash lento con sal. Y para cifrar, algoritmos estándar.",
    },
    {
      type: "fill_blank",
      prompt: "Completa el operador XOR y la posición de la clave que se repite en ciclo.",
      template: `r[i] = (byte)(datos[i] {{0}} clave[i % clave.{{1}}]);`,
      blanks: [{ answer: "^" }, { answer: "Length" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## XOR con clave repetida

Lee tres líneas: el modo (\`C\` o \`D\`), la clave (texto ASCII) y la entrada.

- **C:** convierte la entrada a bytes ASCII, aplica XOR con la clave repetida en ciclo (\`clave[i % clave.Length]\`) e imprime el resultado en hexadecimal **mayúsculo**, sin separadores (\`b.ToString("X2")\`).
- **D:** la entrada es hexadecimal; conviértela a bytes (cada dos caracteres, \`Convert.ToByte(par, 16)\`), aplica el mismo XOR e imprime el texto ASCII.

Este reto es para entender XOR: **no** lo uses para proteger datos reales.`,
        starterCode: `using System;
using System.Text;

class Program
{
    static byte[] Xor(byte[] datos, byte[] clave)
    {
        // TODO
        return datos;
    }

    static void Main()
    {
        string modo = Console.ReadLine().Trim();
        byte[] clave = Encoding.ASCII.GetBytes(Console.ReadLine().Trim());
        string entrada = Console.ReadLine().Trim();
        // TODO: modo C produce hex; modo D lee hex y produce texto
    }
}`,
        solutionCode: `using System;
using System.Text;

class Program
{
    static byte[] Xor(byte[] datos, byte[] clave)
    {
        byte[] r = new byte[datos.Length];
        for (int i = 0; i < datos.Length; i++)
        {
            r[i] = (byte)(datos[i] ^ clave[i % clave.Length]);
        }
        return r;
    }

    static void Main()
    {
        string modo = Console.ReadLine().Trim();
        byte[] clave = Encoding.ASCII.GetBytes(Console.ReadLine().Trim());
        string entrada = Console.ReadLine().Trim();

        if (modo == "C")
        {
            byte[] cifrado = Xor(Encoding.ASCII.GetBytes(entrada), clave);
            StringBuilder hex = new StringBuilder();
            foreach (byte b in cifrado) hex.Append(b.ToString("X2"));
            Console.WriteLine(hex.ToString());
        }
        else
        {
            byte[] datos = new byte[entrada.Length / 2];
            for (int i = 0; i < datos.Length; i++)
            {
                datos[i] = Convert.ToByte(entrada.Substring(2 * i, 2), 16);
            }
            Console.WriteLine(Encoding.ASCII.GetString(Xor(datos, clave)));
        }
    }
}`,
        hints: [
          "¿Por qué la misma función `Xor` sirve para cifrar y para descifrar?",
          "Porque `(a ^ k) ^ k == a`.",
          "En el modo D, el byte `i` está en los caracteres `2*i` y `2*i + 1` del hexadecimal.",
        ],
        difficulty: "hard",
        xpReward: 32,
        testCases: [
          {
            stdin: "C\nAB\nhola\n",
            expectedStdout: "292D2D23\n",
            visible: true,
            description: "Clave de dos letras",
          },
          {
            stdin: "D\nAB\n292D2D23\n",
            expectedStdout: "hola\n",
            visible: false,
            description: "Descifrar regresa el texto",
          },
          {
            stdin: "C\nz\nzz\n",
            expectedStdout: "0000\n",
            visible: false,
            description: "Un byte con sí mismo da 00",
          },
          {
            stdin: "D\nK\n080E1F02\n",
            expectedStdout: "CETI\n",
            visible: false,
            description: "Descifrar el ejemplo",
          },
        ],
      },
    },
  ],
});
