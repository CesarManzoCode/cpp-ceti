import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "seleccionar-historias",
  title: "¿Qué historias caben en el sprint?",
  description:
    "Modela un Sprint con capacidad y selecciona historias en el orden del backlog sin sobrecomprometerte.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `Con el objetivo claro y la capacidad calculada, los **Developers** eligen historias **en el orden del Product Backlog**, de arriba hacia abajo, mientras quepan.

Regla de este curso: se toman historias en orden y, en cuanto una **no cabe**, se detiene la selección. Saltarse historias para "rellenar" rompe el orden que definió el PO; si sobra poco espacio, se conversa con él (quizá hay una historia pequeña que convenga subir).

Sobrecomprometerse es peor que quedarse corto: un sprint lleno al 120 % casi siempre termina con varias historias a medias que no cuentan.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int capacidad = 13;
        string[] ids = { "H1", "H2", "H3", "H4" };
        int[] puntos = { 5, 5, 3, 8 };

        List<string> seleccionadas = new List<string>();
        int usado = 0;
        for (int i = 0; i < ids.Length; i++)
        {
            if (usado + puntos[i] > capacidad)
            {
                break;
            }
            seleccionadas.Add(ids[i]);
            usado += puntos[i];
        }

        Console.WriteLine("Seleccionadas: " + string.Join(" ", seleccionadas));
        Console.WriteLine("Comprometido: " + usado + " de " + capacidad);
    }
}`,
      explanation: "Al llegar a H4 (8 puntos) ya no hay espacio y la selección se detiene: el orden del backlog se respeta.",
      runnable: true,
      expectedOutput: `Seleccionadas: H1 H2 H3
