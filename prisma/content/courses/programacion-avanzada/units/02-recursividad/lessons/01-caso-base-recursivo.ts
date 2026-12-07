import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "caso-base-recursivo",
  title: "Caso base y caso recursivo",
  description:
    "Escribe funciones que se llaman a sí mismas con un problema más pequeño y se detienen en el caso base.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Una función que se llama a sí misma

Una función **recursiva** resuelve un problema usando la solución de una versión más pequeña del mismo problema. Siempre tiene dos partes:

- **Caso base:** la respuesta directa, sin volver a llamarse. Ej.: \`0! = 1\`.
- **Caso recursivo:** reduce el problema y se llama de nuevo. Ej.: \`n! = n × (n − 1)!\`.

\`\`\`
Factorial(3) = 3 × Factorial(2)
             = 3 × 2 × Factorial(1)
             = 3 × 2 × 1 = 6
\`\`\`

Sin caso base la función nunca se detiene y el programa truena con \`StackOverflowException\`.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static long Factorial(int n)
    {
        if (n <= 1)
        {
            return 1;
        }
        return n * Factorial(n - 1);
    }

    static void Main()
    {
        Console.WriteLine("5! = " + Factorial(5));
        Console.WriteLine("0! = " + Factorial(0));
    }
}`,
      explanation:
        "`Factorial(5)` se convierte en 5 × 4 × 3 × 2 × `Factorial(1)`; ahí entra el caso base y las multiplicaciones se resuelven de regreso: 120.",
      runnable: true,
      expectedOutput: `5! = 120
0! = 1`,
    },
    {
      type: "quiz",
      question: "¿Qué pasa si a `Factorial` le quitas el `if (n <= 1) return 1;`?",
      options: [
        "Regresa 0",
        "Se llama sin fin hasta desbordar la pila de llamadas",
        "El compilador lo rechaza",
        "Calcula lo mismo, pero más lento",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Nunca llega a regresar nada: cada llamada espera a la siguiente.",
        "",
        "Compila sin problema; el error aparece al ejecutar.",
        "Sin caso base no hay un punto donde detenerse.",
      ],
      explanation:
        "Cada llamada ocupa espacio en la pila; sin caso base se acumulan hasta `StackOverflowException`.",
    },
    {
      type: "code_completion",
      prompt: "Ordena las líneas de la función recursiva que cuenta hacia atrás desde n hasta 1.",
      lines: [
        "static void Cuenta(int n)",
        "{",
        "    if (n == 0) return;",
        "    Console.WriteLine(n);",
        "    Cuenta(n - 1);",
        "}",
      ],
      explanation:
        "Primero el caso base, después el trabajo de esta llamada y al final la llamada con un problema más pequeño.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el factorial: el hueco 0 es el operador del caso base (n menor o igual a 1) y el hueco 1 es el argumento de la llamada recursiva.",
      template: `static long Factorial(int n)
{
    if (n {{0}} 1) return 1;
    return n * Factorial({{1}});
}`,
      blanks: [{ answer: "<=" }, { answer: "n - 1", pattern: "n\\s*-\\s*1" }],
      explanation: "Cada llamada debe acercarse al caso base; `n - 1` lo garantiza.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Potencia recursiva

Implementa \`static long Potencia(long b, int e)\` **de forma recursiva** (sin ciclos ni \`Math.Pow\`):

- Caso base: \`e == 0\` → 1.
- Caso recursivo: \`b * Potencia(b, e - 1)\`.

**Entrada:** una línea con \`b e\` (0 ≤ e ≤ 20; el resultado cabe en \`long\`).

**Salida:** el valor de bᵉ.

**Ejemplo:** \`2 10\` → \`1024\`.`,
        starterCode: `using System;

class Program
{
    static long Potencia(long b, int e)
    {
        // TODO: caso base y caso recursivo
        return 0;
    }

    static void Main()
    {
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        long b = long.Parse(partes[0]);
        int e = int.Parse(partes[1]);
        Console.WriteLine(Potencia(b, e));
    }
}`,
        solutionCode: `using System;

class Program
{
    static long Potencia(long b, int e)
    {
        if (e == 0)
        {
            return 1;
        }
        return b * Potencia(b, e - 1);
    }

    static void Main()
    {
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        long b = long.Parse(partes[0]);
        int e = int.Parse(partes[1]);
        Console.WriteLine(Potencia(b, e));
    }
}`,
        hints: [
          "¿Cuánto vale cualquier número elevado a la 0?",
          "bᵉ = b × bᵉ⁻¹: esa es tu llamada recursiva.",
          "Revisa que el exponente baje en cada llamada para llegar a 0.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          { visible: true, stdin: "2 10\n", expectedStdout: "1024\n", description: "Ejemplo" },
          { visible: false, stdin: "5 0\n", expectedStdout: "1\n", description: "Exponente 0" },
          { visible: false, stdin: "-3 3\n", expectedStdout: "-27\n", description: "Base negativa" },
          { visible: false, stdin: "7 1\n", expectedStdout: "7\n", description: "Exponente 1" },
        ],
      },
    },
  ],
});
