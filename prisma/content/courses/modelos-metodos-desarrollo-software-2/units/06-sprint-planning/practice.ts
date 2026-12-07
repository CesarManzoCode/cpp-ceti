import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "mm2-capacidad-puntos",
    title: "Capacidad en puntos",
    description: "Ajusta la velocidad histórica a la disponibilidad real del sprint.",
    prompt: `## De horas a puntos

**Entrada:** tres líneas con enteros:
1. \`v\`: velocidad promedio del equipo en puntos.
2. \`H\`: horas que el equipo tiene en un sprint normal.
3. \`D\`: horas disponibles en este sprint.

**Cálculo:**
- Disponibilidad = \`D * 100 / H\` (división entera).
- Capacidad sugerida = \`v * D / H\` (división entera), pero **nunca mayor que \`v\`**: tener más horas no garantiza más velocidad.

**Salida:**
\`\`\`
Disponibilidad: P%
Capacidad sugerida: X puntos
\`\`\``,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int velocidad = int.Parse(Console.ReadLine());
        int horasNormales = int.Parse(Console.ReadLine());
        int horasDisponibles = int.Parse(Console.ReadLine());

        // TODO
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        int velocidad = int.Parse(Console.ReadLine());
        int horasNormales = int.Parse(Console.ReadLine());
        int horasDisponibles = int.Parse(Console.ReadLine());

        int disponibilidad = horasDisponibles * 100 / horasNormales;
        int capacidad = Math.Min(velocidad, velocidad * horasDisponibles / horasNormales);

        Console.WriteLine("Disponibilidad: " + disponibilidad + "%");
        Console.WriteLine("Capacidad sugerida: " + capacidad + " puntos");
    }
}`,
    hints: [
      "¿En qué orden multiplicas y divides para no perder precisión con enteros?",
      "`Math.Min` limita la capacidad a la velocidad histórica.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: "30\n200\n150\n",
        expectedStdout: "Disponibilidad: 75%\nCapacidad sugerida: 22 puntos\n",
        visible: true,
        description: "Sprint con ausencias",
      },
      {
        stdin: "24\n160\n160\n",
        expectedStdout: "Disponibilidad: 100%\nCapacidad sugerida: 24 puntos\n",
        visible: false,
        description: "Sprint normal",
      },
      {
        stdin: "20\n100\n130\n",
        expectedStdout: "Disponibilidad: 130%\nCapacidad sugerida: 20 puntos\n",
        visible: false,
        description: "Más horas no suben la capacidad",
      },
    ],
  },
  {
    slug: "mm2-seleccion-saltando",
    title: "Selección saltando historias",
    description: "Variante de selección que salta las historias que no caben y sigue con las siguientes.",
    prompt: `## Selección con salto

Algunos equipos, de acuerdo con su PO, permiten saltar una historia que no cabe y seguir con las siguientes.