Comprometido: 13 de 13`,
    },
    {
      type: "quiz",
      question:
        "Quedan 2 puntos libres y la siguiente historia del backlog vale 5. ¿Qué hace el equipo según la regla del curso?",
      options: [
        "La mete de todos modos",
        "Detiene la selección y, si quiere, conversa con el PO sobre una historia pequeña",
        "Toma la historia más chica de cualquier parte del backlog sin avisar",
        "Divide la historia en dos sin consultar a nadie",
      ],
      correctIndex: 1,
      explanation: "El orden lo define el PO; cualquier excepción se acuerda con él, no se decide en silencio.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa `Agregar`: rechaza la historia si sobrepasa la capacidad y, si cabe, agrégala a la lista.",
      template: `public bool Agregar(HistoriaUsuario h)
{
    if (Comprometido() + h.Puntos > {{0}})
    {
        return false;
    }
    historias.{{1}}(h);
    return true;
}`,
      blanks: [{ answer: "Capacidad" }, { answer: "Add" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Arma el Sprint Backlog

Implementa:
- \`HistoriaUsuario\` con \`Id\` y \`Puntos\` (constructor de dos parámetros).
- \`Sprint\` con la propiedad \`Capacidad\`, un campo privado \`List<HistoriaUsuario> historias\`, \`int Comprometido()\` (suma de puntos) y \`bool Agregar(HistoriaUsuario h)\` (agrega sólo si cabe).

**Entrada:**
1. Una línea con la capacidad \`C\`.
2. Una línea con \`n\`.
3. \`n\` líneas \`id puntos\` en el orden del backlog.

Agrega historias en orden; en cuanto una no quepa, detente.

**Salida:**
\`\`\`
Sprint: ids seleccionados (o (vacío))
Comprometido: X de C
Siguiente en el backlog: id
\`\`\`
La última línea es \`Backlog agotado\` si todas cupieron.`,
        starterCode: `using System;
using System.Collections.Generic;

class HistoriaUsuario
{
    public string Id { get; private set; }
    public int Puntos { get; private set; }

    public HistoriaUsuario(string id, int puntos)
    {
        Id = id;
        Puntos = puntos;
    }
}

class Sprint
{
    private List<HistoriaUsuario> historias = new List<HistoriaUsuario>();
    public int Capacidad { get; private set; }

    public Sprint(int capacidad)
    {
        Capacidad = capacidad;
    }

    public int Comprometido()
    {
        // TODO
        return 0;
    }

    public bool Agregar(HistoriaUsuario h)
    {
        // TODO
        return false;
    }

    public List<string> Ids()
    {
        List<string> ids = new List<string>();
        foreach (HistoriaUsuario h in historias)
        {
            ids.Add(h.Id);
        }
        return ids;
    }
}

class Program
{
    static void Main()
    {
        int capacidad = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        Sprint sprint = new Sprint(capacidad);

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            HistoriaUsuario h = new HistoriaUsuario(d[0], int.Parse(d[1]));
            // TODO: agrega y detente en la primera que no quepa
        }

        // TODO: imprime el resultado
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class HistoriaUsuario
{
    public string Id { get; private set; }
    public int Puntos { get; private set; }

    public HistoriaUsuario(string id, int puntos)
    {
        Id = id;
        Puntos = puntos;
    }
}

class Sprint
{
    private List<HistoriaUsuario> historias = new List<HistoriaUsuario>();
    public int Capacidad { get; private set; }

    public Sprint(int capacidad)
    {
        Capacidad = capacidad;
    }

    public int Comprometido()
    {
        int suma = 0;
        foreach (HistoriaUsuario h in historias)
        {
            suma += h.Puntos;
        }
        return suma;
    }

    public bool Agregar(HistoriaUsuario h)
    {
        if (Comprometido() + h.Puntos > Capacidad)
        {
            return false;
        }
        historias.Add(h);
        return true;
    }

    public List<string> Ids()
    {
        List<string> ids = new List<string>();
        foreach (HistoriaUsuario h in historias)
        {
            ids.Add(h.Id);
        }
        return ids;
    }
}

class Program
{
    static void Main()
    {
        int capacidad = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        Sprint sprint = new Sprint(capacidad);
        string siguiente = "";

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            HistoriaUsuario h = new HistoriaUsuario(d[0], int.Parse(d[1]));
            if (!sprint.Agregar(h))
            {
                siguiente = h.Id;
                break;
            }
        }

        List<string> ids = sprint.Ids();
        Console.WriteLine("Sprint: " + (ids.Count == 0 ? "(vacío)" : string.Join(" ", ids)));
        Console.WriteLine("Comprometido: " + sprint.Comprometido() + " de " + capacidad);
        if (siguiente == "")
        {
            Console.WriteLine("Backlog agotado");
        }
        else
        {
            Console.WriteLine("Siguiente en el backlog: " + siguiente);
        }
    }
}`,
        hints: [
          "¿Qué valor regresa `Agregar` cuando una historia no cabe?",
          "Usa ese `false` para guardar el id y salir del ciclo con `break`.",
          "Si nunca hubo `break`, el backlog se agotó.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "HistoriaUsuario",
              properties: [
                { name: "Id", type: "string" },
                { name: "Puntos", type: "int" },
              ],
              constructors: [{ paramCount: 2 }],
            },
            {
              name: "Sprint",
              properties: [{ name: "Capacidad", type: "int" }],
              fields: [{ name: "historias", visibility: "private" }],
              stores: [{ type: "HistoriaUsuario" }],
              methods: [
                { name: "Comprometido", returnType: "int", paramCount: 0 },
                { name: "Agregar", returnType: "bool", paramCount: 1 },
              ],
            },
          ],
        },
        testCases: [
          {
            stdin: "20\n5\nH1 8\nH2 5\nH3 5\nH4 3\nH5 1\n",
            expectedStdout: "Sprint: H1 H2 H3\nComprometido: 18 de 20\nSiguiente en el backlog: H4\n",
            visible: true,
            description: "Se detiene en H4 aunque H5 cabría",
          },
          {
            stdin: "10\n2\nA 4\nB 6\n",
            expectedStdout: "Sprint: A B\nComprometido: 10 de 10\nBacklog agotado\n",
            visible: false,
            description: "Todo cabe exacto",
          },
          {
            stdin: "3\n2\nX 5\nY 1\n",
            expectedStdout: "Sprint: (vacío)\nComprometido: 0 de 3\nSiguiente en el backlog: X\n",
            visible: false,
            description: "La primera ya no cabe",
          },
        ],
      },
    },
  ],
});
