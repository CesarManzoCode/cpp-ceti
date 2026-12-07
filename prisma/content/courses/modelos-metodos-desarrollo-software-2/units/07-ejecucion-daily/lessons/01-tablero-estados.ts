import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "tablero-estados",
  title: "El tablero y los estados de una tarjeta",
  description:
    "Modela un tablero de sprint con columnas y valida qué movimientos de tarjeta están permitidos.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `Durante el sprint, el equipo hace visible su trabajo en un **tablero**. En este curso usamos cuatro columnas:

**POR_HACER → EN_PROCESO → EN_REVISION → TERMINADO**

Reglas del tablero:
- Una tarjeta avanza **una columna a la vez**: no se salta la revisión.
- Si la revisión encuentra problemas, la tarjeta **regresa de EN_REVISION a EN_PROCESO**.
- TERMINADO significa que cumple la Definition of Done; de ahí no se regresa.
- Cada persona **jala** la siguiente tarjeta cuando termina la suya: nadie las reparte.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string[] columnas = { "POR_HACER", "EN_PROCESO", "EN_REVISION", "TERMINADO" };
        string[] tarjetas = { "EN_PROCESO", "POR_HACER", "TERMINADO", "EN_PROCESO" };

        foreach (string columna in columnas)
        {
            int conteo = 0;
            foreach (string estado in tarjetas)
            {
                if (estado == columna)
                {
                    conteo++;
                }
            }
            Console.WriteLine(columna + ": " + conteo);
        }
    }
}`,
      explanation: "Contar tarjetas por columna es la forma más simple de transparencia: cualquiera ve dónde se acumula el trabajo.",
      runnable: true,
      expectedOutput: `POR_HACER: 1
