import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "vigenere-espacio-claves",
  title: "Vigenère y el tamaño del espacio de claves",
  description:
    "Usa una palabra como clave, calcula cuántas claves existen y entiende por qué eso tampoco basta.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Una clave de varias letras

Vigenère usa una **palabra** como clave. Cada letra de la clave indica un corrimiento (\`A\` = 0, \`B\` = 1, …) y se aplican en ciclo, **avanzando sólo con las letras** del texto:

| Texto | H | o | l | a | M | u |
| --- | --- | --- | --- | --- | --- | --- |
| Clave | C | L | A | V | E | C |
| Corrimiento | 2 | 11 | 0 | 21 | 4 | 2 |

Con una clave de 5 letras hay \`26⁵\` claves posibles: mucho más que 26. Aun así, Vigenère se rompe con análisis estadístico (Kasiski): **un espacio de claves grande es necesario, pero no suficiente**. Los algoritmos modernos como AES combinan ambas cosas: \`2¹²⁸\` claves y ninguna estructura aprovechable conocida.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        long cesar = 26;
        long vigenere5 = 1;
        for (int i = 0; i < 5; i++)
        {
            vigenere5 *= 26;
        }
        Console.WriteLine("CESAR: " + cesar + " claves");
        Console.WriteLine("VIGENERE-5: " + vigenere5 + " claves");
        Console.WriteLine("AES-128: 2^128 claves");
    }
}`,
      explanation:
        "Cada letra de la clave multiplica por 26 las posibilidades: 26 × 26 × 26 × 26 × 26 = 11 881 376. Se usa `long` porque estos números crecen rápido.",
      runnable: true,
      expectedOutput: `CESAR: 26 claves
VIGENERE-5: 11881376 claves
AES-128: 2^128 claves`,
    },
    {
      type: "quiz",
      question:
        "Vigenère con clave de 5 letras tiene casi 12 millones de claves. ¿Por qué no se considera seguro?",
      options: [
        "Porque 12 millones es poco para una computadora y además su estructura se aprovecha con análisis estadístico",
        "Porque sólo cifra mayúsculas",
        "Porque la clave es una palabra",
        "Sí se considera seguro",
      ],
      correctIndex: 0,
      feedbackPerOption: [
        "",
        "Puede cifrar minúsculas igual; ése no es el problema.",
        "Que sea palabra lo hace adivinable, pero el problema de fondo es el algoritmo.",
        "Se rompe desde el siglo XIX.",
      ],
      explanation: "Seguridad = espacio de claves enorme **y** ningún atajo para recorrerlo.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: el corrimiento sale de la letra de la clave en posición `j` (en ciclo), y `j` sólo avanza con letras.",
      template: `int corrimiento = clave[j % clave.{{0}}] - 'A';
sb.Append((char)(baseLetra + (c - baseLetra + corrimiento) % 26));
j{{1}};`,
      blanks: [{ answer: "Length" }, { answer: "++" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Vigenère

Lee tres líneas: el modo (\`C\` o \`D\`), la clave (sólo letras; normalízala a mayúsculas) y el texto.

- Cada **letra** del texto usa el corrimiento de la siguiente letra de la clave, en ciclo (\`A\` = 0 … \`Z\` = 25). Para descifrar usa \`(26 - corrimiento) % 26\`.
- Conserva mayúsculas y minúsculas.
- Los caracteres que no son letras \`A\`–\`Z\`/\`a\`–\`z\` se copian igual y **no** avanzan la posición de la clave.

**Salida:** el texto resultante.`,
        starterCode: `using System;
using System.Text;

class Program
{
    static void Main()
    {
        string modo = Console.ReadLine().Trim();
        string clave = Console.ReadLine().Trim().ToUpperInvariant();
        string texto = Console.ReadLine();

        StringBuilder sb = new StringBuilder();
        int j = 0;
        foreach (char c in texto)
        {
            // TODO
            sb.Append(c);
        }
        Console.WriteLine(sb.ToString());
    }
}`,
        solutionCode: `using System;
using System.Text;

class Program
{
    static void Main()
    {
        string modo = Console.ReadLine().Trim();
        string clave = Console.ReadLine().Trim().ToUpperInvariant();
        string texto = Console.ReadLine();

        StringBuilder sb = new StringBuilder();
        int j = 0;
        foreach (char c in texto)
        {
            bool mayus = c >= 'A' && c <= 'Z';
            bool minus = c >= 'a' && c <= 'z';
            if (!mayus && !minus)
            {
                sb.Append(c);
                continue;
            }

            int corrimiento = clave[j % clave.Length] - 'A';
            if (modo == "D") corrimiento = (26 - corrimiento) % 26;
            char baseLetra = mayus ? 'A' : 'a';
            sb.Append((char)(baseLetra + (c - baseLetra + corrimiento) % 26));
            j++;
        }
        Console.WriteLine(sb.ToString());
    }
}`,
        hints: [
          "¿Qué pasa con la posición de la clave cuando el carácter es un espacio?",
          "No avanza: incrementa `j` sólo después de transformar una letra.",
          "`j % clave.Length` hace que la clave se repita en ciclo.",
        ],
        difficulty: "hard",
        xpReward: 32,
        testCases: [
          {
            stdin: "C\nCLAVE\nHola Mundo\n",
            expectedStdout: "Jzlv Qwydj\n",
            visible: true,
            description: "Cifrado con espacio",
          },
          {
            stdin: "D\nCLAVE\nJzlv Qwydj\n",
            expectedStdout: "Hola Mundo\n",
            visible: false,
            description: "Descifrado",
          },
          {
            stdin: "C\nb\nabc-xyz\n",
            expectedStdout: "bcd-yza\n",
            visible: false,
            description: "Clave en minúscula de una letra",
          },
          {
            stdin: "C\nAB\nZZZ\n",
            expectedStdout: "ZAZ\n",
            visible: false,
            description: "Clave que alterna",
          },
        ],
      },
    },
  ],
});
