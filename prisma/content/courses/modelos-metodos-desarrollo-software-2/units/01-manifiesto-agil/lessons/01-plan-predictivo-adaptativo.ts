import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "plan-predictivo-adaptativo",
  title: "Plan predictivo vs. plan adaptativo",
  description:
    "Mide cuánto espera el cliente para ver un cambio cuando se entrega todo al final y cuando se entrega en ciclos cortos.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `En MM I trabajaste con **cascada**: se fija el alcance al inicio y el cliente ve el producto al final. Eso es un **plan predictivo**.

Un **plan adaptativo** entrega en ciclos cortos (por ejemplo, cada 2 semanas) y vuelve a decidir qué sigue después de cada entrega.

Ejemplo: el sistema de control escolar dura 12 semanas. Si en la semana 3 el prefecto descubre que necesita otro reporte:

- **Predictivo:** lo verá hasta la semana 12 → 9 semanas de espera.
- **Adaptativo (ciclos de 2 semanas):** lo verá en la revisión de la semana 4 → 1 semana de espera.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int semanasProyecto = 8;
        int duracionSprint = 2;

        Console.WriteLine("Predictivo: el cliente ve el producto en la semana " + semanasProyecto);
        Console.Write("Adaptativo: el cliente ve avances en las semanas");
        for (int s = duracionSprint; s <= semanasProyecto; s += duracionSprint)
        {
            Console.Write(" " + s);
        }
        Console.WriteLine();
    }
}`,
      explanation:
        "Con el mismo calendario, el plan adaptativo crea cuatro momentos para inspeccionar el producto; el predictivo sólo uno.",
      runnable: true,
      expectedOutput: `Predictivo: el cliente ve el producto en la semana 8
Adaptativo: el cliente ve avances en las semanas 2 4 6 8`,
    },
    {
      type: "quiz",
      question:
        "Un proyecto predictivo de 12 semanas entrega todo al final. En la semana 3 el cliente pide un cambio. ¿Cuándo lo verá funcionando, en el mejor caso?",
      options: [
        "En la semana 4",
        "Hasta la semana 12, cuando se entrega el producto completo",
        "Nunca: un plan predictivo prohíbe los cambios",
        "En la misma semana 3",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "La semana 4 sería una revisión de un ciclo corto, y el plan predictivo no la tiene.",
        "",
        "Sí acepta cambios, pero los procesa con control de cambios y los entrega al final.",
        "Ningún enfoque entrega un cambio el mismo día en que se descubre.",
      ],
      explanation:
        "En el plan predictivo el primer contacto con el producto real ocurre al final: todo cambio espera hasta ahí.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el cálculo de la espera. En el plan predictivo el cliente ve todo en `totalSemanas`; en el adaptativo, en la siguiente revisión, que cae en un múltiplo de `s`.",
      template: `int semana = 3;          // semana en que aparece el cambio
int totalSemanas = 12;   // duración del proyecto predictivo
int s = 2;               // duración del sprint

int esperaPredictiva = {{0}} - semana;
int revision = ((semana + s - 1) / {{1}}) * s;
int esperaAdaptativa = revision - semana;`,
      blanks: [{ answer: "totalSemanas" }, { answer: "s" }],
      explanation:
        "`(semana + s - 1) / s` redondea hacia arriba: da el número de la siguiente revisión.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿Cuánto espera el cliente?

Compara la espera total de un grupo de cambios en un plan predictivo y en uno adaptativo.

**Entrada:**
1. Una línea con \`N s\`: duración del proyecto en semanas y duración del sprint (N siempre es múltiplo de s).
2. Una línea con \`n\`, el número de cambios.
3. Una línea con \`n\` enteros separados por espacio: la semana (1..N) en que aparece cada cambio.

**Reglas:**
- Predictivo: el cliente ve el cambio en la semana \`N\` → espera \`N - semana\`.
- Adaptativo: lo ve en la siguiente revisión, el menor múltiplo de \`s\` que sea mayor o igual a la semana.

**Salida (exacta):**
\`\`\`
Predictivo: X semanas de espera
Adaptativo: Y semanas de espera
\`\`\``,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        string[] datos = Console.ReadLine().Split(' ');
        int totalSemanas = int.Parse(datos[0]);
        int duracionSprint = int.Parse(datos[1]);
        int n = int.Parse(Console.ReadLine());
        string[] semanas = Console.ReadLine().Split(' ');

        int esperaPredictiva = 0;
        int esperaAdaptativa = 0;
        for (int i = 0; i < n; i++)
        {
            int semana = int.Parse(semanas[i]);
            // TODO: suma la espera de cada enfoque
        }

        Console.WriteLine("Predictivo: " + esperaPredictiva + " semanas de espera");
        Console.WriteLine("Adaptativo: " + esperaAdaptativa + " semanas de espera");
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        string[] datos = Console.ReadLine().Split(' ');
        int totalSemanas = int.Parse(datos[0]);
        int duracionSprint = int.Parse(datos[1]);
        int n = int.Parse(Console.ReadLine());
        string[] semanas = Console.ReadLine().Split(' ');

        int esperaPredictiva = 0;
        int esperaAdaptativa = 0;
        for (int i = 0; i < n; i++)
        {
            int semana = int.Parse(semanas[i]);
            esperaPredictiva += totalSemanas - semana;
            int revision = ((semana + duracionSprint - 1) / duracionSprint) * duracionSprint;
            esperaAdaptativa += revision - semana;
        }

        Console.WriteLine("Predictivo: " + esperaPredictiva + " semanas de espera");
        Console.WriteLine("Adaptativo: " + esperaAdaptativa + " semanas de espera");
    }
}`,
        hints: [
          "¿En qué semana ve el cliente un cambio en cada enfoque?",
          "Para redondear hacia arriba con enteros usa `(semana + s - 1) / s` y multiplícalo por `s`.",
          "Acumula `totalSemanas - semana` y `revision - semana` en dos variables distintas.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "12 2\n3\n3 6 11\n",
            expectedStdout: "Predictivo: 16 semanas de espera\nAdaptativo: 2 semanas de espera\n",
            visible: true,
            description: "Tres cambios, sprints de 2 semanas",
          },
          {
            stdin: "9 3\n4\n1 2 3 9\n",
            expectedStdout: "Predictivo: 21 semanas de espera\nAdaptativo: 3 semanas de espera\n",
            visible: false,
            description: "Sprints de 3 semanas, un cambio en la última semana",
          },
          {
            stdin: "8 4\n2\n5 8\n",
            expectedStdout: "Predictivo: 3 semanas de espera\nAdaptativo: 3 semanas de espera\n",
            visible: false,
            description: "Ambos enfoques empatan",
          },
          {
            stdin: "6 1\n1\n2\n",
            expectedStdout: "Predictivo: 4 semanas de espera\nAdaptativo: 0 semanas de espera\n",
            visible: false,
            description: "Sprints de una semana",
          },
        ],
      },
    },
  ],
});
