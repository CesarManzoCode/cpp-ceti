import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "eventos-timebox",
  title: "Eventos de Scrum y su time-box",
  description:
    "Calcula la duración máxima de cada evento según el largo del sprint y detecta los que se exceden.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `Scrum tiene cinco eventos, cada uno con un **time-box** (duración máxima):

| Evento | Máximo para un sprint de 1 mes (4 semanas) |
| --- | --- |
| Sprint | 1 mes o menos; contiene a los demás |
| Sprint Planning | 8 horas |
| Daily Scrum | 15 minutos, todos los días |
| Sprint Review | 4 horas |
| Sprint Retrospective | 3 horas |

Para sprints más cortos los eventos suelen ser más cortos. En este curso usamos la regla proporcional por semana: **Planning 120 min, Review 60 min y Retro 45 min por semana de sprint**. La Daily siempre dura 15 min como máximo.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int semanas = 2;
        Console.WriteLine("Sprint Planning: " + (120 * semanas) + " min");
        Console.WriteLine("Daily Scrum: 15 min");
        Console.WriteLine("Sprint Review: " + (60 * semanas) + " min");
        Console.WriteLine("Retrospectiva: " + (45 * semanas) + " min");
    }
}`,
      explanation: "Para un sprint de 2 semanas, cada time-box es la mitad del de un sprint de un mes, salvo la Daily.",
      runnable: true,
      expectedOutput: `Sprint Planning: 240 min
Daily Scrum: 15 min
Sprint Review: 120 min
Retrospectiva: 90 min`,
    },
    {
      type: "code_completion",
      prompt: "Ordena los eventos como ocurren dentro de un sprint.",
      lines: [
        "Sprint Planning",
        "Daily Scrum (cada día de trabajo)",
        "Sprint Review",
        "Sprint Retrospective",
      ],
      explanation:
        "Se planea, se trabaja con inspección diaria, se revisa el incremento y al final se mejora la forma de trabajar.",
    },
    {
      type: "quiz",
      question: "Un equipo con sprints de 1 semana pregunta cuánto dura su Daily Scrum. ¿Qué le respondes?",
      options: ["5 minutos", "15 minutos como máximo", "1 hora", "Lo que haga falta"],
      correctIndex: 1,
      explanation: "La Daily no escala con el sprint: siempre es de 15 minutos como máximo.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa los minutos por semana de cada evento según la regla del curso (Planning, Review, Retro) y el máximo fijo de la Daily.",
      template: `static int Maximo(string evento, int semanas)
{
    if (evento == "PLANNING") return {{0}} * semanas;
    if (evento == "REVIEW") return {{1}} * semanas;
    if (evento == "RETRO") return {{2}} * semanas;
    return {{3}}; // DAILY
}`,
      blanks: [{ answer: "120" }, { answer: "60" }, { answer: "45" }, { answer: "15" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿Respetamos el time-box?

El Scrum Master registró cuánto duraron algunos eventos. Compáralos con su máximo.

**Entrada:**
1. Una línea con las semanas del sprint \`w\` (1 a 4).
2. Una línea con \`n\`.
3. \`n\` líneas \`EVENTO minutos\`, donde EVENTO es \`PLANNING\`, \`DAILY\`, \`REVIEW\` o \`RETRO\`.

**Máximos:** PLANNING \`120*w\`, REVIEW \`60*w\`, RETRO \`45*w\`, DAILY \`15\`.

**Salida:** una línea por registro:
- \`EVENTO: OK\` si duró igual o menos que su máximo;
- \`EVENTO: excede por X min\` en otro caso.`,
        starterCode: `using System;

class Program
{
    static int Maximo(string evento, int semanas)
    {
        // TODO: devuelve el time-box del evento
        return 0;
    }

    static void Main()
    {
        int semanas = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] datos = Console.ReadLine().Split(' ');
            string evento = datos[0];
            int minutos = int.Parse(datos[1]);
            // TODO: compara contra Maximo(evento, semanas)
        }
    }
}`,
        solutionCode: `using System;

class Program
{
    static int Maximo(string evento, int semanas)
    {
        if (evento == "PLANNING") return 120 * semanas;
        if (evento == "REVIEW") return 60 * semanas;
        if (evento == "RETRO") return 45 * semanas;
        return 15;
    }

    static void Main()
    {
        int semanas = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] datos = Console.ReadLine().Split(' ');
            string evento = datos[0];
            int minutos = int.Parse(datos[1]);
            int maximo = Maximo(evento, semanas);

            if (minutos <= maximo)
            {
                Console.WriteLine(evento + ": OK");
            }
            else
            {
                Console.WriteLine(evento + ": excede por " + (minutos - maximo) + " min");
            }
        }
    }
}`,
        hints: [
          "¿Cuál es el único evento cuyo máximo no depende de las semanas?",
          "Calcula el máximo con una función y compáralo con `<=`.",
          "El exceso es `minutos - maximo`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "2\n3\nPLANNING 200\nDAILY 20\nRETRO 90\n",
            expectedStdout: "PLANNING: OK\nDAILY: excede por 5 min\nRETRO: OK\n",
            visible: true,
            description: "Sprint de 2 semanas",
          },
          {
            stdin: "1\n2\nREVIEW 75\nPLANNING 120\n",
            expectedStdout: "REVIEW: excede por 15 min\nPLANNING: OK\n",
            visible: false,
            description: "Sprint de 1 semana",
          },
          {
            stdin: "4\n4\nPLANNING 480\nREVIEW 241\nRETRO 100\nDAILY 15\n",
            expectedStdout: "PLANNING: OK\nREVIEW: excede por 1 min\nRETRO: OK\nDAILY: OK\n",
            visible: false,
            description: "Sprint de un mes con fronteras exactas",
          },
        ],
      },
    },
  ],
});
