import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "torres-hanoi",
  title: "Torres de Hanói",
  description:
    "Resuelve un problema que parece enorme confiando en que la llamada recursiva resuelve la torre más pequeña.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Confía en la llamada recursiva

Mueve \`n\` discos de la torre A a la C, usando B como auxiliar, sin poner nunca un disco grande sobre uno chico.

Piensa sólo en el disco más grande:

1. Mueve los \`n − 1\` de arriba de **A a B** (usando C).
2. Mueve el disco \`n\` de **A a C**.
3. Mueve los \`n − 1\` de **B a C** (usando A).

Caso base: con 0 discos no hay nada que hacer. El total de movimientos es **2ⁿ − 1**: O(2ⁿ), exponencial.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static int movimientos = 0;

    static void Hanoi(int n, char origen, char destino, char auxiliar)
    {
        if (n == 0)
        {
            return;
        }
        Hanoi(n - 1, origen, auxiliar, destino);
        Console.WriteLine("Mover disco " + n + " de " + origen + " a " + destino);
        movimientos++;
        Hanoi(n - 1, auxiliar, destino, origen);
    }

    static void Main()
    {
        Hanoi(2, 'A', 'C', 'B');
        Console.WriteLine("Total: " + movimientos);
    }
}`,
      explanation:
        "Con 2 discos: el disco 1 se quita del camino (A→B), el 2 va a su lugar (A→C) y el 1 regresa encima (B→C). Fíjate cómo cambian los papeles de destino y auxiliar en cada llamada.",
      runnable: true,
      expectedOutput: `Mover disco 1 de A a B
Mover disco 2 de A a C
Mover disco 1 de B a C
Total: 3`,
    },
    {
      type: "quiz",
      question: "¿Cuántos movimientos necesita Hanói con 10 discos?",
      options: ["20", "100", "1023", "1024"],
      correctIndex: 2,
      feedbackPerOption: [
        "No crece de forma lineal: cada disco extra DUPLICA el trabajo.",
        "Tampoco es n²: es exponencial.",
        "",
        "Casi: la fórmula es 2ⁿ − 1.",
      ],
      explanation: "2¹⁰ − 1 = 1023. Con 64 discos serían más de 18 trillones de movimientos.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa los argumentos: en el hueco 0 va la torre que sirve de DESTINO temporal en la primera llamada y en el hueco 1 la torre de ORIGEN de la segunda llamada.",
      template: `Hanoi(n - 1, origen, {{0}}, destino);
Console.WriteLine("Mover disco " + n + " de " + origen + " a " + destino);
Hanoi(n - 1, {{1}}, destino, origen);`,
      blanks: [{ answer: "auxiliar" }, { answer: "auxiliar" }],
      explanation:
        "Los n − 1 discos se estacionan en la auxiliar y de ahí se llevan al destino.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Instrucciones para el robot

Un brazo robótico del laboratorio necesita la lista de movimientos para pasar \`n\` discos de la torre \`A\` a la \`C\` usando \`B\`.

Implementa \`Hanoi(n, origen, destino, auxiliar)\` recursivo y llama \`Hanoi(n, 'A', 'C', 'B')\`. El orden es obligatorio: primera llamada recursiva, movimiento, segunda llamada.

**Entrada:** \`n\` (1 ≤ n ≤ 10).

**Salida:** una línea por movimiento con el formato \`Mover disco <d> de <X> a <Y>\` y al final \`Total: <movimientos>\`.`,
        starterCode: `using System;

class Program
{
    static int movimientos = 0;

    static void Hanoi(int n, char origen, char destino, char auxiliar)
    {
        // TODO: caso base, primera llamada, movimiento, segunda llamada
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        Hanoi(n, 'A', 'C', 'B');
        Console.WriteLine("Total: " + movimientos);
    }
}`,
        solutionCode: `using System;

class Program
{
    static int movimientos = 0;

    static void Hanoi(int n, char origen, char destino, char auxiliar)
    {
        if (n == 0)
        {
            return;
        }
        Hanoi(n - 1, origen, auxiliar, destino);
        Console.WriteLine("Mover disco " + n + " de " + origen + " a " + destino);
        movimientos++;
        Hanoi(n - 1, auxiliar, destino, origen);
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        Hanoi(n, 'A', 'C', 'B');
        Console.WriteLine("Total: " + movimientos);
    }
}`,
        hints: [
          "¿Dónde deben quedar los n − 1 discos de arriba antes de mover el disco n?",
          "Primera llamada: `Hanoi(n - 1, origen, auxiliar, destino)`.",
          "Segunda llamada: `Hanoi(n - 1, auxiliar, destino, origen)`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            visible: true,
            stdin: "3\n",
            expectedStdout:
              "Mover disco 1 de A a C\nMover disco 2 de A a B\nMover disco 1 de C a B\nMover disco 3 de A a C\nMover disco 1 de B a A\nMover disco 2 de B a C\nMover disco 1 de A a C\nTotal: 7\n",
            description: "Tres discos",
          },
          {
            visible: false,
            stdin: "1\n",
            expectedStdout: "Mover disco 1 de A a C\nTotal: 1\n",
            description: "Un disco",
          },
          {
            visible: false,
            stdin: "2\n",
            expectedStdout:
              "Mover disco 1 de A a B\nMover disco 2 de A a C\nMover disco 1 de B a C\nTotal: 3\n",
            description: "Dos discos",
          },
          {
            visible: false,
            stdin: "4\n",
            expectedStdout:
              "Mover disco 1 de A a B\nMover disco 2 de A a C\nMover disco 1 de B a C\nMover disco 3 de A a B\nMover disco 1 de C a A\nMover disco 2 de C a B\nMover disco 1 de A a B\nMover disco 4 de A a C\nMover disco 1 de B a C\nMover disco 2 de B a A\nMover disco 1 de C a A\nMover disco 3 de B a C\nMover disco 1 de A a B\nMover disco 2 de A a C\nMover disco 1 de B a C\nTotal: 15\n",
            description: "Cuatro discos",
          },
        ],
      },
    },
  ],
});
