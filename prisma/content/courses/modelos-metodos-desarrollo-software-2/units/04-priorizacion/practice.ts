import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "mm2-moscow-release",
    title: "Arma una entrega con MoSCoW",
    description: "Llena una entrega con Must, luego Should y luego Could, sin pasarte de la capacidad.",
    prompt: `## Entrega MoSCoW

**Entrada:**
1. Una línea con la capacidad \`C\` en puntos.
2. Una línea con \`n\`.
3. \`n\` líneas \`id categoria puntos\` (categoría \`M\`, \`S\`, \`C\` o \`W\`).

**Reglas:**
1. Suma los puntos Must. Si superan \`C\`, imprime sólo \`Release inviable: los Must suman X y la capacidad es C\`.
2. Si no, entran **todos** los Must (en orden de entrada).
3. Después, cada Should en orden de entrada entra si todavía cabe (si no cabe, se salta y se sigue con el siguiente).
4. Igual con los Could. Los Won't nunca entran.

**Salida:**
\`\`\`
Release: ids en el orden en que entraron
Puntos: usado de C
\`\`\`
Si no entró nada: \`Release: (vacío)\`.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int capacidad = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        string[] ids = new string[n];
        string[] categorias = new string[n];
        int[] puntos = new int[n];
        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            ids[i] = d[0];
            categorias[i] = d[1];
            puntos[i] = int.Parse(d[2]);
        }

        // TODO: valida los Must y arma la entrega
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int capacidad = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        string[] ids = new string[n];
        string[] categorias = new string[n];
        int[] puntos = new int[n];
        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            ids[i] = d[0];
            categorias[i] = d[1];
            puntos[i] = int.Parse(d[2]);
        }

        int sumaMust = 0;
        for (int i = 0; i < n; i++)
        {
            if (categorias[i] == "M")
            {
                sumaMust += puntos[i];
            }
        }
        if (sumaMust > capacidad)
        {
            Console.WriteLine("Release inviable: los Must suman " + sumaMust + " y la capacidad es " + capacidad);
            return;
        }

        List<string> release = new List<string>();
        int usado = sumaMust;
        for (int i = 0; i < n; i++)
        {
            if (categorias[i] == "M")
            {
                release.Add(ids[i]);
            }
        }

        string[] siguientes = { "S", "C" };
        foreach (string categoria in siguientes)
        {
            for (int i = 0; i < n; i++)
            {
                if (categorias[i] == categoria && usado + puntos[i] <= capacidad)
                {
                    release.Add(ids[i]);
                    usado += puntos[i];
                }
            }
        }

        string contenido = release.Count == 0 ? "(vacío)" : string.Join(" ", release);
        Console.WriteLine("Release: " + contenido);
        Console.WriteLine("Puntos: " + usado + " de " + capacidad);
    }
}`,
    hints: [
      "¿Qué tienes que revisar antes de agregar cualquier Should?",
      "Recorre la lista una vez por categoría: primero M, luego S, luego C.",
      "Un Should que no cabe se salta, pero el siguiente todavía puede caber.",
    ],
    difficulty: "medium",
    xpReward: 30,
    testCases: [
      {
        stdin: "20\n6\nH1 M 5\nH2 S 8\nH3 C 3\nH4 M 3\nH5 S 5\nH6 W 2\n",
        expectedStdout: "Release: H1 H4 H2 H3\nPuntos: 19 de 20\n",
        visible: true,
        description: "Un Should no cabe y un Could sí",
      },
      {
        stdin: "5\n2\nA M 3\nB M 4\n",
        expectedStdout: "Release inviable: los Must suman 7 y la capacidad es 5\n",
        visible: false,
        description: "Los Must no caben",
      },
      {
        stdin: "10\n3\nX C 4\nY S 6\nZ W 1\n",
        expectedStdout: "Release: Y X\nPuntos: 10 de 10\n",
        visible: false,
        description: "Sin Must; Should antes que Could",
      },
      {
        stdin: "3\n1\nQ W 2\n",
        expectedStdout: "Release: (vacío)\nPuntos: 0 de 3\n",
        visible: false,
        description: "Sólo un Won't",
      },
    ],
  },
  {
    slug: "mm2-wsjf-top",
    title: "Las k historias con mayor WSJF",
    description: "Elige qué historias llevar a refinamiento según su WSJF.",
    prompt: `## Top k por WSJF

**Entrada:**
1. Una línea con \`k\`.
2. Una línea con \`n\`.
3. \`n\` líneas \`id valor urgencia riesgo tamano\`.

Costo de retraso (CoD) = valor + urgencia + riesgo; WSJF = CoD / tamaño.

**Salida:** las \`k\` historias de mayor WSJF (o todas, si \`k > n\`), de mayor a menor; los empates conservan el orden de entrada:
\`id: CoD c / tamaño t\``,
    starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        int k = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        List<string> ids = new List<string>();
        List<int> costos = new List<int>();
        List<int> tamanos = new List<int>();

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            // TODO: guarda id, costo de retraso y tamaño
        }

        // TODO: ordena los índices por WSJF y toma k
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        int k = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        List<string> ids = new List<string>();
        List<int> costos = new List<int>();
        List<int> tamanos = new List<int>();

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            ids.Add(d[0]);
            costos.Add(int.Parse(d[1]) + int.Parse(d[2]) + int.Parse(d[3]));
            tamanos.Add(int.Parse(d[4]));
        }

        IEnumerable<int> mejores = Enumerable.Range(0, n)
            .OrderByDescending(x => (double)costos[x] / tamanos[x])
            .Take(k);

        foreach (int indice in mejores)
        {
            Console.WriteLine(ids[indice] + ": CoD " + costos[indice] + " / tamaño " + tamanos[indice]);
        }
    }
}`,
    hints: [
      "¿Cómo ordenas varias listas paralelas sin desacomodarlas?",
      "Ordena los índices `0..n-1` con `Enumerable.Range` y `OrderByDescending`.",
      "`Take(k)` no falla si hay menos de `k` elementos.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: "2\n4\nH1 8 5 2 5\nH2 5 3 1 2\nH3 9 9 9 3\nH4 1 1 1 1\n",
        expectedStdout: "H3: CoD 27 / tamaño 3\nH2: CoD 9 / tamaño 2\n",
        visible: true,
        description: "Top 2 de 4",
      },
      {
        stdin: "3\n3\nA 2 2 2 4\nB 3 3 3 6\nC 1 1 1 1\n",
        expectedStdout: "C: CoD 3 / tamaño 1\nA: CoD 6 / tamaño 4\nB: CoD 9 / tamaño 6\n",
        visible: false,
        description: "A y B empatan con 1.5",
      },
      {
        stdin: "5\n2\nX 1 1 1 3\nY 4 4 4 3\n",
        expectedStdout: "Y: CoD 12 / tamaño 3\nX: CoD 3 / tamaño 3\n",
        visible: false,
        description: "k mayor que n",
      },
    ],
  },
  {
    slug: "mm2-backlog-mover",
    title: "El PO reordena el backlog",
    description: "Aplica operaciones de orden sobre el Product Backlog y muestra cómo queda.",
    prompt: `## Operaciones sobre el backlog

