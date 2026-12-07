import { defineLesson } from "../../../../../authoring";

export const leccion05 = defineLesson({
  slug: "costo-memoizacion",
  title: "El costo de la recursión y la memoización",
  description:
    "Mide cuántas llamadas hace Fibonacci ingenuo y redúcelas de exponencial a lineal guardando resultados.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Recursión que repite trabajo

\`Fib(n) = Fib(n − 1) + Fib(n − 2)\`, con \`Fib(0) = 0\` y \`Fib(1) = 1\`.

La versión directa recalcula lo mismo muchas veces: \`Fib(5)\` calcula \`Fib(3)\` dos veces y \`Fib(2)\` tres. Las llamadas crecen de forma **exponencial**.

**Memoización:** guarda cada resultado en un arreglo la primera vez que lo calculas; si te lo vuelven a pedir, regrésalo sin recalcular. Cada \`Fib(k)\` se calcula una sola vez → O(n).`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static int llamadas = 0;

    static long Fib(int n)
    {
        llamadas++;
        if (n <= 1)
        {
            return n;
        }
        return Fib(n - 1) + Fib(n - 2);
    }

    static void Main()
    {
        long resultado = Fib(5);
        Console.WriteLine("Fib(5) = " + resultado);
        Console.WriteLine("Llamadas: " + llamadas);
    }
}`,
      explanation:
        "Para obtener un 5 se hicieron 15 llamadas. Con Fib(30) serían más de 2.6 millones: el árbol de llamadas se duplica casi en cada nivel.",
      runnable: true,
      expectedOutput: `Fib(5) = 5
Llamadas: 15`,
    },
    {
      type: "quiz",
      question: "¿Qué valor indica \"todavía no calculado\" en `memo[]` para Fibonacci con n ≥ 2?",
      options: [
        "0, porque Fib(n) es mayor que 0 para todo n ≥ 1",
        "1, porque es el caso base",
        "-1 es obligatorio en C#",
        "No hace falta marcarlo",
      ],
      correctIndex: 0,
      feedbackPerOption: [
        "",
        "Fib(1) y Fib(2) valen 1: confundirías un valor real con \"vacío\".",
        "Podrías usar -1, pero no es obligatorio; aquí 0 funciona porque los casos n ≤ 1 se resuelven antes.",
        "Sin una marca no sabrías si el resultado ya existe.",
      ],
      explanation:
        "Un `long[]` nuevo inicia en 0 y ningún Fib(n) con n ≥ 1 vale 0, así que 0 sirve como \"vacío\".",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la memoización: el hueco 0 revisa si ya existe el resultado y el hueco 1 lo guarda antes de regresarlo.",
      template: `static long FibMemo(int n)
{
    if (n <= 1) return n;
    if ({{0}}) return memo[n];
    {{1}} = FibMemo(n - 1) + FibMemo(n - 2);
    return memo[n];
}`,
      blanks: [
        { answer: "memo[n] != 0", pattern: "memo\\[n\\]\\s*!=\\s*0" },
        { answer: "memo[n]", pattern: "memo\\[n\\]" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Fibonacci con y sin memoria

Lee \`n\` (0 ≤ n ≤ 30) e implementa dos funciones recursivas, cada una con su propio contador que se incrementa **al entrar** a la función:

- \`Fib(n)\`: ingenua.
- \`FibMemo(n)\`: si \`n <= 1\` regresa \`n\`; si \`memo[n] != 0\` regresa \`memo[n]\`; si no, calcula \`FibMemo(n - 1) + FibMemo(n - 2)\` (en ese orden), lo guarda y lo regresa.

**Salida**
\`\`\`
Fib: <valor>
Llamadas sin memo: <contador de Fib>
Llamadas con memo: <contador de FibMemo>
\`\`\`

**Ejemplo:** con \`10\` → \`Fib: 55\`, \`Llamadas sin memo: 177\`, \`Llamadas con memo: 19\`.`,
        starterCode: `using System;

class Program
{
    static long llamadasSinMemo = 0;
    static long llamadasConMemo = 0;
    static long[] memo;

    static long Fib(int n)
    {
        // TODO
        return 0;
    }

    static long FibMemo(int n)
    {
        // TODO
        return 0;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        memo = new long[n + 1];
        long valor = Fib(n);
        FibMemo(n);
        Console.WriteLine("Fib: " + valor);
        Console.WriteLine("Llamadas sin memo: " + llamadasSinMemo);
        Console.WriteLine("Llamadas con memo: " + llamadasConMemo);
    }
}`,
        solutionCode: `using System;

class Program
{
    static long llamadasSinMemo = 0;
    static long llamadasConMemo = 0;
    static long[] memo;

    static long Fib(int n)
    {
        llamadasSinMemo++;
        if (n <= 1)
        {
            return n;
        }
        return Fib(n - 1) + Fib(n - 2);
    }

    static long FibMemo(int n)
    {
        llamadasConMemo++;
        if (n <= 1)
        {
            return n;
        }
        if (memo[n] != 0)
        {
            return memo[n];
        }
        memo[n] = FibMemo(n - 1) + FibMemo(n - 2);
        return memo[n];
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        memo = new long[n + 1];
        long valor = Fib(n);
        FibMemo(n);
        Console.WriteLine("Fib: " + valor);
        Console.WriteLine("Llamadas sin memo: " + llamadasSinMemo);
        Console.WriteLine("Llamadas con memo: " + llamadasConMemo);
    }
}`,
        hints: [
          "¿En qué línea exacta debe incrementarse cada contador para contar TODAS las llamadas?",
          "En `FibMemo`, revisa el caso base antes de consultar `memo[n]`.",
          "Con memoización cada valor de 2 a n se calcula una vez: el contador queda cerca de 2n.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            visible: true,
            stdin: "10\n",
            expectedStdout: "Fib: 55\nLlamadas sin memo: 177\nLlamadas con memo: 19\n",
          },
          {
            visible: false,
            stdin: "0\n",
            expectedStdout: "Fib: 0\nLlamadas sin memo: 1\nLlamadas con memo: 1\n",
          },
          {
            visible: false,
            stdin: "1\n",
            expectedStdout: "Fib: 1\nLlamadas sin memo: 1\nLlamadas con memo: 1\n",
          },
          {
            visible: false,
            stdin: "25\n",
            expectedStdout: "Fib: 75025\nLlamadas sin memo: 242785\nLlamadas con memo: 49\n",
          },
        ],
      },
    },
  ],
});
