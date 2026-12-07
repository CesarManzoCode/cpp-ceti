import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "valor-esfuerzo",
  title: "Matriz valor / esfuerzo",
  description:
    "Ubica cada historia en un cuadrante de valor y esfuerzo para encontrar las ganancias rápidas.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `Una forma rápida de priorizar es calificar cada historia de 1 a 10 en **valor** y en **esfuerzo**, y ubicarla en una matriz:

|  | Esfuerzo bajo (≤ 5) | Esfuerzo alto (> 5) |
| --- | --- | --- |
| **Valor alto (≥ 6)** | GANANCIA RÁPIDA | PROYECTO MAYOR |
| **Valor bajo (< 6)** | RELLENO | EVITAR |

Las **ganancias rápidas** van primero; los **proyectos mayores** se planean y se dividen; los **rellenos** entran si sobra capacidad; lo que hay que **evitar** se cuestiona con el PO.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static string Cuadrante(int valor, int esfuerzo)
    {
        if (valor >= 6 && esfuerzo <= 5) return "GANANCIA RÁPIDA";
        if (valor >= 6) return "PROYECTO MAYOR";
        if (esfuerzo <= 5) return "RELLENO";
        return "EVITAR";
    }

    static void Main()
    {
        Console.WriteLine("Login con credencial: " + Cuadrante(8, 2));
        Console.WriteLine("Pagos en línea: " + Cuadrante(9, 8));
        Console.WriteLine("Cambiar color del menú: " + Cuadrante(3, 2));
        Console.WriteLine("Migrar a otro framework: " + Cuadrante(2, 9));
    }
}`,
      explanation:
        "Al revisar primero el caso más específico (valor alto y esfuerzo bajo), las condiciones siguientes pueden ser más cortas.",
      runnable: true,
      expectedOutput: `Login con credencial: GANANCIA RÁPIDA
Pagos en línea: PROYECTO MAYOR
Cambiar color del menú: RELLENO
Migrar a otro framework: EVITAR`,
    },
    {
      type: "quiz",
      question: "Una historia tiene valor 9 y esfuerzo 9. ¿Qué conviene hacer?",
      options: [
        "Descartarla",
        "Planearla con cuidado y buscar cómo dividirla",
        "Hacerla hoy mismo sin estimar",
        "Dejarla como relleno",
      ],
      correctIndex: 1,
      explanation: "Es un proyecto mayor: vale la pena, pero dividirlo reduce riesgo y entrega valor antes.",
    },
    {
      type: "fill_blank",
      prompt: "Completa los cuadrantes. Escribe los nombres en mayúsculas, como en la tabla.",
      template: `static string Cuadrante(int valor, int esfuerzo)
{
    if (valor >= 6 && esfuerzo <= 5) return "{{0}}";
    if (valor >= 6) return "{{1}}";
    if (esfuerzo <= 5) return "{{2}}";
    return "EVITAR";
}`,
      blanks: [
        { answer: "GANANCIA RÁPIDA", pattern: "GANANCIA R[AÁ]PIDA" },
        { answer: "PROYECTO MAYOR" },
        { answer: "RELLENO" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Clasifica el backlog

**Entrada:** una línea con \`n\`; después \`n\` líneas \`id valor esfuerzo\` (enteros de 1 a 10).

**Cuadrantes:** valor \`>= 6\` es alto; esfuerzo \`<= 5\` es bajo (ver la tabla de la teoría).

**Salida:**
1. Una línea por historia: \`id: CUADRANTE\` (\`GANANCIA RÁPIDA\`, \`PROYECTO MAYOR\`, \`RELLENO\` o \`EVITAR\`).
2. \`Empieza por: ids\` con los ids de las ganancias rápidas en orden de entrada separados por espacio, o \`Empieza por: (ninguna)\`.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static string Cuadrante(int valor, int esfuerzo)
    {
        // TODO
        return "";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<string> rapidas = new List<string>();
        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            // TODO: clasifica e imprime
        }
        // TODO: imprime por dónde empezar
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static string Cuadrante(int valor, int esfuerzo)
    {
        if (valor >= 6 && esfuerzo <= 5) return "GANANCIA RÁPIDA";
        if (valor >= 6) return "PROYECTO MAYOR";
        if (esfuerzo <= 5) return "RELLENO";
        return "EVITAR";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<string> rapidas = new List<string>();
        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            string id = d[0];
            string cuadrante = Cuadrante(int.Parse(d[1]), int.Parse(d[2]));
            Console.WriteLine(id + ": " + cuadrante);
            if (cuadrante == "GANANCIA RÁPIDA")
            {
                rapidas.Add(id);
            }
        }

        if (rapidas.Count == 0)
        {
            Console.WriteLine("Empieza por: (ninguna)");
        }
        else
        {
            Console.WriteLine("Empieza por: " + string.Join(" ", rapidas));
        }
    }
}`,
        hints: [
          "¿Qué combinación de valor y esfuerzo es la más atractiva?",
          "Guarda los ids de las ganancias rápidas en una lista mientras imprimes cada clasificación.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "4\nH1 8 3\nH2 7 9\nH3 2 2\nH4 4 8\n",
            expectedStdout:
              "H1: GANANCIA RÁPIDA\nH2: PROYECTO MAYOR\nH3: RELLENO\nH4: EVITAR\nEmpieza por: H1\n",
            visible: true,
            description: "Un elemento por cuadrante",
          },
          {
            stdin: "3\nA 6 5\nB 10 1\nC 5 5\n",
            expectedStdout: "A: GANANCIA RÁPIDA\nB: GANANCIA RÁPIDA\nC: RELLENO\nEmpieza por: A B\n",
            visible: false,
            description: "Fronteras 6 y 5",
          },
          {
            stdin: "1\nZ 1 10\n",
            expectedStdout: "Z: EVITAR\nEmpieza por: (ninguna)\n",
            visible: false,
            description: "Sin ganancias rápidas",
          },
        ],
      },
    },
  ],
});
