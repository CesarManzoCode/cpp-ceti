import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "recursion-numeros",
  title: "Recursión con dígitos",
  description:
    "Descompón un número con `% 10` y `/ 10` para sumar y contar sus cifras de forma recursiva.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Un número es su última cifra más "el resto"

Para \`n = 1234\`:

- \`n % 10\` → \`4\` (la última cifra).
- \`n / 10\` → \`123\` (el número sin su última cifra).

Eso da una recursión natural:

\`\`\`
SumaDigitos(1234) = 4 + SumaDigitos(123)
SumaDigitos(123)  = 3 + SumaDigitos(12)
...
SumaDigitos(1)    = 1        ← caso base: una sola cifra
\`\`\``,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static int SumaDigitos(int n)
    {
        if (n < 10)
        {
            return n;
        }
        return n % 10 + SumaDigitos(n / 10);
    }

    static int ContarCifras(int n)
    {
        if (n < 10)
        {
            return 1;
        }
        return 1 + ContarCifras(n / 10);
    }

    static void Main()
    {
        Console.WriteLine("Suma: " + SumaDigitos(1234));
        Console.WriteLine("Cifras: " + ContarCifras(1234));
    }
}`,
      explanation:
        "Las dos funciones tienen el mismo caso base (una cifra) y la misma reducción (`n / 10`); sólo cambia lo que suman en cada nivel: la cifra o un 1.",
      runnable: true,
      expectedOutput: `Suma: 10
Cifras: 4`,
    },
    {
      type: "quiz",
      question: "¿Cuántas llamadas en total hace `SumaDigitos(90210)`, contando la primera?",
      options: ["4", "5", "6", "90210"],
      correctIndex: 1,
      feedbackPerOption: [
        "Cuenta también la llamada que llega al caso base.",
        "",
        "El número tiene 5 cifras y cada llamada quita exactamente una.",
        "La recursión depende de la cantidad de cifras, no del valor.",
      ],
      explanation:
        "90210 → 9021 → 902 → 90 → 9: cinco llamadas, una por cifra. El costo es O(cantidad de cifras).",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: el hueco 0 obtiene la última cifra y el hueco 1 es el número sin su última cifra.",
      template: `static int SumaDigitos(int n)
{
    if (n < 10) return n;
    return {{0}} + SumaDigitos({{1}});
}`,
      blanks: [
        { answer: "n % 10", pattern: "n\\s*%\\s*10" },
        { answer: "n / 10", pattern: "n\\s*/\\s*10" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Raíz digital

La **raíz digital** se obtiene sumando las cifras una y otra vez hasta que quede una sola: 9875 → 29 → 11 → 2.

Implementa de forma **recursiva** (sin ciclos):
- \`static int SumaDigitos(int n)\`
- \`static int RaizDigital(int n)\`: si \`n < 10\` regresa \`n\`; si no, regresa \`RaizDigital(SumaDigitos(n))\`.

**Entrada:** un entero \`n\` (0 ≤ n ≤ 2,000,000,000).

**Salida**
\`\`\`
Suma: <suma de cifras de n>
Raíz digital: <raíz digital de n>
\`\`\``,
        starterCode: `using System;

class Program
{
    static int SumaDigitos(int n)
    {
        // TODO
        return 0;
    }

    static int RaizDigital(int n)
    {
        // TODO
        return 0;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        Console.WriteLine("Suma: " + SumaDigitos(n));
        Console.WriteLine("Raíz digital: " + RaizDigital(n));
    }
}`,
        solutionCode: `using System;

class Program
{
    static int SumaDigitos(int n)
    {
        if (n < 10)
        {
            return n;
        }
        return n % 10 + SumaDigitos(n / 10);
    }

    static int RaizDigital(int n)
    {
        if (n < 10)
        {
            return n;
        }
        return RaizDigital(SumaDigitos(n));
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        Console.WriteLine("Suma: " + SumaDigitos(n));
        Console.WriteLine("Raíz digital: " + RaizDigital(n));
    }
}`,
        hints: [
          "¿Cuál es el caso base de ambas funciones?",
          "`RaizDigital` no necesita `% 10`: delega la suma a `SumaDigitos`.",
          "Con 0 la suma es 0 y la raíz también es 0.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            visible: true,
            stdin: "9875\n",
            expectedStdout: "Suma: 29\nRaíz digital: 2\n",
            description: "Varias sumas",
          },
          { visible: false, stdin: "0\n", expectedStdout: "Suma: 0\nRaíz digital: 0\n" },
          { visible: false, stdin: "7\n", expectedStdout: "Suma: 7\nRaíz digital: 7\n" },
          { visible: false, stdin: "1000000\n", expectedStdout: "Suma: 1\nRaíz digital: 1\n" },
          { visible: false, stdin: "99999\n", expectedStdout: "Suma: 45\nRaíz digital: 9\n" },
        ],
      },
    },
  ],
});
