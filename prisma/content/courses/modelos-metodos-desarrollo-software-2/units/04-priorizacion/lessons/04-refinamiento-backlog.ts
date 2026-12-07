import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "refinamiento-backlog",
  title: "Refinamiento y orden del Product Backlog",
  description:
    "Modela un Backlog ordenado y separa las historias listas para un sprint de las que aún hay que refinar.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `El Product Backlog es una lista **ordenada**: arriba va lo que se hará pronto. El orden lo decide el **Product Owner**, usando técnicas como MoSCoW o WSJF.

El **refinamiento** es la actividad continua en la que PO y Developers aclaran, dividen y estiman historias. Suele tomar alrededor del 10 % de la capacidad del equipo.

Una historia de arriba del backlog está **lista** para un sprint cuando:
- ya tiene estimación (puntos mayores que 0), y
- ya tiene al menos un criterio de aceptación.

Si no, hay que **refinarla** antes de la Sprint Planning.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;
using System.Linq;

class HistoriaUsuario
{
    public string Id { get; private set; }
    public int Prioridad { get; private set; }

    public HistoriaUsuario(string id, int prioridad)
    {
        Id = id;
        Prioridad = prioridad;
    }
}

class Program
{
    static void Main()
    {
        List<HistoriaUsuario> historias = new List<HistoriaUsuario>();
        historias.Add(new HistoriaUsuario("H1", 3));
        historias.Add(new HistoriaUsuario("H2", 1));
        historias.Add(new HistoriaUsuario("H3", 2));

        foreach (HistoriaUsuario h in historias.OrderBy(x => x.Prioridad))
        {
            Console.WriteLine(h.Id + " (prioridad " + h.Prioridad + ")");
        }
    }
}`,
      explanation: "`OrderBy` devuelve las historias de menor a mayor prioridad (1 = la más importante) sin modificar la lista original.",
      runnable: true,
      expectedOutput: `H2 (prioridad 1)
H3 (prioridad 2)
H1 (prioridad 3)`,
    },
    {
      type: "quiz",
      question: "¿Quién participa en el refinamiento del Product Backlog?",
      options: [
        "Sólo el Product Owner",
        "El Product Owner y los Developers",
        "Sólo el Scrum Master",
        "Los clientes, sin el equipo",
      ],
      correctIndex: 1,
      explanation:
        "El PO aporta el qué y el porqué; los Developers aclaran dudas, dividen y estiman. El PO sigue siendo quien decide el orden.",
    },
    {
      type: "code_completion",
      prompt: "Ordena los pasos de una sesión de refinamiento para una historia.",
      lines: [
        "El PO explica la historia y su beneficio",
        "Los Developers preguntan y aclaran dudas",
        "Se escriben los criterios de aceptación",
        "El equipo estima en puntos",
        "Si quedó muy grande, se divide en historias más pequeñas",
      ],
      explanation: "Sin entender y confirmar la historia no se puede estimar; sin estimación no se sabe si hay que dividirla.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: una historia está lista si tiene puntos y **al menos un** criterio; el backlog se recorre ordenado con el método de LINQ adecuado.",
      template: `public bool EstaLista()
{
    return Puntos > 0 && Criterios {{0}} 0;
}

foreach (HistoriaUsuario h in historias.{{1}}(x => x.Prioridad))
{
    Console.WriteLine(h.Id);
}`,
      blanks: [{ answer: ">" }, { answer: "OrderBy" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Backlog ordenado y listo

Implementa:
- \`HistoriaUsuario\` con las propiedades \`Id\`, \`Prioridad\`, \`Puntos\` y \`Criterios\`, un constructor de cuatro parámetros y \`bool EstaLista()\` (puntos > 0 y criterios > 0).
- \`Backlog\` con un campo privado \`List<HistoriaUsuario> historias\`, \`void Agregar(HistoriaUsuario h)\` y \`List<HistoriaUsuario> Ordenadas()\`, que devuelve las historias por prioridad ascendente (empates: orden de llegada).

**Entrada:** una línea con \`n\`; después \`n\` líneas \`id|prioridad|puntos|criterios\`.

**Salida:**
1. Una línea por historia, en el orden del backlog: \`k. id LISTA\` o \`k. id REFINAR\`.
2. \`Listas: a de n\`.`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class HistoriaUsuario
{
    public string Id { get; private set; }
    public int Prioridad { get; private set; }
    public int Puntos { get; private set; }
    public int Criterios { get; private set; }

    public HistoriaUsuario(string id, int prioridad, int puntos, int criterios)
    {
        // TODO
    }

    public bool EstaLista()
    {
        // TODO
        return false;
    }
}

