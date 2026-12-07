import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "mm2-tarjeta-historia",
    title: "Tarjeta completa de historia",
    description: "Imprime una historia con sus criterios de aceptación en formato Dado / Cuando / Entonces.",
    prompt: `## Tarjeta de historia con criterios

**Entrada:**
1. Una línea \`rol|accion|beneficio\`.
2. Una línea con \`n\`, el número de criterios.
3. \`n\` líneas \`dado|cuando|entonces\`.

**Salida:**
1. \`Como ROL, quiero ACCION para BENEFICIO.\`
2. Si \`n\` es 0: \`Sin criterios: la historia no se puede confirmar\` y nada más.
3. Si no, por cada criterio \`k\` (desde 1), cuatro líneas (las tres últimas con **dos espacios** al inicio):
\`\`\`
Criterio k:
  Dado ...
  Cuando ...
  Entonces ...
\`\`\``,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        string[] h = Console.ReadLine().Split('|');
        int n = int.Parse(Console.ReadLine());

        // TODO: imprime la historia

        for (int i = 0; i < n; i++)
        {
            string[] c = Console.ReadLine().Split('|');
            // TODO: imprime el criterio
        }
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        string[] h = Console.ReadLine().Split('|');
        int n = int.Parse(Console.ReadLine());

        Console.WriteLine("Como " + h[0] + ", quiero " + h[1] + " para " + h[2] + ".");
        if (n == 0)
        {
            Console.WriteLine("Sin criterios: la historia no se puede confirmar");
            return;
        }

        for (int i = 0; i < n; i++)
        {
            string[] c = Console.ReadLine().Split('|');
            Console.WriteLine("Criterio " + (i + 1) + ":");
            Console.WriteLine("  Dado " + c[0]);
            Console.WriteLine("  Cuando " + c[1]);
            Console.WriteLine("  Entonces " + c[2]);
        }
    }
}`,
    hints: [
      "¿Qué separador divide las partes de cada línea?",
      "Las líneas de Dado, Cuando y Entonces empiezan con dos espacios.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin:
          "alumno|reponer mi credencial|no perder el acceso al plantel\n1\nque reporte mi credencial como perdida|pague la reposicion|recibo un folio de entrega\n",
        expectedStdout:
          "Como alumno, quiero reponer mi credencial para no perder el acceso al plantel.\nCriterio 1:\n  Dado que reporte mi credencial como perdida\n  Cuando pague la reposicion\n  Entonces recibo un folio de entrega\n",
        visible: true,
        description: "Un criterio",
      },
      {
        stdin:
          "maestro|subir tareas|que mis grupos las vean\n2\nun grupo asignado|subo un archivo PDF|el grupo lo ve en su lista\nun archivo de 30 MB|intento subirlo|veo el mensaje limite excedido\n",
        expectedStdout:
          "Como maestro, quiero subir tareas para que mis grupos las vean.\nCriterio 1:\n  Dado un grupo asignado\n  Cuando subo un archivo PDF\n  Entonces el grupo lo ve en su lista\nCriterio 2:\n  Dado un archivo de 30 MB\n  Cuando intento subirlo\n  Entonces veo el mensaje limite excedido\n",
        visible: false,
        description: "Dos criterios",
      },
      {
        stdin: "cajero|cerrar caja|cuadrar el efectivo\n0\n",
        expectedStdout:
          "Como cajero, quiero cerrar caja para cuadrar el efectivo.\nSin criterios: la historia no se puede confirmar\n",
        visible: false,
        description: "Sin criterios",
      },
    ],
  },
  {
    slug: "mm2-puntos-por-epica",
    title: "Puntos por épica",
    description: "Agrupa historias por épica y suma sus puntos con un diccionario.",
    prompt: `## Tamaño de cada épica

