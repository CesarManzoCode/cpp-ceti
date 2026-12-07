import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "daily-scrum",
  title: "Daily Scrum e impedimentos",
  description:
    "Registra una Daily: extrae los impedimentos y verifica que no rebase los 15 minutos.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `La **Daily Scrum** es un evento de **15 minutos** para los Developers. Su propósito es inspeccionar el avance hacia el **objetivo del sprint** y ajustar el plan del día.

- No es un reporte al jefe ni al Scrum Master: los Developers hablan entre ellos.
- Muchos equipos usan tres preguntas (¿qué hice?, ¿qué haré?, ¿qué me bloquea?), pero el formato es libre.
- Un **impedimento** es algo que frena al equipo y que no puede resolver solo (un servidor caído, un acceso que no llega). Se hace visible ese mismo día; el Scrum Master ayuda a eliminarlo.
- Los problemas largos se platican **después**, sólo con quien haga falta.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string[] personas = { "Ana", "Luis", "Mara" };
        string[] impedimentos = { "-", "Sin acceso al servidor de pruebas", "-" };

        for (int i = 0; i < personas.Length; i++)
        {
            if (impedimentos[i] != "-")
            {
                Console.WriteLine("Impedimento de " + personas[i] + ": " + impedimentos[i]);
            }
        }
    }
}`,
      explanation: "El guion `-` significa \"sin impedimento\"; sólo se listan los que frenan el trabajo.",
      runnable: true,
      expectedOutput: "Impedimento de Luis: Sin acceso al servidor de pruebas",
    },
    {
      type: "matching",
      prompt: "Empareja cada mala práctica de la Daily con su corrección.",
      pairs: [
        { left: "Cada quien le reporta al Scrum Master", right: "Los Developers conversan entre ellos sobre el objetivo" },
        { left: "Se discute un error técnico 20 minutos", right: "Se agenda una plática aparte al terminar" },
        { left: "Nadie dice que está bloqueado", right: "El impedimento se hace visible ese mismo día" },
        { left: "El PO llega a asignar tareas", right: "Los Developers deciden su plan del día" },
      ],
      explanation: "La Daily es corta, para el equipo y enfocada en el objetivo del sprint.",
    },
    {
      type: "quiz",
      question: "¿Cuál es el propósito principal de la Daily Scrum?",
      options: [
        "Que el Scrum Master revise si cada quien trabajó",
        "Inspeccionar el avance hacia el objetivo del sprint y adaptar el plan del día",
        "Estimar nuevas historias",
        "Mostrar el incremento al cliente",
      ],
      correctIndex: 1,
      explanation: "Es una inspección y adaptación diaria del plan, hecha por y para los Developers.",
    },
    {
      type: "fill_blank",
      prompt: "Completa: un impedimento existe si el texto no es el guion, y la Daily se excede si dura más de 15 minutos.",
      template: `if (impedimento != "{{0}}")
{
    impedimentos++;
}
if (duracion > {{1}})
{
    Console.WriteLine("Excede el time-box");
}`,
      blanks: [{ answer: "-" }, { answer: "15" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Minuta de la Daily

**Entrada:** una línea con \`n\`; después \`n\` líneas \`nombre|minutos|impedimento\` (impedimento es \`-\` si no hay).

**Salida:**
1. Por cada impedimento, en orden: \`Impedimento (nombre): texto\`
2. \`Impedimentos: k\`
3. \`Duración: X min\` (suma de los minutos)
4. Sólo si X > 15: \`Excede el time-box: lleven los detalles a otra conversación\``,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int impedimentos = 0;
        int duracion = 0;

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            // TODO: acumula minutos y reporta impedimentos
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
        int impedimentos = 0;
        int duracion = 0;

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            string nombre = p[0];
            int minutos = int.Parse(p[1]);
            string impedimento = p[2];

            duracion += minutos;
            if (impedimento != "-")
            {
                Console.WriteLine("Impedimento (" + nombre + "): " + impedimento);
                impedimentos++;
            }
        }

        Console.WriteLine("Impedimentos: " + impedimentos);
        Console.WriteLine("Duración: " + duracion + " min");
        if (duracion > 15)
        {
            Console.WriteLine("Excede el time-box: lleven los detalles a otra conversación");
        }
    }
}`,
        hints: [
          "¿Qué valor indica que alguien no tiene impedimentos?",
          "Suma los minutos de todos, tengan o no impedimento.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "3\nAna|3|-\nLuis|6|Sin acceso al servidor\nMara|4|Falta definir el formato del reporte\n",
            expectedStdout:
              "Impedimento (Luis): Sin acceso al servidor\nImpedimento (Mara): Falta definir el formato del reporte\nImpedimentos: 2\nDuración: 13 min\n",
            visible: true,
            description: "Dos impedimentos, dentro del tiempo",
          },
          {
            stdin: "2\nIvan|9|-\nSofi|8|-\n",
            expectedStdout:
              "Impedimentos: 0\nDuración: 17 min\nExcede el time-box: lleven los detalles a otra conversación\n",
            visible: false,
            description: "Sin impedimentos pero larga",
          },
          {
            stdin: "1\nTeo|15|La impresora del taller no funciona\n",
            expectedStdout:
              "Impedimento (Teo): La impresora del taller no funciona\nImpedimentos: 1\nDuración: 15 min\n",
            visible: false,
            description: "Justo 15 minutos",
          },
        ],
      },
    },
  ],
});
