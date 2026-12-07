import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "sprint1-planeacion",
  title: "Sprint 1: planeación completa",
  description:
    "Planea el primer sprint de CafeCETI combinando objetivo, historias listas y capacidad en un modelo de clases.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `Llegó la **Sprint Planning del sprint 1** de CafeCETI. Juntas todo lo que viste:

1. El PO propone un **objetivo**: "Pedir y pagar desde el celular".
2. Se recorre el backlog **en orden**.
3. Una historia **sin refinar** (sin puntos o sin criterios) no se compromete: se anota para refinarla y se sigue con la siguiente.
4. Una historia lista entra si **cabe** en la capacidad; la primera que no cabe detiene la selección (unidad 6).

El resultado es el **Sprint Backlog**: objetivo + historias + compromiso en puntos.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string objetivo = "Pedir y pagar desde el celular";
        string[] ids = { "H1", "H3" };
        int[] puntos = { 5, 5 };

        Console.WriteLine("Objetivo: " + objetivo);
        int total = 0;
        for (int i = 0; i < ids.Length; i++)
        {
            Console.WriteLine("- " + ids[i] + " (" + puntos[i] + ")");
            total += puntos[i];
        }
        Console.WriteLine("Compromiso: " + total + " puntos");
    }
}`,
      explanation: "Un Sprint Backlog legible: primero el porqué, luego el qué y al final el tamaño del compromiso.",
      runnable: true,
      expectedOutput: `Objetivo: Pedir y pagar desde el celular
