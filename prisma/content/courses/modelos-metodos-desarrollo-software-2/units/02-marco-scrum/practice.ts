import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "mm2-equipo-valido",
    title: "¿Es un Scrum Team válido?",
    description: "Valida tamaño y responsabilidades de un equipo antes de su primer sprint.",
    prompt: `## Valida el equipo

**Entrada:** una línea con \`n\`; después \`n\` líneas \`nombre ROL\`, donde ROL es \`PO\`, \`SM\` o \`DEV\`.

**Revisa en este orden e imprime cada problema que encuentres:**
1. Si hay más de 10 personas: \`Equipo demasiado grande: X personas\`
2. Si no hay exactamente un PO: \`Debe haber exactamente un Product Owner (hay X)\`
3. Si no hay exactamente un SM: \`Debe haber exactamente un Scrum Master (hay X)\`
4. Si no hay ningún DEV: \`Faltan Developers\`

Si no hubo ningún problema, imprime sólo \`Equipo válido: X personas\`.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int po = 0;
        int sm = 0;
        int dev = 0;
        for (int i = 0; i < n; i++)
        {
            string[] datos = Console.ReadLine().Split(' ');
            // TODO: cuenta cada rol
        }

        // TODO: revisa las cuatro reglas en orden
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int po = 0;
        int sm = 0;
        int dev = 0;
        for (int i = 0; i < n; i++)
        {
            string[] datos = Console.ReadLine().Split(' ');
            string rol = datos[1];
            if (rol == "PO") po++;
            else if (rol == "SM") sm++;
            else if (rol == "DEV") dev++;
        }

        bool valido = true;
        if (n > 10)
        {
            Console.WriteLine("Equipo demasiado grande: " + n + " personas");
            valido = false;
        }
        if (po != 1)
        {
            Console.WriteLine("Debe haber exactamente un Product Owner (hay " + po + ")");
            valido = false;
        }
        if (sm != 1)
        {
            Console.WriteLine("Debe haber exactamente un Scrum Master (hay " + sm + ")");
            valido = false;
        }
        if (dev == 0)
        {
            Console.WriteLine("Faltan Developers");
            valido = false;
        }

        if (valido)
        {
            Console.WriteLine("Equipo válido: " + n + " personas");
        }
    }
}`,
    hints: [
      "¿Cuántos contadores necesitas?",
      "Usa un `bool` para saber si alguna regla falló y así decidir si imprimes el mensaje de equipo válido.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "4\nAna PO\nLuis SM\nMara DEV\nIvan DEV\n",
        expectedStdout: "Equipo válido: 4 personas\n",
        visible: true,
        description: "Equipo correcto",
      },
      {
        stdin: "3\nAna PO\nBeto PO\nCiro DEV\n",
        expectedStdout:
          "Debe haber exactamente un Product Owner (hay 2)\nDebe haber exactamente un Scrum Master (hay 0)\n",
        visible: false,
        description: "Dos PO y ningún SM",
      },
      {
        stdin: "2\nAna PO\nLuis SM\n",
        expectedStdout: "Faltan Developers\n",
        visible: false,
        description: "Sin Developers",
      },
      {
        stdin: "11\nA PO\nB SM\nC DEV\nD DEV\nE DEV\nF DEV\nG DEV\nH DEV\nI DEV\nJ DEV\nK DEV\n",
        expectedStdout: "Equipo demasiado grande: 11 personas\n",
        visible: false,
        description: "Once personas",
      },
    ],
  },
  {
    slug: "mm2-daily-timebox",
    title: "Dailies que se alargan",
    description: "Detecta los días en que la Daily Scrum superó sus 15 minutos.",
    prompt: `## Time-box de la Daily

**Entrada:** una línea con \`n\` (días) y otra con \`n\` duraciones en minutos separadas por espacio.

**Salida:**
- Por cada día que dure más de 15 min, en orden: \`Día k: X min (+Y)\`, donde Y son los minutos de más.
- Si hubo al menos uno, al final:
\`\`\`
Días excedidos: c
Minutos de más: total
\`\`\`
- Si ninguno se excedió, sólo: \`Todas las Daily respetaron los 15 minutos\`.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] duraciones = Console.ReadLine().Split(' ');
        int excedidos = 0;
        int minutosDeMas = 0;

        // TODO: recorre los días

        // TODO: imprime el resumen
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] duraciones = Console.ReadLine().Split(' ');
        int excedidos = 0;
        int minutosDeMas = 0;

        for (int i = 0; i < n; i++)
        {
            int minutos = int.Parse(duraciones[i]);
            if (minutos > 15)
            {
                Console.WriteLine("Día " + (i + 1) + ": " + minutos + " min (+" + (minutos - 15) + ")");
                excedidos++;
                minutosDeMas += minutos - 15;
            }
        }

        if (excedidos == 0)
        {
            Console.WriteLine("Todas las Daily respetaron los 15 minutos");
        }
        else
        {
            Console.WriteLine("Días excedidos: " + excedidos);
            Console.WriteLine("Minutos de más: " + minutosDeMas);
        }
    }
}`,
    hints: [
      "¿Cuánto sobra en un día de 18 minutos?",
      "Lleva dos acumuladores: días excedidos y minutos de más.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "5\n12 18 15 25 10\n",
        expectedStdout: "Día 2: 18 min (+3)\nDía 4: 25 min (+10)\nDías excedidos: 2\nMinutos de más: 13\n",
        visible: true,
        description: "Dos días largos",
      },
      {
        stdin: "3\n15 14 9\n",
        expectedStdout: "Todas las Daily respetaron los 15 minutos\n",
        visible: false,
        description: "15 exactos no excede",
      },
      {
        stdin: "1\n16\n",
        expectedStdout: "Día 1: 16 min (+1)\nDías excedidos: 1\nMinutos de más: 1\n",
        visible: false,
        description: "Un minuto de más",
      },
    ],
  },
  {
    slug: "mm2-cancelar-sprint",
    title: "¿Se puede cancelar el sprint?",
    description: "Aplica la regla de cancelación de un sprint según quién la pide y por qué.",
    prompt: `## Cancelación de sprint

**Entrada:** una línea con \`n\`; después \`n\` solicitudes \`ROL OBSOLETO\`, donde ROL es \`PO\`, \`SM\` o \`DEV\` y OBSOLETO es \`SI\` o \`NO\` (si el objetivo del sprint perdió sentido).

**Salida, una línea por solicitud:**
- Si ROL no es \`PO\`: \`Sólo el Product Owner puede cancelar el sprint\`
- Si es \`PO\` y el objetivo es obsoleto: \`Sprint cancelado: lo terminado se revisa y el resto vuelve al backlog\`
- Si es \`PO\` y el objetivo sigue vigente: \`El sprint continúa: el objetivo sigue vigente\``,
    starterCode: `using System;

class Program
{
    static string Resolver(string rol, string obsoleto)
    {
        // TODO: aplica la regla
        return "";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] datos = Console.ReadLine().Split(' ');
            Console.WriteLine(Resolver(datos[0], datos[1]));
        }
    }
}`,
    solutionCode: `using System;

class Program
{
    static string Resolver(string rol, string obsoleto)
    {
        if (rol != "PO")
        {
            return "Sólo el Product Owner puede cancelar el sprint";
        }
        if (obsoleto == "SI")
        {
            return "Sprint cancelado: lo terminado se revisa y el resto vuelve al backlog";
        }
        return "El sprint continúa: el objetivo sigue vigente";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] datos = Console.ReadLine().Split(' ');
            Console.WriteLine(Resolver(datos[0], datos[1]));
        }
    }
}`,
    hints: [
      "¿Qué se revisa primero: quién lo pide o por qué?",
      "Si el rol no es PO, ya no importa la segunda columna.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: "2\nPO SI\nSM SI\n",
        expectedStdout:
          "Sprint cancelado: lo terminado se revisa y el resto vuelve al backlog\nSólo el Product Owner puede cancelar el sprint\n",
        visible: true,
        description: "PO con objetivo obsoleto y SM",
      },
      {
        stdin: "1\nPO NO\n",
        expectedStdout: "El sprint continúa: el objetivo sigue vigente\n",
        visible: false,
        description: "Objetivo vigente",
      },
      {
        stdin: "3\nDEV NO\nPO SI\nPO NO\n",
        expectedStdout:
          "Sólo el Product Owner puede cancelar el sprint\nSprint cancelado: lo terminado se revisa y el resto vuelve al backlog\nEl sprint continúa: el objetivo sigue vigente\n",
        visible: false,
        description: "Tres solicitudes",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
