import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "sprint1-seguimiento-review",
  title: "Sprint 1: seguimiento diario y Sprint Review",
  description:
    "Sigue el burndown del primer sprint de CafeCETI día a día y decide qué se muestra en la review y qué regresa al backlog.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `El sprint 1 de CafeCETI ya arrancó. Cada día, en la **Daily**, el equipo actualiza el tablero y el **burndown**: cuántos puntos faltan para cumplir el compromiso.

Al final llega la **Sprint Review**:

- Sólo se presenta lo que cumple la **Definición de Terminado**. Eso forma el **Incremento**.
- Lo que no se terminó **no** se presenta "casi listo": regresa al **Product Backlog** y el PO decide de nuevo su orden.
- La **velocidad** del sprint es la suma de puntos terminados, no la de los comprometidos.

Ese dato alimenta la siguiente Sprint Planning.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int restante = 13;
        int[] terminadosPorDia = { 0, 5, 3, 0 };

        for (int dia = 0; dia < terminadosPorDia.Length; dia++)
        {
            restante -= terminadosPorDia[dia];
            Console.WriteLine("Día " + (dia + 1) + ": " + new string('#', restante) + " " + restante);
        }
    }
}`,
      explanation: "Un burndown en texto: la barra se acorta sólo cuando una historia completa pasa a terminada.",
      runnable: true,
      expectedOutput: `Día 1: ############# 13
Día 2: ######## 8
Día 3: ##### 5
Día 4: ##### 5`,
    },
    {
      type: "quiz",
      question:
        "Al final del sprint, la historia H3 tiene el código listo pero sin pruebas, y la DoD exige pruebas. ¿Qué pasa en la Sprint Review?",
      options: [
        "Se presenta como terminada porque el código ya existe",
        "Se suma la mitad de sus puntos a la velocidad",
        "No forma parte del Incremento: regresa al Product Backlog y no suma a la velocidad",
        "Se alarga el sprint dos días para terminarla",
      ],
      correctIndex: 2,
      explanation: "Terminado significa cumplir la DoD. Contar trabajo parcial infla la velocidad y engaña al pronóstico.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: una línea con \"-\" significa que ese día no se terminó nada; si se terminó una historia, se restan sus puntos.",
      template: `if (linea != "{{0}}")
{
    foreach (string id in linea.Split(' '))
    {
        terminada[id] = true;
        restante {{1}} puntos[id];
    }
}`,
      blanks: [{ answer: "-" }, { answer: "-=" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Burndown y review del sprint 1

**Entrada:**
1. Una línea con \`n\`; después \`n\` líneas \`id puntos\`: el Sprint Backlog en orden.
2. Una línea con \`d\`, los días del sprint; después \`d\` líneas con los ids terminados ese día separados por espacio, o \`-\` si no se terminó ninguno. Cada id aparece a lo más una vez en todo el sprint.

**Salida:**
1. Por día \`k\`: \`Día k: restante R\` (puntos del Sprint Backlog que siguen sin terminar al cierre del día).
2. \`Incremento: ids (P pts)\` con las historias terminadas **en orden del Sprint Backlog**, o \`Incremento: (vacío)\` si no hay ninguna.
3. \`Regresan al backlog: ids\` (en orden del Sprint Backlog) o \`Regresan al backlog: (ninguna)\`.
4. \`Velocidad: P\`.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<string> ids = new List<string>();
        Dictionary<string, int> puntos = new Dictionary<string, int>();
        Dictionary<string, bool> terminada = new Dictionary<string, bool>();
        int restante = 0;

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            ids.Add(d[0]);
            puntos[d[0]] = int.Parse(d[1]);
            terminada[d[0]] = false;
            restante += int.Parse(d[1]);
        }

        int dias = int.Parse(Console.ReadLine());
        // TODO: procesa cada día e imprime el burndown

        // TODO: arma el Incremento y lo que regresa al backlog
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<string> ids = new List<string>();
        Dictionary<string, int> puntos = new Dictionary<string, int>();
        Dictionary<string, bool> terminada = new Dictionary<string, bool>();
        int restante = 0;

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            ids.Add(d[0]);
            puntos[d[0]] = int.Parse(d[1]);
            terminada[d[0]] = false;
            restante += int.Parse(d[1]);
        }

        int dias = int.Parse(Console.ReadLine());
        for (int k = 1; k <= dias; k++)
        {
            string linea = Console.ReadLine();
            if (linea != "-")
            {
                foreach (string id in linea.Split(' '))
                {
                    terminada[id] = true;
                    restante -= puntos[id];
                }
            }
            Console.WriteLine("Día " + k + ": restante " + restante);
        }

        List<string> incremento = new List<string>();
        List<string> regresan = new List<string>();
        int velocidad = 0;
        foreach (string id in ids)
        {
            if (terminada[id])
            {
                incremento.Add(id);
                velocidad += puntos[id];
            }
            else
            {
                regresan.Add(id);
            }
        }

        if (incremento.Count == 0)
        {
            Console.WriteLine("Incremento: (vacío)");
        }
        else
        {
            Console.WriteLine("Incremento: " + string.Join(" ", incremento) + " (" + velocidad + " pts)");
        }
        Console.WriteLine("Regresan al backlog: " + (regresan.Count == 0 ? "(ninguna)" : string.Join(" ", regresan)));
        Console.WriteLine("Velocidad: " + velocidad);
    }
}`,
        hints: [
          "¿Qué tienes que recordar de cada historia para saber al final si entra al Incremento?",
          "Marca cada id terminado en el diccionario y resta sus puntos de `restante`.",
          "Recorre la lista `ids` al final para respetar el orden del Sprint Backlog.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "3\nH1 5\nH3 5\nH5 3\n4\n-\nH1\nH5\n-\n",
            expectedStdout:
              "Día 1: restante 13\nDía 2: restante 8\nDía 3: restante 5\nDía 4: restante 5\nIncremento: H1 H5 (8 pts)\nRegresan al backlog: H3\nVelocidad: 8\n",
            visible: true,
            description: "Una historia no se terminó",
          },
          {
            stdin: "2\nA 3\nB 2\n2\nB A\n-\n",
            expectedStdout:
              "Día 1: restante 0\nDía 2: restante 0\nIncremento: A B (5 pts)\nRegresan al backlog: (ninguna)\nVelocidad: 5\n",
            visible: false,
            description: "Todo en un día; el Incremento respeta el orden del backlog",
          },
          {
            stdin: "1\nZ 8\n1\n-\n",
            expectedStdout: "Día 1: restante 8\nIncremento: (vacío)\nRegresan al backlog: Z\nVelocidad: 0\n",
            visible: false,
            description: "Sprint sin nada terminado",
          },
        ],
      },
    },
  ],
});
