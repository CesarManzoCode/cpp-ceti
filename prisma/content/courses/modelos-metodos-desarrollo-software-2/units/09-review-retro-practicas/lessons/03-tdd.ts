import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "tdd",
  title: "TDD: rojo, verde, refactor",
  description:
    "Practica el ciclo de desarrollo guiado por pruebas con un mini corredor de pruebas en consola.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `Scrum no dice cómo programar, pero los equipos ágiles suelen apoyarse en prácticas técnicas. Una de las más importantes es **TDD** (*Test-Driven Development*):

1. **Rojo:** escribe una prueba pequeña que falle (la función todavía no existe o no hace eso).
2. **Verde:** escribe el código **mínimo** para que pase.
3. **Refactor:** mejora el código sin cambiar su comportamiento; las pruebas te avisan si rompiste algo.

En MM I escribiste casos de prueba después de programar. En TDD la prueba va **primero** y guía el diseño.

Regla de ejemplo, estacionamiento del plantel: 0 minutos → $0; hasta 60 minutos → $15; cada hora adicional **o fracción** → +$10.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static int Tarifa(int minutos)
    {
        if (minutos == 0) return 0;
        if (minutos <= 60) return 15;
        int horasExtra = (minutos - 60 + 59) / 60;
        return 15 + 10 * horasExtra;
    }

    static void Probar(int minutos, int esperado)
    {
        int obtenido = Tarifa(minutos);
        string estado = obtenido == esperado ? " VERDE" : " ROJO";
        Console.WriteLine("Tarifa(" + minutos + ") = " + obtenido + estado);
    }

    static void Main()
    {
        Probar(30, 15);
        Probar(61, 25);
        Probar(125, 35);
    }
}`,
      explanation: "`Probar` es un corredor de pruebas mínimo: compara lo obtenido contra lo esperado y reporta VERDE o ROJO.",
      runnable: true,
      expectedOutput: `Tarifa(30) = 15 VERDE
Tarifa(61) = 25 VERDE
Tarifa(125) = 35 VERDE`,
    },
    {
      type: "code_completion",
      prompt: "Ordena el ciclo de TDD.",
      lines: [
        "Escribir una prueba que falla (rojo)",
        "Escribir el código mínimo para que pase (verde)",
        "Refactorizar sin cambiar el comportamiento",
        "Repetir con la siguiente prueba",
      ],
      explanation: "Ciclos cortos: una prueba a la vez, siempre regresando a verde antes de seguir.",
    },
    {
      type: "quiz",
      question: "En el paso \"verde\" de TDD, ¿cuánto código escribes?",
      options: [
        "Toda la funcionalidad que imagines",
        "El mínimo necesario para que la prueba pase",
        "Ninguno: sólo pruebas",
        "El código y la documentación completa",
      ],
      correctIndex: 1,
      explanation: "El código mínimo mantiene el diseño simple; las siguientes pruebas lo hacen crecer.",
    },
    {
      type: "fill_blank",
      prompt: "Completa el cobro por horas adicionales: redondea hacia arriba cada fracción de hora y cobra $10 por hora.",
      template: `int horasExtra = (minutos - 60 + {{0}}) / 60;
return 15 + {{1}} * horasExtra;`,
      blanks: [{ answer: "59" }, { answer: "10" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Corredor de pruebas

Implementa \`Tarifa(minutos)\` con la regla del estacionamiento (0 → 0; hasta 60 → 15; cada hora adicional o fracción → +10) y un corredor que revise casos escritos por el equipo. Algunos casos pueden estar **mal escritos**: tu función debe seguir la regla, no el caso.

**Entrada:** una línea con \`n\`; después \`n\` líneas \`minutos esperado\`.

**Salida:**
1. Por prueba \`k\`: \`Prueba k: VERDE\` o \`Prueba k: ROJO (esperado E, obtenido O)\`.
2. \`Verdes: v de n\`.`,
        starterCode: `using System;

class Program
{
    static int Tarifa(int minutos)
    {
        // TODO: aplica la regla
        return 0;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int verdes = 0;
        for (int k = 1; k <= n; k++)
        {
            string[] d = Console.ReadLine().Split(' ');
            int minutos = int.Parse(d[0]);
            int esperado = int.Parse(d[1]);
            // TODO: corre la prueba
        }
        Console.WriteLine("Verdes: " + verdes + " de " + n);
    }
}`,
        solutionCode: `using System;

class Program
{
    static int Tarifa(int minutos)
    {
        if (minutos == 0) return 0;
        if (minutos <= 60) return 15;
        int horasExtra = (minutos - 60 + 59) / 60;
        return 15 + 10 * horasExtra;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int verdes = 0;
        for (int k = 1; k <= n; k++)
        {
            string[] d = Console.ReadLine().Split(' ');
            int minutos = int.Parse(d[0]);
            int esperado = int.Parse(d[1]);
            int obtenido = Tarifa(minutos);

            if (obtenido == esperado)
            {
                Console.WriteLine("Prueba " + k + ": VERDE");
                verdes++;
            }
            else
            {
                Console.WriteLine("Prueba " + k + ": ROJO (esperado " + esperado + ", obtenido " + obtenido + ")");
            }
        }
        Console.WriteLine("Verdes: " + verdes + " de " + n);
    }
}`,
        hints: [
          "¿Cuánto se cobra por 61 minutos: una hora extra o ninguna?",
          "Para redondear hacia arriba las horas extra usa `(minutos - 60 + 59) / 60`.",
          "No ajustes la función a un caso mal escrito: el reporte debe mostrarlo en ROJO.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "3\n45 15\n61 25\n120 35\n",
            expectedStdout: "Prueba 1: VERDE\nPrueba 2: VERDE\nPrueba 3: ROJO (esperado 35, obtenido 25)\nVerdes: 2 de 3\n",
            visible: true,
            description: "Un caso mal escrito",
          },
          {
            stdin: "2\n0 0\n60 15\n",
            expectedStdout: "Prueba 1: VERDE\nPrueba 2: VERDE\nVerdes: 2 de 2\n",
            visible: false,
            description: "Fronteras 0 y 60",
          },
          {
            stdin: "2\n181 45\n0 15\n",
            expectedStdout: "Prueba 1: VERDE\nPrueba 2: ROJO (esperado 15, obtenido 0)\nVerdes: 1 de 2\n",
            visible: false,
            description: "Tres horas extra y cero minutos",
          },
        ],
      },
    },
  ],
});