**Entrada:**
1. Una línea con los ids del backlog en orden, separados por espacio.
2. Una línea con \`m\`.
3. \`m\` operaciones, una por línea:
   - \`SUBIR id\`: mueve la historia al inicio.
   - \`BAJAR id\`: la mueve al final.
   - \`QUITAR id\`: la elimina.
   - \`AGREGAR id\`: la agrega al final.

Si \`SUBIR\`, \`BAJAR\` o \`QUITAR\` usan un id que no está, imprime \`No existe: id\` en ese momento y sigue.

**Salida final:** \`Backlog: ids\` separados por espacio, o \`Backlog: (vacío)\`.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        List<string> backlog = new List<string>(Console.ReadLine().Split(' '));
        int m = int.Parse(Console.ReadLine());
        for (int i = 0; i < m; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            string operacion = d[0];
            string id = d[1];
            // TODO: aplica la operación
        }

        // TODO: imprime el backlog final
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        List<string> backlog = new List<string>(Console.ReadLine().Split(' '));
        int m = int.Parse(Console.ReadLine());
        for (int i = 0; i < m; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            string operacion = d[0];
            string id = d[1];

            if (operacion == "AGREGAR")
            {
                backlog.Add(id);
                continue;
            }
            if (!backlog.Contains(id))
            {
                Console.WriteLine("No existe: " + id);
                continue;
            }

            backlog.Remove(id);
            if (operacion == "SUBIR")
            {
                backlog.Insert(0, id);
            }
            else if (operacion == "BAJAR")
            {
                backlog.Add(id);
            }
        }

        string contenido = backlog.Count == 0 ? "(vacío)" : string.Join(" ", backlog);
        Console.WriteLine("Backlog: " + contenido);
    }
}`,
    hints: [
      "¿Qué tienen en común SUBIR, BAJAR y QUITAR?",
      "Las tres empiezan quitando el id; luego SUBIR lo inserta en 0 y BAJAR lo agrega al final.",
    ],
    difficulty: "medium",
    xpReward: 26,
    testCases: [
      {
        stdin: "H1 H2 H3 H4\n3\nSUBIR H3\nQUITAR H1\nAGREGAR H5\n",
        expectedStdout: "Backlog: H3 H2 H4 H5\n",
        visible: true,
        description: "Subir, quitar y agregar",
      },
      {
        stdin: "A B\n3\nBAJAR A\nQUITAR Z\nSUBIR B\n",
        expectedStdout: "No existe: Z\nBacklog: B A\n",
        visible: false,
        description: "Id inexistente",
      },
      {
        stdin: "X\n1\nQUITAR X\n",
        expectedStdout: "Backlog: (vacío)\n",
        visible: false,
        description: "Backlog vacío",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
