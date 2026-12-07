import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "capacidad-equipo",
  title: "Capacidad del equipo",
  description:
    "Calcula las horas disponibles del sprint descontando ausencias y dejando margen para imprevistos.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `Antes de elegir historias, el equipo calcula su **capacidad**: cuánto tiempo real tiene en este sprint.

- Nadie programa 8 horas diarias: hay clases, juntas y correos. Se usan **horas efectivas por día** (por ejemplo, 6).
- Se restan los **días de ausencia** de cada persona (exámenes, vacaciones, servicio social).
- Se deja un **margen** para refinamiento e imprevistos. En este curso usamos el **80 %** de la capacidad.

Ejemplo: sprint de 10 días, 6 h efectivas. Ana no falta (60 h), Luis falta 2 días (48 h), Mara falta 5 (30 h) → 138 h; para planear: 110 h.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int dias = 10;
        int horasPorDia = 6;
        string[] nombres = { "Ana", "Luis", "Mara" };
        int[] ausencias = { 0, 2, 5 };

        int total = 0;
        for (int i = 0; i < nombres.Length; i++)
        {
            int horas = (dias - ausencias[i]) * horasPorDia;
            Console.WriteLine(nombres[i] + ": " + horas + " h");
            total += horas;
        }
        Console.WriteLine("Capacidad: " + total + " h");
    }
}`,
      explanation: "La capacidad es la suma de las horas reales de cada persona, no \"personas × días × 8\".",
      runnable: true,
      expectedOutput: `Ana: 60 h
Luis: 48 h
Mara: 30 h
Capacidad: 138 h`,
    },
    {
      type: "quiz",
      question: "¿Por qué no se planea el sprint al 100 % de la capacidad?",
      options: [
        "Porque el equipo es flojo",
        "Porque siempre surgen imprevistos, refinamiento y apoyo entre compañeros",
        "Porque Scrum prohíbe trabajar más de 4 horas",
        "Porque el Scrum Master se queda con el 20 %",
      ],
      correctIndex: 1,
      explanation: "Planear al límite convierte cualquier imprevisto en un sprint fallido; el margen protege el objetivo.",
    },
    {
      type: "fill_blank",
      prompt: "Completa: las horas de una persona son sus días disponibles por las horas efectivas, y se acumulan en `total`.",
      template: `int horas = (dias - {{0}}) * horasPorDia;
total {{1}} horas;`,
      blanks: [{ answer: "ausencias" }, { answer: "+=" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Calcula la capacidad del sprint

**Entrada:**
1. Una línea \`dias horasPorDia\`.
2. Una línea con \`n\`.
3. \`n\` líneas \`nombre ausencias\` (días que la persona no estará).

**Reglas:** horas de cada persona = \`(dias - ausencias) * horasPorDia\`, pero nunca menos de 0.

**Salida:**
1. Una línea por persona: \`nombre: H h\`.
2. \`Capacidad del equipo: T h\`.
3. \`Capacidad para el sprint (80%): P h\`, con \`P = T * 80 / 100\` (división entera).`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        string[] datos = Console.ReadLine().Split(' ');
        int dias = int.Parse(datos[0]);
        int horasPorDia = int.Parse(datos[1]);
        int n = int.Parse(Console.ReadLine());

        int total = 0;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            // TODO: calcula las horas de la persona
        }

        // TODO: imprime la capacidad y el 80 %
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        string[] datos = Console.ReadLine().Split(' ');
        int dias = int.Parse(datos[0]);
        int horasPorDia = int.Parse(datos[1]);
        int n = int.Parse(Console.ReadLine());

        int total = 0;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            string nombre = p[0];
            int ausencias = int.Parse(p[1]);
            int horas = Math.Max(0, (dias - ausencias) * horasPorDia);
            Console.WriteLine(nombre + ": " + horas + " h");
            total += horas;
        }

        Console.WriteLine("Capacidad del equipo: " + total + " h");
        Console.WriteLine("Capacidad para el sprint (80%): " + (total * 80 / 100) + " h");
    }
}`,
        hints: [
          "¿Qué pasa si alguien falta más días de los que dura el sprint?",
          "`Math.Max(0, ...)` evita horas negativas.",
          "Multiplica por 80 antes de dividir entre 100.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "10 6\n3\nAna 0\nLuis 2\nMara 5\n",
            expectedStdout:
              "Ana: 60 h\nLuis: 48 h\nMara: 30 h\nCapacidad del equipo: 138 h\nCapacidad para el sprint (80%): 110 h\n",
            visible: true,
            description: "Ejemplo de la teoría",
          },
          {
            stdin: "5 5\n2\nIvan 1\nSofi 0\n",
            expectedStdout: "Ivan: 20 h\nSofi: 25 h\nCapacidad del equipo: 45 h\nCapacidad para el sprint (80%): 36 h\n",
            visible: false,
            description: "Sprint de una semana",
          },
          {
            stdin: "5 4\n1\nTeo 7\n",
            expectedStdout: "Teo: 0 h\nCapacidad del equipo: 0 h\nCapacidad para el sprint (80%): 0 h\n",
            visible: false,
            description: "Ausencias mayores que el sprint",
          },
        ],
      },
    },
  ],
});