**Entrada:**
1. Una línea con la capacidad \`C\`.
2. Una línea con \`n\`.
3. \`n\` líneas \`id puntos\` en orden del backlog.

Recorre en orden: si la historia cabe en lo que queda, entra; si no, se queda en el backlog y sigues con la siguiente.

**Salida:**
\`\`\`
Sprint: ids que entraron (o (vacío))
Comprometido: X de C
Quedan en el backlog: ids que no entraron (o (ninguna))
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int capacidad = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        List<string> sprint = new List<string>();
        List<string> quedan = new List<string>();
        int usado = 0;

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            // TODO: decide si entra o se queda
        }

        // TODO: imprime el resultado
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
        List<string> sprint = new List<string>();
        List<string> quedan = new List<string>();
        int usado = 0;

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            string id = d[0];
            int puntos = int.Parse(d[1]);
            if (usado + puntos <= capacidad)
            {
                sprint.Add(id);
                usado += puntos;
            }
            else
            {
                quedan.Add(id);
            }
        }

        Console.WriteLine("Sprint: " + (sprint.Count == 0 ? "(vacío)" : string.Join(" ", sprint)));
        Console.WriteLine("Comprometido: " + usado + " de " + capacidad);
        Console.WriteLine("Quedan en el backlog: " + (quedan.Count == 0 ? "(ninguna)" : string.Join(" ", quedan)));
    }
}`,
    hints: [
      "¿Qué cambia respecto a detenerse en la primera que no cabe?",
      "En lugar de `break`, guarda la historia en la lista de las que se quedan y continúa.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "20\n5\nH1 8\nH2 5\nH3 5\nH4 3\nH5 1\n",
        expectedStdout: "Sprint: H1 H2 H3 H5\nComprometido: 19 de 20\nQuedan en el backlog: H4\n",
        visible: true,
        description: "Se salta H4 y entra H5",
      },
      {
        stdin: "5\n3\nA 8\nB 13\nC 5\n",
        expectedStdout: "Sprint: C\nComprometido: 5 de 5\nQuedan en el backlog: A B\n",
        visible: false,
        description: "Las primeras son demasiado grandes",
      },
      {
        stdin: "2\n1\nZ 3\n",
        expectedStdout: "Sprint: (vacío)\nComprometido: 0 de 2\nQuedan en el backlog: Z\n",
        visible: false,
        description: "Nada cabe",
      },
      {
        stdin: "9\n2\nP 4\nQ 5\n",
        expectedStdout: "Sprint: P Q\nComprometido: 9 de 9\nQuedan en el backlog: (ninguna)\n",
        visible: false,
        description: "Todo cabe",
      },
    ],
  },
  {
    slug: "mm2-carga-por-persona",
    title: "Carga por persona",
    description: "Suma las horas de tareas que cada quien tomó y detecta sobrecargas en el plan.",
    prompt: `## ¿Alguien quedó sobrecargado?

**Entrada:**
1. Una línea con la capacidad por persona \`c\` en horas.
2. Una línea con \`n\`.
3. \`n\` líneas \`tarea|horas|persona\`.

**Salida:**
1. Una línea por persona, ordenadas por nombre (orden ordinal): \`nombre: H h\`, agregando \` (sobrecarga)\` al final si \`H > c\`.
2. \`Personas con sobrecarga: k\`.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int capacidad = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        Dictionary<string, int> horas = new Dictionary<string, int>();

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            // TODO: acumula horas por persona
        }

        // TODO: ordena los nombres e imprime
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
        Dictionary<string, int> horas = new Dictionary<string, int>();

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            int h = int.Parse(p[1]);
            string persona = p[2];
            if (!horas.ContainsKey(persona))
            {
                horas[persona] = 0;
            }
            horas[persona] += h;
        }

        List<string> nombres = new List<string>(horas.Keys);
        nombres.Sort(string.CompareOrdinal);
        int sobrecargadas = 0;
        foreach (string nombre in nombres)
        {
            string linea = nombre + ": " + horas[nombre] + " h";
            if (horas[nombre] > capacidad)
            {
                linea += " (sobrecarga)";
                sobrecargadas++;
            }
            Console.WriteLine(linea);
        }
        Console.WriteLine("Personas con sobrecarga: " + sobrecargadas);
    }
}`,
    hints: [
      "¿Qué estructura acumula un total por nombre?",
      "Copia las claves a una lista y ordénalas con `string.CompareOrdinal`.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: "30\n5\nLogin|12|Luis\nPruebas|10|Ana\nPagos|20|Luis\nReporte|8|Ana\nDeploy|4|Mara\n",
        expectedStdout: "Ana: 18 h\nLuis: 32 h (sobrecarga)\nMara: 4 h\nPersonas con sobrecarga: 1\n",
        visible: true,
        description: "Una persona sobrecargada",
      },
      {
        stdin: "10\n2\nA|10|Zoe\nB|1|Abel\n",
        expectedStdout: "Abel: 1 h\nZoe: 10 h\nPersonas con sobrecarga: 0\n",
        visible: false,
        description: "Justo en la capacidad",
      },
      {
        stdin: "5\n2\nX|6|Ivan\nY|6|Ivan\n",
        expectedStdout: "Ivan: 12 h (sobrecarga)\nPersonas con sobrecarga: 1\n",
        visible: false,
        description: "Dos tareas de la misma persona",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
