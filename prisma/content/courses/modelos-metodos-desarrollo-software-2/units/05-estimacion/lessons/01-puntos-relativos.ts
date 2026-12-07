import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "puntos-relativos",
  title: "Puntos de historia: tamaño relativo",
  description:
    "Estima comparando contra una historia de referencia en lugar de adivinar horas.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `En MM I estimaste tareas en horas. En Scrum es común estimar historias en **puntos de historia**: un número que expresa el **tamaño relativo** combinando esfuerzo, complejidad e incertidumbre.

La clave es comparar contra una **historia de referencia** que todo el equipo conoce:

> "Consultar mi horario" vale **3 puntos**. "Consultar y descargar mi boleta en PDF" se siente como **el doble** → 6 puntos.

Comparar es más fácil y más rápido que adivinar horas, y no depende de quién programe la historia.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int referencia = 3;

        Console.WriteLine("Igual que la referencia: " + referencia);
        Console.WriteLine("El doble: " + (referencia * 2));
        Console.WriteLine("La mitad: " + (referencia / 2));
    }
}`,
      explanation: "Con enteros, la mitad de 3 es 1: los puntos no buscan exactitud, buscan un orden de magnitud compartido.",
      runnable: true,
      expectedOutput: `Igual que la referencia: 3
El doble: 6
La mitad: 1`,
    },
    {
      type: "matching",
      prompt: "Empareja cada ingrediente de un punto de historia con su descripción.",
      pairs: [
        { left: "Esfuerzo", right: "Cuánto trabajo hay que hacer" },
        { left: "Complejidad", right: "Qué tan difícil es razonarlo" },
        { left: "Incertidumbre", right: "Cuánto no sabemos todavía" },
        { left: "Historia de referencia", right: "El punto de comparación acordado" },
      ],
      explanation: "Un punto resume los tres ingredientes en relación con la referencia.",
    },
    {
      type: "quiz",
      question: "¿Por qué muchos equipos prefieren puntos en lugar de horas para estimar historias?",
      options: [
        "Porque los puntos se pueden cobrar al cliente",
        "Porque comparar tamaños relativos es más rápido y no depende de quién haga el trabajo",
        "Porque las horas están prohibidas en Scrum",
        "Porque un punto siempre equivale a 8 horas",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Los puntos son una herramienta interna de planeación, no una tarifa.",
        "",
        "Scrum no prescribe una unidad de estimación; las horas se siguen usando para tareas.",
        "Si un punto fuera un número fijo de horas, serían horas con otro nombre.",
      ],
      explanation: "La estimación relativa es más estable y se calibra con la velocidad real del equipo.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la función: la mitad divide entre 2 (mínimo 1 punto), el doble multiplica por 2 y `IGUAL` devuelve la referencia.",
      template: `static int Puntos(int referencia, string tamano)
{
    if (tamano == "MITAD") return Math.Max(1, referencia / {{0}});
    if (tamano == "DOBLE") return referencia * {{1}};
    if (tamano == "TRIPLE") return referencia * 3;
    return {{2}};
}`,
      blanks: [{ answer: "2" }, { answer: "2" }, { answer: "referencia" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Estima contra la referencia

**Entrada:**
1. Una línea con los puntos de la historia de referencia.
2. Una línea con \`n\`.
3. \`n\` líneas \`id TAMANO\`, donde TAMANO es \`MITAD\`, \`IGUAL\`, \`DOBLE\` o \`TRIPLE\`.

**Reglas:** MITAD = referencia / 2 (división entera, pero nunca menos de 1); IGUAL = referencia; DOBLE = ×2; TRIPLE = ×3.

**Salida:** \`id -> P pts\` por historia y al final \`Total: S pts\`.`,
        starterCode: `using System;

class Program
{
    static int Puntos(int referencia, string tamano)
    {
        // TODO
        return 0;
    }

    static void Main()
    {
        int referencia = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        int total = 0;
        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            // TODO: calcula, imprime y acumula
        }
        Console.WriteLine("Total: " + total + " pts");
    }
}`,
        solutionCode: `using System;

class Program
{
    static int Puntos(int referencia, string tamano)
    {
        if (tamano == "MITAD") return Math.Max(1, referencia / 2);
        if (tamano == "DOBLE") return referencia * 2;
        if (tamano == "TRIPLE") return referencia * 3;
        return referencia;
    }

    static void Main()
    {
        int referencia = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        int total = 0;
        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            int p = Puntos(referencia, d[1]);
            Console.WriteLine(d[0] + " -> " + p + " pts");
            total += p;
        }
        Console.WriteLine("Total: " + total + " pts");
    }
}`,
        hints: [
          "¿Cuánto es la mitad de 1 con división entera?",
          "`Math.Max(1, referencia / 2)` evita historias de 0 puntos.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: "3\n3\nH1 DOBLE\nH2 IGUAL\nH3 MITAD\n",
            expectedStdout: "H1 -> 6 pts\nH2 -> 3 pts\nH3 -> 1 pts\nTotal: 10 pts\n",
            visible: true,
            description: "Referencia de 3 puntos",
          },
          {
            stdin: "5\n2\nA TRIPLE\nB MITAD\n",
            expectedStdout: "A -> 15 pts\nB -> 2 pts\nTotal: 17 pts\n",
            visible: false,
            description: "Mitad con división entera",
          },
          {
            stdin: "1\n1\nZ MITAD\n",
            expectedStdout: "Z -> 1 pts\nTotal: 1 pts\n",
            visible: false,
            description: "Nunca menos de 1 punto",
          },
        ],
      },
    },
  ],
});
