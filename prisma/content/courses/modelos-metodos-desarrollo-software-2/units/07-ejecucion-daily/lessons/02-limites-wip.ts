import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "limites-wip",
  title: "Límites de trabajo en curso (WIP)",
  description:
    "Revisa una fotografía del tablero y detecta las columnas que violan su límite WIP.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `**WIP** (*Work In Progress*) es el trabajo empezado y no terminado. Un **límite WIP** dice cuántas tarjetas puede haber, como máximo, en una columna.

¿Por qué limitar? Cuando todos empiezan cosas nuevas, nada se termina: las tarjetas se acumulan en EN_PROCESO, la revisión se atasca y al final del sprint hay mucho "casi listo" que no cuenta.

Si una columna llega a su límite, la regla es: **deja de empezar, empieza a terminar**. En vez de tomar otra tarjeta, ayuda a revisar o a destrabar una que ya está en curso.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int limite = 3;
        string[] estados = { "EN_PROCESO", "EN_PROCESO", "POR_HACER", "EN_PROCESO", "EN_PROCESO" };

        int enProceso = 0;
        foreach (string estado in estados)
        {
            if (estado == "EN_PROCESO")
            {
                enProceso++;
            }
        }

        string diagnostico = enProceso > limite ? " -> excede el límite" : " -> dentro del límite";
        Console.WriteLine("EN_PROCESO: " + enProceso + "/" + limite + diagnostico);
    }
}`,
      explanation: "Cuatro tarjetas en curso con un límite de tres: el equipo debe terminar antes de empezar otra.",
      runnable: true,
      expectedOutput: "EN_PROCESO: 4/3 -> excede el límite",
    },
    {
      type: "quiz",
      question: "La columna EN_REVISION llegó a su límite y Luis acaba de terminar su tarjeta. ¿Qué hace?",
      options: [
        "Mueve su tarjeta a EN_REVISION de todos modos",
        "Toma una tarjeta nueva de POR_HACER",
        "Ayuda a revisar las tarjetas que ya están en EN_REVISION",
        "Espera sin hacer nada hasta el siguiente sprint",
      ],
      correctIndex: 2,
      feedbackPerOption: [
        "Eso viola el límite y alarga la fila de revisión.",
        "Empezar más trabajo empeora el atasco.",
        "",
        "Siempre hay algo útil: destrabar el flujo.",
      ],
      explanation: "Trabajar sobre el cuello de botella libera espacio y hace que el trabajo fluya hasta TERMINADO.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la detección: hay violación si las tarjetas en proceso **superan** el límite.",
      template: `if (enProceso {{0}} limiteProceso)
{
    violacion = {{1}};
}`,
      blanks: [{ answer: ">" }, { answer: "true" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Revisa los límites WIP

**Entrada:**
1. Una línea \`limiteProceso limiteRevision\`.
2. Una línea con \`n\`.
3. \`n\` líneas \`id ESTADO\` (\`POR_HACER\`, \`EN_PROCESO\`, \`EN_REVISION\` o \`TERMINADO\`).

**Salida:**
1. \`EN_PROCESO: a/L1\`, agregando \` VIOLACIÓN\` si \`a > L1\`.
2. \`EN_REVISION: b/L2\`, agregando \` VIOLACIÓN\` si \`b > L2\`.
3. \`Por hacer: c, terminadas: d\`.
4. \`Deja de empezar, empieza a terminar\` si hubo alguna violación; si no, \`Tablero sano\`.`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        string[] limites = Console.ReadLine().Split(' ');
        int limiteProceso = int.Parse(limites[0]);
        int limiteRevision = int.Parse(limites[1]);
        int n = int.Parse(Console.ReadLine());

        int porHacer = 0;
        int enProceso = 0;
        int enRevision = 0;
        int terminadas = 0;
        for (int i = 0; i < n; i++)
        {
            string estado = Console.ReadLine().Split(' ')[1];
            // TODO: cuenta por columna
        }

        // TODO: imprime el diagnóstico
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        string[] limites = Console.ReadLine().Split(' ');
        int limiteProceso = int.Parse(limites[0]);
        int limiteRevision = int.Parse(limites[1]);
        int n = int.Parse(Console.ReadLine());

        int porHacer = 0;
        int enProceso = 0;
        int enRevision = 0;
        int terminadas = 0;
        for (int i = 0; i < n; i++)
        {
            string estado = Console.ReadLine().Split(' ')[1];
            if (estado == "POR_HACER") porHacer++;
            else if (estado == "EN_PROCESO") enProceso++;
            else if (estado == "EN_REVISION") enRevision++;
            else if (estado == "TERMINADO") terminadas++;
        }

        bool violacion = false;
        string lineaProceso = "EN_PROCESO: " + enProceso + "/" + limiteProceso;
        if (enProceso > limiteProceso)
        {
            lineaProceso += " VIOLACIÓN";
            violacion = true;
        }
        string lineaRevision = "EN_REVISION: " + enRevision + "/" + limiteRevision;
        if (enRevision > limiteRevision)
        {
            lineaRevision += " VIOLACIÓN";
            violacion = true;
        }

        Console.WriteLine(lineaProceso);
        Console.WriteLine(lineaRevision);
        Console.WriteLine("Por hacer: " + porHacer + ", terminadas: " + terminadas);
        Console.WriteLine(violacion ? "Deja de empezar, empieza a terminar" : "Tablero sano");
    }
}`,
        hints: [
          "¿Llegar exactamente al límite es una violación?",
          "Cuenta las cuatro columnas en un solo recorrido.",
          "Un `bool` recuerda si alguna de las dos columnas se pasó.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "2 1\n6\nH1 EN_PROCESO\nH2 EN_PROCESO\nH3 EN_PROCESO\nH4 EN_REVISION\nH5 TERMINADO\nH6 POR_HACER\n",
            expectedStdout:
              "EN_PROCESO: 3/2 VIOLACIÓN\nEN_REVISION: 1/1\nPor hacer: 1, terminadas: 1\nDeja de empezar, empieza a terminar\n",
            visible: true,
            description: "Demasiado trabajo en proceso",
          },
          {
            stdin: "3 2\n3\nA EN_PROCESO\nB EN_REVISION\nC EN_REVISION\n",
            expectedStdout: "EN_PROCESO: 1/3\nEN_REVISION: 2/2\nPor hacer: 0, terminadas: 0\nTablero sano\n",
            visible: false,
            description: "Revisión justo en el límite",
          },
          {
            stdin: "1 1\n3\nX EN_REVISION\nY EN_REVISION\nZ EN_PROCESO\n",
            expectedStdout:
              "EN_PROCESO: 1/1\nEN_REVISION: 2/1 VIOLACIÓN\nPor hacer: 0, terminadas: 0\nDeja de empezar, empieza a terminar\n",
            visible: false,
            description: "Cuello de botella en revisión",
          },
        ],
      },
    },
  ],
});