- H1 (5)
- H3 (5)
Compromiso: 10 puntos`,
    },
    {
      type: "quiz",
      question:
        "La segunda historia del backlog no tiene criterios de aceptación. ¿Qué hace el equipo en la planeación?",
      options: [
        "La compromete y escribe los criterios después",
        "No la compromete; la anota para refinar y sigue con la siguiente historia lista",
        "Detiene la planeación hasta el siguiente sprint",
        "Le asigna 0 puntos y la mete",
      ],
      correctIndex: 1,
      explanation: "Sin criterios no se sabe cuándo estará terminada; comprometerla es apostar a ciegas.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el recorrido: una historia sin refinar se salta (pasa a la siguiente vuelta del ciclo) y la primera que no cabe termina el ciclo.",
      template: `foreach (HistoriaUsuario h in backlog)
{
    if (!h.EstaLista())
    {
        Console.WriteLine("Sin refinar: " + h.Id);
        {{0}};
    }
    if (!sprint.Agregar(h))
    {
        {{1}};
    }
}`,
      blanks: [{ answer: "continue" }, { answer: "break" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Sprint Planning de CafeCETI

Implementa:
- \`HistoriaUsuario\` con \`Id\`, \`Puntos\` y \`Criterios\` (constructor de tres parámetros) y \`bool EstaLista()\` (puntos > 0 y criterios > 0).
- \`Sprint\` con las propiedades \`Objetivo\` (string) y \`Capacidad\` (int), un campo privado \`List<HistoriaUsuario> historias\`, \`int Comprometido()\`, \`bool Agregar(HistoriaUsuario h)\` (sólo si cabe) y \`List<string> Ids()\`.

**Entrada:**
1. Una línea con el objetivo del sprint.
2. Una línea con la capacidad \`C\`.
3. Una línea con \`n\`.
4. \`n\` líneas \`id|puntos|criterios\` en orden del backlog.

**Salida:**
1. \`Objetivo del sprint: TEXTO\`
2. Recorriendo en orden: por cada historia sin refinar, \`Sin refinar: id\` (y se sigue); la primera historia lista que no cabe detiene el recorrido.
3. \`Sprint Backlog: ids\` (o \`(vacío)\`).
4. \`Compromiso: X de C puntos\`.`,
        starterCode: `using System;
using System.Collections.Generic;

class HistoriaUsuario
{
    public string Id { get; private set; }
    public int Puntos { get; private set; }
    public int Criterios { get; private set; }

    public HistoriaUsuario(string id, int puntos, int criterios)
    {
        Id = id;
        Puntos = puntos;
        Criterios = criterios;
    }

    public bool EstaLista()
    {
        // TODO
        return false;
    }
}

class Sprint
{
    private List<HistoriaUsuario> historias = new List<HistoriaUsuario>();
    public string Objetivo { get; private set; }
    public int Capacidad { get; private set; }

    public Sprint(string objetivo, int capacidad)
    {
        Objetivo = objetivo;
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
        string objetivo = Console.ReadLine();
        int capacidad = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        Sprint sprint = new Sprint(objetivo, capacidad);

        // TODO: imprime el objetivo, recorre el backlog e imprime el resultado
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class HistoriaUsuario
{
    public string Id { get; private set; }
    public int Puntos { get; private set; }
    public int Criterios { get; private set; }

    public HistoriaUsuario(string id, int puntos, int criterios)
    {
        Id = id;
        Puntos = puntos;
        Criterios = criterios;
    }

    public bool EstaLista()
    {
        return Puntos > 0 && Criterios > 0;
    }
}

class Sprint
{
    private List<HistoriaUsuario> historias = new List<HistoriaUsuario>();
    public string Objetivo { get; private set; }
    public int Capacidad { get; private set; }

    public Sprint(string objetivo, int capacidad)
    {
        Objetivo = objetivo;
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
        string objetivo = Console.ReadLine();
        int capacidad = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        Sprint sprint = new Sprint(objetivo, capacidad);

        Console.WriteLine("Objetivo del sprint: " + sprint.Objetivo);
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            HistoriaUsuario h = new HistoriaUsuario(p[0], int.Parse(p[1]), int.Parse(p[2]));
            if (!h.EstaLista())
            {
                Console.WriteLine("Sin refinar: " + h.Id);
                continue;
            }
            if (!sprint.Agregar(h))
            {
                break;
            }
        }

        List<string> ids = sprint.Ids();
        Console.WriteLine("Sprint Backlog: " + (ids.Count == 0 ? "(vacío)" : string.Join(" ", ids)));
        Console.WriteLine("Compromiso: " + sprint.Comprometido() + " de " + capacidad + " puntos");
    }
}`,
        hints: [
          "¿Qué se revisa primero: si la historia está lista o si cabe?",
          "`continue` salta a la siguiente historia; `break` termina la selección.",
          "Imprime el objetivo antes de recorrer el backlog.",
        ],
        difficulty: "hard",
        xpReward: 35,
        structure: {
          classes: [
            {
              name: "HistoriaUsuario",
              properties: [
                { name: "Id", type: "string" },
                { name: "Puntos", type: "int" },
                { name: "Criterios", type: "int" },
              ],
              constructors: [{ paramCount: 3 }],
              methods: [{ name: "EstaLista", returnType: "bool", paramCount: 0 }],
            },
            {
              name: "Sprint",
              properties: [
                { name: "Objetivo", type: "string" },
                { name: "Capacidad", type: "int" },
              ],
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
            stdin: "Pedir y pagar desde el celular\n13\n5\nH1|5|2\nH2|3|0\nH3|5|1\nH4|5|2\nH5|1|1\n",
            expectedStdout:
              "Objetivo del sprint: Pedir y pagar desde el celular\nSin refinar: H2\nSprint Backlog: H1 H3\nCompromiso: 10 de 13 puntos\n",
            visible: true,
            description: "Una sin refinar y se detiene en H4",
          },
          {
            stdin: "Consultar menu del dia\n8\n2\nA|0|1\nB|8|3\n",
            expectedStdout:
              "Objetivo del sprint: Consultar menu del dia\nSin refinar: A\nSprint Backlog: B\nCompromiso: 8 de 8 puntos\n",
            visible: false,
            description: "Sin estimación y capacidad exacta",
          },
          {
            stdin: "Cobro en caja\n3\n1\nC|5|1\n",
            expectedStdout: "Objetivo del sprint: Cobro en caja\nSprint Backlog: (vacío)\nCompromiso: 0 de 3 puntos\n",
            visible: false,
            description: "Nada cabe",
          },
        ],
      },
    },
  ],
});
