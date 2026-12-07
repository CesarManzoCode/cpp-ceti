import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "criterios-aceptacion",
  title: "Criterios Dado / Cuando / Entonces en una historia",
  description:
    "Convierte los criterios de aceptación de una historia en escenarios que el código puede comprobar.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `En MM I usaste **Dado / Cuando / Entonces** para requisitos. En una historia, esos criterios son la parte de **confirmación**: el PO los acuerda con el equipo y definen cuándo la historia hace lo que debe.

Historia: *Como alumno, quiero solicitar la beca de excelencia para pagar menos colegiatura.*

- **Dado** un alumno con promedio 95 y 1 falta, **cuando** solicita la beca, **entonces** queda APROBADA.
- **Dado** un alumno con promedio 95 y 5 faltas, **cuando** solicita la beca, **entonces** queda RECHAZADA.

Regla acordada: se aprueba si el promedio (0 a 100) es **al menos 90** y las faltas son **3 o menos**. Cada criterio es un **escenario de prueba**.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static string Beca(int promedio, int faltas)
    {
        return (promedio >= 90 && faltas <= 3) ? "APROBADA" : "RECHAZADA";
    }

    static void Main()
    {
        Console.WriteLine("Dado promedio 95 y 1 falta, entonces: " + Beca(95, 1));
        Console.WriteLine("Dado promedio 95 y 5 faltas, entonces: " + Beca(95, 5));
    }
}`,
      explanation: "Cada criterio se traduce en una llamada con datos concretos y un resultado esperado.",
      runnable: true,
      expectedOutput: `Dado promedio 95 y 1 falta, entonces: APROBADA
Dado promedio 95 y 5 faltas, entonces: RECHAZADA`,
    },
    {
      type: "code_completion",
      prompt: "Ordena las líneas del criterio de aceptación.",
      lines: [
        "Dado que el alumno tiene promedio de 92",
        "Y tiene 2 faltas en el semestre",
        "Cuando solicita la beca de excelencia",
        "Entonces la solicitud queda APROBADA",
      ],
      explanation: "Primero el contexto (Dado, Y), luego la acción (Cuando) y al final el resultado observable (Entonces).",
    },
    {
      type: "quiz",
      question: "¿Cuál criterio de aceptación se puede comprobar?",
      options: [
        "Entonces el sistema responde rápido",
        "Entonces la beca se calcula correctamente",
        "Entonces la solicitud queda RECHAZADA y se muestra el motivo \"faltas\"",
        "Entonces el alumno queda contento",
      ],
      correctIndex: 2,
      explanation: "Indica un estado y un mensaje concretos; los demás dependen de interpretaciones.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el escenario: compara el resultado real con la variable `esperado` y usa el operador correcto para \"3 faltas o menos\".",
      template: `static string Beca(int promedio, int faltas)
{
    return (promedio >= 90 && faltas {{0}} 3) ? "APROBADA" : "RECHAZADA";
}

string real = Beca(promedio, faltas);
Console.WriteLine(real == {{1}} ? "PASA" : "FALLA");`,
      blanks: [{ answer: "<=" }, { answer: "esperado" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Escenarios ejecutables

Implementa la regla de la beca (promedio \`>= 90\` y faltas \`<= 3\` → \`APROBADA\`; si no, \`RECHAZADA\`) y úsala para revisar escenarios escritos por el PO.

**Entrada:** una línea con \`n\`; después \`n\` líneas \`promedio faltas esperado\`.

**Salida:**
- Por cada escenario \`k\` (desde 1): \`Escenario k: PASA\` si el resultado real coincide con el esperado, o \`Escenario k: FALLA (esperado E, obtenido O)\`.
- Al final: \`Criterios cumplidos: a de n\`.`,
        starterCode: `using System;

class Program
{
    static string Beca(int promedio, int faltas)
    {
        // TODO: aplica la regla
        return "";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int cumplidos = 0;
        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            int promedio = int.Parse(d[0]);
            int faltas = int.Parse(d[1]);
            string esperado = d[2];
            // TODO: compara y reporta
        }
        Console.WriteLine("Criterios cumplidos: " + cumplidos + " de " + n);
    }
}`,
        solutionCode: `using System;

class Program
{
    static string Beca(int promedio, int faltas)
    {
        return (promedio >= 90 && faltas <= 3) ? "APROBADA" : "RECHAZADA";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int cumplidos = 0;
        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            int promedio = int.Parse(d[0]);
            int faltas = int.Parse(d[1]);
            string esperado = d[2];
            string real = Beca(promedio, faltas);

            if (real == esperado)
            {
                Console.WriteLine("Escenario " + (i + 1) + ": PASA");
                cumplidos++;
            }
            else
            {
                Console.WriteLine("Escenario " + (i + 1) + ": FALLA (esperado " + esperado + ", obtenido " + real + ")");
            }
        }
        Console.WriteLine("Criterios cumplidos: " + cumplidos + " de " + n);
    }
}`,
        hints: [
          "¿Qué pasa con un promedio de exactamente 90?",
          "Calcula `real` con la función y compáralo con `esperado` como texto.",
          "Sólo los escenarios que pasan suman a `cumplidos`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "3\n95 1 APROBADA\n89 0 APROBADA\n90 3 APROBADA\n",
            expectedStdout:
              "Escenario 1: PASA\nEscenario 2: FALLA (esperado APROBADA, obtenido RECHAZADA)\nEscenario 3: PASA\nCriterios cumplidos: 2 de 3\n",
            visible: true,
            description: "Fronteras de promedio y faltas",
          },
          {
            stdin: "2\n100 4 RECHAZADA\n70 0 RECHAZADA\n",
            expectedStdout: "Escenario 1: PASA\nEscenario 2: PASA\nCriterios cumplidos: 2 de 2\n",
            visible: false,
            description: "Rechazos correctos",
          },
          {
            stdin: "1\n91 2 RECHAZADA\n",
            expectedStdout:
              "Escenario 1: FALLA (esperado RECHAZADA, obtenido APROBADA)\nCriterios cumplidos: 0 de 1\n",
            visible: false,
            description: "Escenario mal escrito",
          },
        ],
      },
    },
  ],
});