EN_PROCESO: 2
EN_REVISION: 0
TERMINADO: 1`,
    },
    {
      type: "quiz",
      question: "¿Quién mueve una tarjeta de EN_PROCESO a EN_REVISION?",
      options: [
        "El Scrum Master, al final del día",
        "El Developer que está trabajando en ella, cuando termina su parte",
        "El Product Owner",
        "Nadie: el tablero se actualiza sólo en la Sprint Review",
      ],
      correctIndex: 1,
      explanation: "El equipo se autogestiona: quien hace el trabajo mantiene el tablero al día.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la validación: se avanza exactamente una columna, o se regresa de EN_REVISION (2) a EN_PROCESO (1).",
      template: `static bool Valido(int origen, int destino)
{
    if (destino == origen + {{0}}) return true;      // avanzar una columna
    if (origen == 2 && destino == {{1}}) return true; // revisión rechazada
    return false;
}`,
      blanks: [{ answer: "1" }, { answer: "1" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tablero con reglas

Implementa:
- \`Tarjeta\` con \`Id\` (string) y \`Estado\` (int: 0 = POR_HACER, 1 = EN_PROCESO, 2 = EN_REVISION, 3 = TERMINADO); empieza en 0.
- \`Tablero\` con un campo privado \`List<Tarjeta> tarjetas\`, \`void Agregar(Tarjeta t)\`, \`Tarjeta Buscar(string id)\`, \`bool Mover(string id, int destino)\` (aplica las reglas de la teoría) e \`int Contar(int estado)\`.

**Entrada:**
1. Una línea con los ids de las tarjetas separados por espacio.
2. Una línea con \`m\`.
3. \`m\` líneas \`id DESTINO\` (DESTINO es el nombre de la columna). Todos los ids existen.

**Salida:**
- Por movimiento válido: \`id: ORIGEN -> DESTINO\`; por inválido: \`id: movimiento inválido de ORIGEN a DESTINO\`.
- Al final, cuatro líneas \`COLUMNA: conteo\` en el orden de las columnas.`,
        starterCode: `using System;
using System.Collections.Generic;

class Tarjeta
{
    public string Id { get; private set; }
    public int Estado { get; set; }

    public Tarjeta(string id)
    {
        Id = id;
        Estado = 0;
    }
}

class Tablero
{
    public static readonly string[] Columnas = { "POR_HACER", "EN_PROCESO", "EN_REVISION", "TERMINADO" };
    private List<Tarjeta> tarjetas = new List<Tarjeta>();

    public void Agregar(Tarjeta t)
    {
        tarjetas.Add(t);
    }

    public Tarjeta Buscar(string id)
    {
        foreach (Tarjeta t in tarjetas)
        {
            if (t.Id == id)
            {
                return t;
            }
        }
        return null;
    }

    public bool Mover(string id, int destino)
    {
        // TODO: valida la regla y cambia el estado
        return false;
    }

    public int Contar(int estado)
    {
        // TODO
        return 0;
    }
}

class Program
{
    static void Main()
    {
        Tablero tablero = new Tablero();
        foreach (string id in Console.ReadLine().Split(' '))
        {
            tablero.Agregar(new Tarjeta(id));
        }

        int m = int.Parse(Console.ReadLine());
        for (int i = 0; i < m; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            string id = d[0];
            int destino = Array.IndexOf(Tablero.Columnas, d[1]);
            int origen = tablero.Buscar(id).Estado;
            // TODO: mueve e imprime el resultado
        }

        // TODO: imprime el conteo por columna
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Tarjeta
{
    public string Id { get; private set; }
    public int Estado { get; set; }

    public Tarjeta(string id)
    {
        Id = id;
        Estado = 0;
    }
}

class Tablero
{
    public static readonly string[] Columnas = { "POR_HACER", "EN_PROCESO", "EN_REVISION", "TERMINADO" };
    private List<Tarjeta> tarjetas = new List<Tarjeta>();

    public void Agregar(Tarjeta t)
    {
        tarjetas.Add(t);
    }

    public Tarjeta Buscar(string id)
    {
        foreach (Tarjeta t in tarjetas)
        {
            if (t.Id == id)
            {
                return t;
            }
        }
        return null;
    }

    public bool Mover(string id, int destino)
    {
        Tarjeta t = Buscar(id);
        bool avanza = destino == t.Estado + 1;
        bool regresaDeRevision = t.Estado == 2 && destino == 1;
        if (!avanza && !regresaDeRevision)
        {
            return false;
        }
        t.Estado = destino;
        return true;
    }

    public int Contar(int estado)
    {
        int conteo = 0;
        foreach (Tarjeta t in tarjetas)
        {
            if (t.Estado == estado)
            {
                conteo++;
            }
        }
        return conteo;
    }
}

class Program
{
    static void Main()
    {
        Tablero tablero = new Tablero();
        foreach (string id in Console.ReadLine().Split(' '))
        {
            tablero.Agregar(new Tarjeta(id));
        }

        int m = int.Parse(Console.ReadLine());
        for (int i = 0; i < m; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            string id = d[0];
            int destino = Array.IndexOf(Tablero.Columnas, d[1]);
            int origen = tablero.Buscar(id).Estado;

            if (tablero.Mover(id, destino))
            {
                Console.WriteLine(id + ": " + Tablero.Columnas[origen] + " -> " + Tablero.Columnas[destino]);
            }
            else
            {
                Console.WriteLine(id + ": movimiento inválido de " + Tablero.Columnas[origen] + " a " + Tablero.Columnas[destino]);
            }
        }

        for (int e = 0; e < Tablero.Columnas.Length; e++)
        {
            Console.WriteLine(Tablero.Columnas[e] + ": " + tablero.Contar(e));
        }
    }
}`,
        hints: [
          "¿Cuáles son los dos únicos movimientos permitidos?",
          "Guarda el estado de origen ANTES de mover: después ya cambió.",
          "`Array.IndexOf` convierte el nombre de la columna en su número.",
        ],
        difficulty: "medium",
        xpReward: 32,
        structure: {
          classes: [
            {
              name: "Tarjeta",
              properties: [
                { name: "Id", type: "string" },
                { name: "Estado", type: "int" },
              ],
            },
            {
              name: "Tablero",
              fields: [{ name: "tarjetas", visibility: "private" }],
              stores: [{ type: "Tarjeta" }],
              methods: [
                { name: "Mover", returnType: "bool", paramCount: 2 },
                { name: "Contar", returnType: "int", paramCount: 1 },
              ],
            },
          ],
        },
        testCases: [
          {
            stdin: "H1 H2 H3\n5\nH1 EN_PROCESO\nH1 EN_REVISION\nH2 TERMINADO\nH1 EN_PROCESO\nH3 EN_PROCESO\n",
            expectedStdout:
              "H1: POR_HACER -> EN_PROCESO\nH1: EN_PROCESO -> EN_REVISION\nH2: movimiento inválido de POR_HACER a TERMINADO\nH1: EN_REVISION -> EN_PROCESO\nH3: POR_HACER -> EN_PROCESO\nPOR_HACER: 1\nEN_PROCESO: 2\nEN_REVISION: 0\nTERMINADO: 0\n",
            visible: true,
            description: "Avance, salto inválido y revisión rechazada",
          },
          {
            stdin: "A\n4\nA EN_PROCESO\nA EN_REVISION\nA TERMINADO\nA EN_REVISION\n",
            expectedStdout:
              "A: POR_HACER -> EN_PROCESO\nA: EN_PROCESO -> EN_REVISION\nA: EN_REVISION -> TERMINADO\nA: movimiento inválido de TERMINADO a EN_REVISION\nPOR_HACER: 0\nEN_PROCESO: 0\nEN_REVISION: 0\nTERMINADO: 1\n",
            visible: false,
            description: "De TERMINADO no se regresa",
          },
          {
            stdin: "X Y\n1\nY EN_REVISION\n",
            expectedStdout:
              "Y: movimiento inválido de POR_HACER a EN_REVISION\nPOR_HACER: 2\nEN_PROCESO: 0\nEN_REVISION: 0\nTERMINADO: 0\n",
            visible: false,
            description: "Saltarse EN_PROCESO",
          },
        ],
      },
    },
  ],
});
