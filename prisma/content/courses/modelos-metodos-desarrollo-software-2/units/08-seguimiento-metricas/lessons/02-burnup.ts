import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "burnup",
  title: "Burnup: avance y alcance por separado",
  description:
    "Construye un burnup que separa lo terminado del alcance total y revela cuando el alcance crece.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `El burndown tiene un punto ciego: si el PO agrega 6 puntos el mismo día que el equipo termina 6, la línea no se mueve y parece que nadie trabajó.

El **burnup** dibuja **dos líneas**:
- **Hecho:** puntos terminados acumulados (sube).
- **Alcance:** total de puntos comprometidos (puede subir o bajar).

Cuando las líneas se juntan, se terminó. Si la línea de alcance sube cada pocos días, el problema no es la velocidad: es que el **alcance cambia** y hay que conversarlo con el PO.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int[] hecho = { 5, 9, 15 };
        int[] alcance = { 30, 30, 36 };

        for (int i = 0; i < hecho.Length; i++)
        {
            Console.WriteLine("Día " + (i + 1) + ": " + hecho[i] + "/" + alcance[i]);
        }
    }
}`,
      explanation: "El día 3 el alcance creció de 30 a 36: el burnup lo muestra; un burndown lo habría escondido.",
      runnable: true,
      expectedOutput: `Día 1: 5/30
Día 2: 9/30
Día 3: 15/36`,
    },
    {
      type: "quiz",
      question: "¿Qué ventaja tiene el burnup sobre el burndown?",
      options: [
        "Es más bonito",
        "Muestra por separado el trabajo terminado y los cambios de alcance",
        "No necesita estimaciones",
        "Sólo lo puede leer el Scrum Master",
      ],
      correctIndex: 1,
      explanation: "Separar las dos líneas permite distinguir \"vamos lento\" de \"nos siguen agregando trabajo\".",
    },
    {
      type: "fill_blank",
      prompt: "Completa: el porcentaje de avance multiplica por 100 antes de dividir, y un cambio se detecta comparando con el alcance del día anterior.",
      template: `int porcentaje = hecho * {{0}} / alcance;
if (alcance != {{1}})
{
    cambios++;
}`,
      blanks: [{ answer: "100" }, { answer: "alcanceAnterior" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Burnup con cambios de alcance

**Entrada:** una línea con \`n\` (días); después \`n\` líneas \`hecho alcance\` (hecho es acumulado).

**Salida:**
1. Por cada día \`k\`: \`Día k: H de A (P%)\`, con \`P = H * 100 / A\` (división entera).
2. \`Cambios de alcance: c\` (días, a partir del segundo, cuyo alcance es distinto al del día anterior).
3. \`Alcance inicial: A1, final: An\`.`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int alcanceInicial = 0;
        int alcanceAnterior = 0;
        int cambios = 0;

        for (int dia = 1; dia <= n; dia++)
        {
            string[] d = Console.ReadLine().Split(' ');
            int hecho = int.Parse(d[0]);
            int alcance = int.Parse(d[1]);
            // TODO: imprime el día y detecta cambios de alcance
        }

        // TODO: imprime el resumen
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int alcanceInicial = 0;
        int alcanceAnterior = 0;
        int cambios = 0;

        for (int dia = 1; dia <= n; dia++)
        {
            string[] d = Console.ReadLine().Split(' ');
            int hecho = int.Parse(d[0]);
            int alcance = int.Parse(d[1]);

            int porcentaje = hecho * 100 / alcance;
            Console.WriteLine("Día " + dia + ": " + hecho + " de " + alcance + " (" + porcentaje + "%)");

            if (dia == 1)
            {
                alcanceInicial = alcance;
            }
            else if (alcance != alcanceAnterior)
            {
                cambios++;
            }
            alcanceAnterior = alcance;
        }

        Console.WriteLine("Cambios de alcance: " + cambios);
        Console.WriteLine("Alcance inicial: " + alcanceInicial + ", final: " + alcanceAnterior);
    }
}`,
        hints: [
          "¿Con qué comparas el alcance del día 1?",
          "Guarda el alcance de cada día para compararlo con el siguiente.",
          "Al terminar el ciclo, `alcanceAnterior` es el alcance final.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: "4\n5 30\n9 30\n15 36\n20 36\n",
            expectedStdout:
              "Día 1: 5 de 30 (16%)\nDía 2: 9 de 30 (30%)\nDía 3: 15 de 36 (41%)\nDía 4: 20 de 36 (55%)\nCambios de alcance: 1\nAlcance inicial: 30, final: 36\n",
            visible: true,
            description: "El alcance crece una vez",
          },
          {
            stdin: "3\n0 10\n5 12\n12 12\n",
            expectedStdout:
              "Día 1: 0 de 10 (0%)\nDía 2: 5 de 12 (41%)\nDía 3: 12 de 12 (100%)\nCambios de alcance: 1\nAlcance inicial: 10, final: 12\n",
            visible: false,
            description: "Se completa tras un cambio",
          },
          {
            stdin: "2\n4 20\n8 18\n",
            expectedStdout: "Día 1: 4 de 20 (20%)\nDía 2: 8 de 18 (44%)\nCambios de alcance: 1\nAlcance inicial: 20, final: 18\n",
            visible: false,
            description: "El alcance se reduce",
          },
          {
            stdin: "1\n3 3\n",
            expectedStdout: "Día 1: 3 de 3 (100%)\nCambios de alcance: 0\nAlcance inicial: 3, final: 3\n",
            visible: false,
            description: "Un solo día",
          },
        ],
      },
    },
  ],
});