class Backlog
{
    private List<HistoriaUsuario> historias = new List<HistoriaUsuario>();

    public void Agregar(HistoriaUsuario h)
    {
        // TODO
    }

    public List<HistoriaUsuario> Ordenadas()
    {
        // TODO
        return historias;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        Backlog backlog = new Backlog();
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            backlog.Agregar(new HistoriaUsuario(p[0], int.Parse(p[1]), int.Parse(p[2]), int.Parse(p[3])));
        }

        // TODO: recorre backlog.Ordenadas() e imprime
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class HistoriaUsuario
{
    public string Id { get; private set; }
    public int Prioridad { get; private set; }
    public int Puntos { get; private set; }
    public int Criterios { get; private set; }

    public HistoriaUsuario(string id, int prioridad, int puntos, int criterios)
    {
        Id = id;
        Prioridad = prioridad;
        Puntos = puntos;
        Criterios = criterios;
    }

    public bool EstaLista()
    {
        return Puntos > 0 && Criterios > 0;
    }
}

class Backlog
{
    private List<HistoriaUsuario> historias = new List<HistoriaUsuario>();

    public void Agregar(HistoriaUsuario h)
    {
        historias.Add(h);
    }

    public List<HistoriaUsuario> Ordenadas()
    {
        return historias.OrderBy(x => x.Prioridad).ToList();
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        Backlog backlog = new Backlog();
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            backlog.Agregar(new HistoriaUsuario(p[0], int.Parse(p[1]), int.Parse(p[2]), int.Parse(p[3])));
        }

        List<HistoriaUsuario> orden = backlog.Ordenadas();
        int listas = 0;
        for (int i = 0; i < orden.Count; i++)
        {
            HistoriaUsuario h = orden[i];
            string estado = h.EstaLista() ? "LISTA" : "REFINAR";
            if (h.EstaLista())
            {
                listas++;
            }
            Console.WriteLine((i + 1) + ". " + h.Id + " " + estado);
        }
        Console.WriteLine("Listas: " + listas + " de " + n);
    }
}`,
        hints: [
          "¿Qué método de LINQ ordena de menor a mayor por una propiedad?",
          "`OrderBy(...).ToList()` devuelve una lista nueva y respeta los empates.",
          "Cuenta las historias listas mientras las imprimes.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "HistoriaUsuario",
              properties: [
                { name: "Id", type: "string" },
                { name: "Prioridad", type: "int" },
                { name: "Puntos", type: "int" },
                { name: "Criterios", type: "int" },
              ],
              constructors: [{ paramCount: 4 }],
              methods: [{ name: "EstaLista", returnType: "bool", paramCount: 0 }],
            },
            {
              name: "Backlog",
              fields: [{ name: "historias", visibility: "private" }],
              stores: [{ type: "HistoriaUsuario" }],
              methods: [
                { name: "Agregar", paramCount: 1 },
                { name: "Ordenadas", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            stdin: "4\nH1|3|5|2\nH2|1|0|1\nH3|2|3|0\nH4|4|8|3\n",
            expectedStdout: "1. H2 REFINAR\n2. H3 REFINAR\n3. H1 LISTA\n4. H4 LISTA\nListas: 2 de 4\n",
            visible: true,
            description: "Lo de arriba todavía no está listo",
          },
          {
            stdin: "2\nA|1|2|1\nB|1|3|1\n",
            expectedStdout: "1. A LISTA\n2. B LISTA\nListas: 2 de 2\n",
            visible: false,
            description: "Empate de prioridad",
          },
          {
            stdin: "1\nZ|5|0|0\n",
            expectedStdout: "1. Z REFINAR\nListas: 0 de 1\n",
            visible: false,
            description: "Sin estimación ni criterios",
          },
        ],
      },
    },
  ],
});
