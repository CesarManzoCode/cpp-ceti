import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "sprint-contenedor",
  title: "El sprint como contenedor",
  description:
    "Modela una clase Sprint de duración fija y genera el calendario de sprints consecutivos.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `El **sprint** es el corazón de Scrum: un periodo de duración fija (un mes o menos) que contiene a todos los demás eventos.

- Todos los sprints de un equipo duran lo mismo; así se vuelven comparables.
- El siguiente sprint empieza **inmediatamente** después de que termina el anterior.
- Durante el sprint no se cambia el objetivo ni se baja la calidad; el alcance sí puede aclararse con el PO.
- Sólo el **Product Owner** puede cancelar un sprint, y sólo si su objetivo pierde sentido.

En este curso, para no pelear con meses de 28, 30 o 31 días, un sprint dura como máximo **28 días**.`,
    },
    {
      type: "code_example",
      code: `using System;

class Sprint
{
    public int Numero { get; private set; }
    public int Inicio { get; private set; }
    public int Duracion { get; private set; }

    public Sprint(int numero, int inicio, int duracion)
    {
        Numero = numero;
        Inicio = inicio;
        Duracion = duracion;
    }

    public int Fin()
    {
        return Inicio + Duracion - 1;
    }
}

class Program
{
    static void Main()
    {
        int inicio = 1;
        for (int i = 1; i <= 3; i++)
        {
            Sprint sprint = new Sprint(i, inicio, 14);
            Console.WriteLine("Sprint " + sprint.Numero + ": días " + sprint.Inicio + "-" + sprint.Fin());
            inicio = sprint.Fin() + 1;
        }
    }
}`,
      explanation:
        "El día final se calcula a partir del inicio y la duración; el siguiente sprint arranca el día después.",
      runnable: true,
      expectedOutput: `Sprint 1: días 1-14
Sprint 2: días 15-28
Sprint 3: días 29-42`,
    },
    {
      type: "quiz",
      question:
        "Llega el último día del sprint y una historia está al 90 %. ¿Qué hace un equipo Scrum?",
      options: [
        "Alarga el sprint dos días para terminarla",
        "El sprint termina; la historia no cuenta y regresa al Product Backlog",
        "La marca como terminada porque casi está",
        "Cancela el sprint",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "El time-box del sprint no se estira.",
        "",
        "Lo que no cumple la DoD no está terminado, aunque falte poco.",
        "Cancelar es una decisión del PO cuando el objetivo pierde sentido, no por una historia atrasada.",
      ],
      explanation: "La duración fija hace visible el problema; el PO decide después dónde queda la historia en el backlog.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el cálculo del último día de un sprint y el inicio del siguiente usando los miembros de la clase `Sprint`.",
      template: `public int Fin()
{
    return Inicio + {{0}} - 1;
}

int siguienteInicio = sprint.{{1}}() + 1;`,
      blanks: [{ answer: "Duracion" }, { answer: "Fin" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Calendario de sprints

Implementa la clase \`Sprint\` con las propiedades \`Numero\`, \`Inicio\` y \`Duracion\` (enteros), un constructor de tres parámetros y el método \`int Fin()\`.

**Entrada:** una línea \`inicio duracion k\`: día de inicio del primer sprint, duración en días y número de sprints.

**Salida:**
- Si la duración es menor que 1 o mayor que 28, sólo la línea \`Duración inválida\`.
- Si no, \`k\` líneas \`Sprint i: días a-b\`, donde cada sprint empieza el día siguiente al fin del anterior.`,
        starterCode: `using System;

class Sprint
{
    public int Numero { get; private set; }
    public int Inicio { get; private set; }
    public int Duracion { get; private set; }

    public Sprint(int numero, int inicio, int duracion)
    {
        // TODO: asigna las propiedades
    }

    public int Fin()
    {
        // TODO: calcula el último día
        return 0;
    }
}

class Program
{
    static void Main()
    {
        string[] datos = Console.ReadLine().Split(' ');
        int inicio = int.Parse(datos[0]);
        int duracion = int.Parse(datos[1]);
        int k = int.Parse(datos[2]);

        // TODO: valida la duración y genera el calendario
    }
}`,
        solutionCode: `using System;

class Sprint
{
    public int Numero { get; private set; }
    public int Inicio { get; private set; }
    public int Duracion { get; private set; }

    public Sprint(int numero, int inicio, int duracion)
    {
        Numero = numero;
        Inicio = inicio;
        Duracion = duracion;
    }

    public int Fin()
    {
        return Inicio + Duracion - 1;
    }
}

class Program
{
    static void Main()
    {
        string[] datos = Console.ReadLine().Split(' ');
        int inicio = int.Parse(datos[0]);
        int duracion = int.Parse(datos[1]);
        int k = int.Parse(datos[2]);

        if (duracion < 1 || duracion > 28)
        {
            Console.WriteLine("Duración inválida");
            return;
        }

        for (int i = 1; i <= k; i++)
        {
            Sprint sprint = new Sprint(i, inicio, duracion);
            Console.WriteLine("Sprint " + sprint.Numero + ": días " + sprint.Inicio + "-" + sprint.Fin());
            inicio = sprint.Fin() + 1;
        }
    }
}`,
        hints: [
          "Si un sprint empieza el día 1 y dura 14 días, ¿qué día termina?",
          "`Fin()` es `Inicio + Duracion - 1`.",
          "Después de imprimir un sprint, el siguiente inicio es `Fin() + 1`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        structure: {
          classes: [
            {
              name: "Sprint",
              properties: [
                { name: "Numero", type: "int" },
                { name: "Inicio", type: "int" },
                { name: "Duracion", type: "int" },
              ],
              constructors: [{ paramCount: 3 }],
              methods: [{ name: "Fin", returnType: "int", paramCount: 0 }],
            },
          ],
        },
        testCases: [
          {
            stdin: "1 14 3\n",
            expectedStdout: "Sprint 1: días 1-14\nSprint 2: días 15-28\nSprint 3: días 29-42\n",
            visible: true,
            description: "Tres sprints de dos semanas",
          },
          {
            stdin: "10 7 2\n",
            expectedStdout: "Sprint 1: días 10-16\nSprint 2: días 17-23\n",
            visible: false,
            description: "Inicio distinto de 1",
          },
          {
            stdin: "1 30 2\n",
            expectedStdout: "Duración inválida\n",
            visible: false,
            description: "Sprint más largo que el máximo",
          },
          {
            stdin: "5 1 3\n",
            expectedStdout: "Sprint 1: días 5-5\nSprint 2: días 6-6\nSprint 3: días 7-7\n",
            visible: false,
            description: "Sprints de un día",
          },
        ],
      },
    },
  ],
});
