import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "sprint-backlog-tareas",
  title: "Sprint Backlog: historias y tareas",
  description:
    "Descompón las historias seleccionadas en tareas con horas y comprueba que el plan cabe en la capacidad.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `El **Sprint Backlog** tiene tres partes: el **objetivo del sprint**, las **historias seleccionadas** y el **plan** para entregarlas.

El plan suele ser una lista de **tareas** de unas horas cada una (en MM I hiciste descomposición de trabajo: es la misma idea, pero por historia y sólo para este sprint).

- Las historias se estiman en **puntos**; las tareas, en **horas**.
- Si la suma de horas supera la capacidad del equipo, el plan no es creíble: se **renegocia el alcance** con el PO antes de empezar.
- El Sprint Backlog pertenece a los **Developers** y evoluciona durante el sprint conforme aprenden.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string historia = "H1";
        string[] tareas = { "Diseñar tabla de pagos", "Programar el cobro", "Pruebas del cobro" };
        int[] horas = { 4, 8, 5 };

        int total = 0;
        foreach (int h in horas)
        {
            total += h;
        }
        Console.WriteLine(historia + ": " + tareas.Length + " tareas, " + total + " h");
    }
}`,
      explanation: "La historia vale puntos; su plan son tareas con horas que el equipo puede seguir día a día.",
      runnable: true,
      expectedOutput: "H1: 3 tareas, 17 h",
    },
    {
      type: "code_completion",
      prompt: "Ordena un plan razonable de tareas para la historia \"pagar pedido en caja\".",
      lines: [
        "Diseñar la tabla de pagos",
        "Programar el servicio de cobro",
        "Escribir pruebas del cobro",
        "Integrar el cobro con la pantalla de caja",
        "Revisar la historia contra la Definition of Done",
      ],
      explanation: "Cada tarea se apoya en la anterior y la revisión contra la DoD cierra la historia.",
    },
    {
      type: "quiz",
      question: "¿A quién pertenece el Sprint Backlog?",
      options: ["Al Product Owner", "A los Developers", "Al Scrum Master", "A los stakeholders"],
      correctIndex: 1,
      explanation: "Es el plan de los Developers para cumplir el objetivo del sprint; ellos lo actualizan.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la lectura de las tareas de una historia: las horas están en la segunda parte de la línea (índice 1) y se acumulan al total del sprint.",
      template: `int horasHistoria = 0;
for (int t = 0; t < k; t++)
{
    string[] tarea = Console.ReadLine().Split('|');
    horasHistoria += int.Parse(tarea[{{0}}]);
}
total {{1}} horasHistoria;`,
      blanks: [{ answer: "1" }, { answer: "+=" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿El plan cabe?

**Entrada:**
1. Una línea con la capacidad del equipo \`C\` en horas.
2. Una línea con \`n\`, el número de historias.
3. Por cada historia: una línea \`id k\` seguida de \`k\` líneas \`descripcion|horas\` (\`k\` puede ser 0).

**Salida:**
1. Por historia: \`id -> tareas: k, horas: h\`.
2. \`Total: T h de C h\`.
3. \`CABE\` si \`T <= C\`; si no, \`EXCEDE por X h: renegocia con el PO\`.`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        int capacidad = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        int total = 0;

        for (int i = 0; i < n; i++)
        {
            string[] encabezado = Console.ReadLine().Split(' ');
            string id = encabezado[0];
            int k = int.Parse(encabezado[1]);
            int horasHistoria = 0;
            // TODO: lee las k tareas y suma sus horas

            Console.WriteLine(id + " -> tareas: " + k + ", horas: " + horasHistoria);
        }

        // TODO: imprime el total y si cabe
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        int capacidad = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        int total = 0;

        for (int i = 0; i < n; i++)
        {
            string[] encabezado = Console.ReadLine().Split(' ');
            string id = encabezado[0];
            int k = int.Parse(encabezado[1]);
            int horasHistoria = 0;
            for (int t = 0; t < k; t++)
            {
                string[] tarea = Console.ReadLine().Split('|');
                horasHistoria += int.Parse(tarea[1]);
            }
            total += horasHistoria;

            Console.WriteLine(id + " -> tareas: " + k + ", horas: " + horasHistoria);
        }

        Console.WriteLine("Total: " + total + " h de " + capacidad + " h");
        if (total <= capacidad)
        {
            Console.WriteLine("CABE");
        }
        else
        {
            Console.WriteLine("EXCEDE por " + (total - capacidad) + " h: renegocia con el PO");
        }
    }
}`,
        hints: [
          "¿Cuántas líneas tienes que leer después del encabezado de cada historia?",
          "Un ciclo anidado lee exactamente `k` tareas.",
          "Si `k` es 0, el ciclo interno no lee nada y la historia suma 0 horas.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin:
              "40\n2\nH1 3\nDisenar tabla|4\nProgramar cobro|8\nPruebas de cobro|5\nH2 2\nPantalla de caja|10\nPruebas de pantalla|6\n",
            expectedStdout:
              "H1 -> tareas: 3, horas: 17\nH2 -> tareas: 2, horas: 16\nTotal: 33 h de 40 h\nCABE\n",
            visible: true,
            description: "El plan cabe",
          },
          {
            stdin: "20\n1\nA 2\nBack|15\nFront|9\n",
            expectedStdout: "A -> tareas: 2, horas: 24\nTotal: 24 h de 20 h\nEXCEDE por 4 h: renegocia con el PO\n",
            visible: false,
            description: "El plan excede",
          },
          {
            stdin: "10\n2\nX 1\nTarea|10\nY 0\n",
            expectedStdout: "X -> tareas: 1, horas: 10\nY -> tareas: 0, horas: 0\nTotal: 10 h de 10 h\nCABE\n",
            visible: false,
            description: "Historia sin tareas y total exacto",
          },
        ],
      },
    },
  ],
});
