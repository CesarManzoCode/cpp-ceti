import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "burndown",
  title: "Burndown: lo que falta, día a día",
  description:
    "Construye el burndown de un sprint y compáralo con la línea ideal para detectar atrasos a tiempo.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `En MM I comparaste avance real contra planeado con un Gantt. En Scrum la herramienta clásica es el **burndown**: una gráfica de los **puntos que faltan** al final de cada día del sprint.

- La **línea ideal** baja en partes iguales desde el total hasta 0 el último día.
- La **línea real** baja cuando una historia se **termina** (no cuando se empieza).

En este curso, el ideal del día \`k\` de un sprint de \`d\` días con \`T\` puntos es: **T − T·k / d** (división entera).

Si la línea real queda **arriba** de la ideal, el equipo va atrasado. Verlo el día 3 permite adaptar; verlo el día 10 sólo permite lamentarse.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int total = 20;
        int[] hechos = { 3, 7, 4, 6 };

        int restante = total;
        for (int dia = 1; dia <= hechos.Length; dia++)
        {
            restante -= hechos[dia - 1];
            Console.WriteLine("Día " + dia + ": " + restante);
        }
    }
}`,
      explanation: "Cada día se resta lo terminado; el último día llega a 0 si se cumplió todo el compromiso.",
      runnable: true,
      expectedOutput: `Día 1: 17
Día 2: 10
Día 3: 6
Día 4: 0`,
    },
    {
      type: "quiz",
      question: "El burndown se queda plano tres días seguidos. ¿Qué es lo más probable?",
      options: [
        "El equipo terminó todo",
        "Hay trabajo empezado que no se termina: posibles impedimentos o demasiado WIP",
        "El sprint se canceló",
        "La línea ideal está mal dibujada",
      ],
      correctIndex: 1,
      explanation: "Un burndown plano significa que nada llegó a TERMINADO; hay que revisar el tablero en la Daily.",
    },
    {
      type: "fill_blank",
      prompt: "Completa: lo terminado se resta del restante y el ideal usa el número de día.",
      template: `restante {{0}} hechos[dia - 1];
int ideal = total - total * {{1}} / dias;`,
      blanks: [{ answer: "-=" }, { answer: "dia" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Burndown contra la línea ideal

**Entrada:**
1. Una línea \`T d\`: puntos comprometidos y días del sprint.
2. Una línea con \`d\` enteros: puntos terminados cada día.

**Salida:**
1. Por cada día \`k\`: \`Día k: real R, ideal I\`, agregando \` (atrasado)\` si \`R > I\`. \`R\` es lo que falta al final del día e \`I = T - T * k / d\` (división entera).
2. Al final: \`Sprint completado\` si lo que falta es 0; si no, \`Quedaron X puntos sin terminar\`.`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        string[] datos = Console.ReadLine().Split(' ');
        int total = int.Parse(datos[0]);
        int dias = int.Parse(datos[1]);
        string[] hechos = Console.ReadLine().Split(' ');

        int restante = total;
        for (int dia = 1; dia <= dias; dia++)
        {
            // TODO: actualiza el restante, calcula el ideal e imprime
        }

        // TODO: imprime el cierre
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        string[] datos = Console.ReadLine().Split(' ');
        int total = int.Parse(datos[0]);
        int dias = int.Parse(datos[1]);
        string[] hechos = Console.ReadLine().Split(' ');

        int restante = total;
        for (int dia = 1; dia <= dias; dia++)
        {
            restante -= int.Parse(hechos[dia - 1]);
            int ideal = total - total * dia / dias;
            string linea = "Día " + dia + ": real " + restante + ", ideal " + ideal;
            if (restante > ideal)
            {
                linea += " (atrasado)";
            }
            Console.WriteLine(linea);
        }

        if (restante == 0)
        {
            Console.WriteLine("Sprint completado");
        }
        else
        {
            Console.WriteLine("Quedaron " + restante + " puntos sin terminar");
        }
    }
}`,
        hints: [
          "¿En qué orden multiplicas y divides para calcular el ideal con enteros?",
          "Calcula `total * dia` primero y luego divide entre `dias`.",
          "Ir igual que el ideal no es ir atrasado: usa `>`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "20 4\n3 7 4 6\n",
            expectedStdout:
              "Día 1: real 17, ideal 15 (atrasado)\nDía 2: real 10, ideal 10\nDía 3: real 6, ideal 5 (atrasado)\nDía 4: real 0, ideal 0\nSprint completado\n",
            visible: true,
            description: "Sprint que se completa",
          },
          {
            stdin: "30 5\n0 10 10 2 3\n",
            expectedStdout:
              "Día 1: real 30, ideal 24 (atrasado)\nDía 2: real 20, ideal 18 (atrasado)\nDía 3: real 10, ideal 12\nDía 4: real 8, ideal 6 (atrasado)\nDía 5: real 5, ideal 0 (atrasado)\nQuedaron 5 puntos sin terminar\n",
            visible: false,
            description: "Sprint incompleto",
          },
          {
            stdin: "10 3\n10 0 0\n",
            expectedStdout: "Día 1: real 0, ideal 7\nDía 2: real 0, ideal 4\nDía 3: real 0, ideal 0\nSprint completado\n",
            visible: false,
            description: "Todo terminado el primer día; ideal con división entera",
          },
        ],
      },
    },
  ],
});