**Entrada:** una línea con \`n\`; después \`n\` líneas \`historia epica puntos\`.

**Salida:** una línea por épica, ordenadas alfabéticamente por nombre (orden ordinal):
\`EPICA -> puntos: P, historias: H\``,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        Dictionary<string, int> puntos = new Dictionary<string, int>();
        Dictionary<string, int> conteo = new Dictionary<string, int>();

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            // TODO: acumula por épica
        }

        // TODO: ordena las épicas e imprímelas
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        Dictionary<string, int> puntos = new Dictionary<string, int>();
        Dictionary<string, int> conteo = new Dictionary<string, int>();

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            string epica = d[1];
            int p = int.Parse(d[2]);
            if (!puntos.ContainsKey(epica))
            {
                puntos[epica] = 0;
                conteo[epica] = 0;
            }
            puntos[epica] += p;
            conteo[epica]++;
        }

        List<string> epicas = new List<string>(puntos.Keys);
        epicas.Sort(string.CompareOrdinal);
        foreach (string e in epicas)
        {
            Console.WriteLine(e + " -> puntos: " + puntos[e] + ", historias: " + conteo[e]);
        }
    }
}`,
    hints: [
      "¿Qué pasa si sumas a una clave que todavía no existe en el diccionario?",
      "Inicializa la épica en 0 la primera vez que aparece.",
      "El orden de un `Dictionary` no está garantizado: copia las claves a una lista y ordénala con `string.CompareOrdinal`.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: "4\nH1 E2 5\nH2 E1 3\nH3 E2 8\nH4 E1 5\n",
        expectedStdout: "E1 -> puntos: 8, historias: 2\nE2 -> puntos: 13, historias: 2\n",
        visible: true,
        description: "Dos épicas intercaladas",
      },
      {
        stdin: "1\nH9 PAGOS 3\n",
        expectedStdout: "PAGOS -> puntos: 3, historias: 1\n",
        visible: false,
        description: "Una sola historia",
      },
      {
        stdin: "3\nA ZETA 1\nB ALFA 2\nC ZETA 2\n",
        expectedStdout: "ALFA -> puntos: 2, historias: 1\nZETA -> puntos: 3, historias: 2\n",
        visible: false,
        description: "El orden de salida no es el de entrada",
      },
    ],
  },
  {
    slug: "mm2-criterio-gherkin",
    title: "Revisor de criterios Dado / Cuando / Entonces",
    description: "Valida que cada criterio tenga contexto, acción y resultado en el orden correcto.",
    prompt: `## Revisa la forma de los criterios

Cada criterio viene en una sola línea, por ejemplo: \`Dado un carrito con 2 productos cuando pago entonces recibo mi ticket\`.

**Entrada:** una línea con \`n\`; después \`n\` líneas de texto.

**Reglas, en este orden (reporta la primera que falle):**
1. Debe empezar con \`Dado \` → si no: \`falta DADO\`
2. Debe contener \` cuando \` (con espacios) → si no: \`falta CUANDO\`
3. Debe contener \` entonces \` (con espacios) → si no: \`falta ENTONCES\`
4. \` entonces \` debe aparecer después de \` cuando \` → si no: \`orden incorrecto\`

**Salida:** \`Criterio k: RESULTADO\`, donde RESULTADO es el problema encontrado o \`válido\`.

Usa \`StringComparison.Ordinal\` en las búsquedas.`,
    starterCode: `using System;

class Program
{
    static string Revisar(string criterio)
    {
        // TODO: aplica las cuatro reglas
        return "válido";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string criterio = Console.ReadLine();
            Console.WriteLine("Criterio " + (i + 1) + ": " + Revisar(criterio));
        }
    }
}`,
    solutionCode: `using System;

class Program
{
    static string Revisar(string criterio)
    {
        if (!criterio.StartsWith("Dado ", StringComparison.Ordinal))
        {
            return "falta DADO";
        }
        int iCuando = criterio.IndexOf(" cuando ", StringComparison.Ordinal);
        if (iCuando < 0)
        {
            return "falta CUANDO";
        }
        int iEntonces = criterio.IndexOf(" entonces ", StringComparison.Ordinal);
        if (iEntonces < 0)
        {
            return "falta ENTONCES";
        }
        if (iEntonces < iCuando)
        {
            return "orden incorrecto";
        }
        return "válido";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string criterio = Console.ReadLine();
            Console.WriteLine("Criterio " + (i + 1) + ": " + Revisar(criterio));
        }
    }
}`,
    hints: [
      "¿Qué método de `string` te dice en qué posición aparece un texto?",
      "`IndexOf` devuelve -1 si no encuentra el texto.",
      "Compara las dos posiciones para revisar el orden.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin:
          "3\nDado un carrito con 2 productos cuando pago entonces recibo mi ticket\nCuando pago entonces recibo mi ticket\nDado un carrito vacio cuando pago\n",
        expectedStdout: "Criterio 1: válido\nCriterio 2: falta DADO\nCriterio 3: falta ENTONCES\n",
        visible: true,
        description: "Válido, sin contexto y sin resultado",
      },
      {
        stdin:
          "2\nDado un alumno entonces se inscribe cuando paga\nDado un grupo lleno y otro alumno entonces no se inscribe\n",
        expectedStdout: "Criterio 1: orden incorrecto\nCriterio 2: falta CUANDO\n",
        visible: false,
        description: "Orden invertido y sin acción",
      },
      {
        stdin: "1\nDado saldo 0 cuando compro entonces veo saldo insuficiente\n",
        expectedStdout: "Criterio 1: válido\n",
        visible: false,
        description: "Un criterio válido",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
