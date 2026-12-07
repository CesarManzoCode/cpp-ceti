import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "mm2-wip-movimientos",
    title: "Movimientos con límite WIP",
    description: "Simula movimientos de tarjetas que se bloquean cuando una columna llegó a su límite.",
    prompt: `## Tablero que respeta el WIP

Columnas: \`POR_HACER\`, \`EN_PROCESO\`, \`EN_REVISION\`, \`TERMINADO\`. Todas las tarjetas empiezan en POR_HACER. Sólo EN_PROCESO y EN_REVISION tienen límite.

**Entrada:**
1. Una línea \`limiteProceso limiteRevision\`.
2. Una línea con los ids separados por espacio.
3. Una línea con \`m\`.
4. \`m\` líneas \`id DESTINO\`.

**Reglas, en orden:**
1. Sólo se permite avanzar exactamente una columna; si no: \`id: inválido\`.
2. Si la columna destino ya tiene tantas tarjetas como su límite: \`id: bloqueado por WIP en DESTINO\`.
3. Si no, se mueve: \`id: -> DESTINO\`.

**Al final:** \`Terminadas: k\`.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] columnas = { "POR_HACER", "EN_PROCESO", "EN_REVISION", "TERMINADO" };
        string[] l = Console.ReadLine().Split(' ');
        int[] limites = { int.MaxValue, int.Parse(l[0]), int.Parse(l[1]), int.MaxValue };

        string[] ids = Console.ReadLine().Split(' ');
        Dictionary<string, int> estado = new Dictionary<string, int>();
        foreach (string id in ids)
        {
            estado[id] = 0;
        }
        int[] conteo = new int[4];
        conteo[0] = ids.Length;

        int m = int.Parse(Console.ReadLine());
        for (int i = 0; i < m; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            // TODO: aplica las tres reglas
        }

        Console.WriteLine("Terminadas: " + conteo[3]);
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] columnas = { "POR_HACER", "EN_PROCESO", "EN_REVISION", "TERMINADO" };
        string[] l = Console.ReadLine().Split(' ');
        int[] limites = { int.MaxValue, int.Parse(l[0]), int.Parse(l[1]), int.MaxValue };

        string[] ids = Console.ReadLine().Split(' ');
        Dictionary<string, int> estado = new Dictionary<string, int>();
        foreach (string id in ids)
        {
            estado[id] = 0;
        }
        int[] conteo = new int[4];
        conteo[0] = ids.Length;

        int m = int.Parse(Console.ReadLine());
        for (int i = 0; i < m; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            string tarjeta = d[0];
            int destino = Array.IndexOf(columnas, d[1]);
            int origen = estado[tarjeta];

            if (destino != origen + 1)
            {
                Console.WriteLine(tarjeta + ": inválido");
                continue;
            }
            if (conteo[destino] >= limites[destino])
            {
                Console.WriteLine(tarjeta + ": bloqueado por WIP en " + columnas[destino]);
                continue;
            }

            conteo[origen]--;
            conteo[destino]++;
            estado[tarjeta] = destino;
            Console.WriteLine(tarjeta + ": -> " + columnas[destino]);
        }

        Console.WriteLine("Terminadas: " + conteo[3]);
    }
}`,
    hints: [
      "¿Qué información necesitas para saber si una columna está llena?",
      "Lleva un conteo por columna y actualízalo en origen y destino al mover.",
      "Las columnas sin límite pueden usar `int.MaxValue`.",
    ],
    difficulty: "hard",
    xpReward: 35,
    testCases: [
      {
        stdin: "1 1\nH1 H2 H3\n6\nH1 EN_PROCESO\nH2 EN_PROCESO\nH1 EN_REVISION\nH2 EN_PROCESO\nH2 EN_REVISION\nH1 TERMINADO\n",
        expectedStdout:
          "H1: -> EN_PROCESO\nH2: bloqueado por WIP en EN_PROCESO\nH1: -> EN_REVISION\nH2: -> EN_PROCESO\nH2: bloqueado por WIP en EN_REVISION\nH1: -> TERMINADO\nTerminadas: 1\n",
        visible: true,
        description: "Límites de 1 en ambas columnas",
      },
      {
        stdin: "2 2\nA B\n2\nA EN_REVISION\nB EN_PROCESO\n",
        expectedStdout: "A: inválido\nB: -> EN_PROCESO\nTerminadas: 0\n",
        visible: false,
        description: "Salto de columna",
      },
      {
        stdin: "1 1\nX\n3\nX EN_PROCESO\nX EN_REVISION\nX TERMINADO\n",
        expectedStdout: "X: -> EN_PROCESO\nX: -> EN_REVISION\nX: -> TERMINADO\nTerminadas: 1\n",
        visible: false,
        description: "Una tarjeta recorre todo el tablero",
      },
    ],
  },
  {
    slug: "mm2-impedimentos-abiertos",
    title: "Registro de impedimentos",
    description: "Lleva el registro de impedimentos que el Scrum Master abre y cierra durante el sprint.",
    prompt: `## Impedimentos abiertos

**Entrada:** una línea con \`m\`; después \`m\` eventos:
- \`ABRIR id texto del impedimento\` (el texto puede tener espacios)
- \`CERRAR id\`

Si se intenta cerrar un id que no está abierto, imprime \`No existe: id\` en ese momento.

**Salida final:**
1. Los impedimentos que siguen abiertos, ordenados por id (orden ordinal): \`id: texto\`.
2. \`Abiertos: k\`.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int m = int.Parse(Console.ReadLine());
        Dictionary<string, string> abiertos = new Dictionary<string, string>();

        for (int i = 0; i < m; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, 3);
            // TODO: procesa ABRIR y CERRAR
        }

        // TODO: imprime los abiertos ordenados y el total
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int m = int.Parse(Console.ReadLine());
        Dictionary<string, string> abiertos = new Dictionary<string, string>();

        for (int i = 0; i < m; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, 3);
            if (p[0] == "ABRIR")
            {
                abiertos[p[1]] = p[2];
            }
            else if (abiertos.ContainsKey(p[1]))
            {
                abiertos.Remove(p[1]);
            }
            else
            {
                Console.WriteLine("No existe: " + p[1]);
            }
        }

        List<string> ids = new List<string>(abiertos.Keys);
        ids.Sort(string.CompareOrdinal);
        foreach (string id in ids)
        {
            Console.WriteLine(id + ": " + abiertos[id]);
        }
        Console.WriteLine("Abiertos: " + abiertos.Count);
    }
}`,
    hints: [
      "¿Cómo separas una línea en tres partes si la tercera tiene espacios?",
      "`Split(new char[] { ' ' }, 3)` corta como máximo en tres partes.",
      "Ordena las claves antes de imprimir: el orden del diccionario no está garantizado.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin:
          "4\nABRIR I1 Servidor de pruebas caido\nABRIR I2 Falta acceso a la base\nCERRAR I1\nABRIR I3 Cliente no responde\n",
        expectedStdout: "I2: Falta acceso a la base\nI3: Cliente no responde\nAbiertos: 2\n",
        visible: true,
        description: "Uno cerrado, dos abiertos",
      },
      {
        stdin: "2\nABRIR B2 Licencia vencida\nCERRAR B2\n",
        expectedStdout: "Abiertos: 0\n",
        visible: false,
        description: "Todo cerrado",
      },
      {
        stdin: "3\nABRIR Z1 Equipo sin internet\nCERRAR Q9\nABRIR A1 Requisito ambiguo\n",
        expectedStdout: "No existe: Q9\nA1: Requisito ambiguo\nZ1: Equipo sin internet\nAbiertos: 2\n",
        visible: false,
        description: "Cierre de un id inexistente y orden por id",
      },
    ],
  },
  {
    slug: "mm2-tarjetas-envejecidas",
    title: "Tarjetas envejecidas",
    description: "Detecta las tarjetas que llevan demasiados días en curso para atenderlas en la Daily.",
    prompt: `## ¿Qué tarjetas se están atorando?

**Entrada:**
1. Una línea con el umbral \`u\` de días.
2. Una línea con \`n\`.
3. \`n\` líneas \`id ESTADO dias\` (días que lleva en su estado actual).

**Salida:**
- Si ninguna tarjeta tiene más de \`u\` días: \`Flujo sano: ninguna tarjeta supera u días\`.
- Si no, las tarjetas con más de \`u\` días, de mayor a menor número de días (empates: orden de entrada), una por línea como \`id ESTADO dias\`, y al final \`Envejecidas: k\`.`,
    starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        int umbral = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        List<string[]> viejas = new List<string[]>();

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            // TODO: guarda las que superan el umbral
        }

        // TODO: ordena e imprime
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        int umbral = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        List<string[]> viejas = new List<string[]>();

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            if (int.Parse(d[2]) > umbral)
            {
                viejas.Add(d);
            }
        }

        if (viejas.Count == 0)
        {
            Console.WriteLine("Flujo sano: ninguna tarjeta supera " + umbral + " días");
            return;
        }

        foreach (string[] t in viejas.OrderByDescending(x => int.Parse(x[2])))
        {
            Console.WriteLine(t[0] + " " + t[1] + " " + t[2]);
        }
        Console.WriteLine("Envejecidas: " + viejas.Count);
    }
}`,
    hints: [
      "¿Una tarjeta con exactamente `u` días está envejecida?",
      "`OrderByDescending` es estable: respeta el orden de entrada en los empates.",
    ],
    difficulty: "medium",
    xpReward: 26,
    testCases: [
      {
        stdin: "3\n4\nH1 EN_PROCESO 5\nH2 EN_REVISION 2\nH3 EN_PROCESO 7\nH4 EN_REVISION 5\n",
        expectedStdout: "H3 EN_PROCESO 7\nH1 EN_PROCESO 5\nH4 EN_REVISION 5\nEnvejecidas: 3\n",
        visible: true,
        description: "Tres tarjetas viejas con empate",
      },
      {
        stdin: "5\n2\nA EN_PROCESO 5\nB EN_REVISION 1\n",
        expectedStdout: "Flujo sano: ninguna tarjeta supera 5 días\n",
        visible: false,
        description: "Justo en el umbral",
      },
      {
        stdin: "0\n1\nZ EN_REVISION 1\n",
        expectedStdout: "Z EN_REVISION 1\nEnvejecidas: 1\n",
        visible: false,
        description: "Umbral cero",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
