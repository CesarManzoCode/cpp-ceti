import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "distinct-todictionary",
  title: "Distinct y ToDictionary",
  description:
    "Elimina repetidos, convierte consultas en diccionarios para búsquedas rápidas y ordena las claves antes de imprimir.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Quitar repetidos y construir índices

- \`Distinct()\` deja **una** aparición de cada valor.
- \`ToDictionary(x => clave, x => valor)\` construye un \`Dictionary\` a partir de una consulta. Si dos elementos producen la **misma clave**, lanza \`ArgumentException\`: agrupa antes (\`GroupBy\`) cuando puede haber repetidos.

\`\`\`csharp
Dictionary<string, int> conteo = visitas
    .GroupBy(v => v)
    .ToDictionary(g => g.Key, g => g.Count());
\`\`\`

**El orden de un \`Dictionary\` (y el de \`Distinct\`) no es parte de su contrato.** Antes de imprimir, ordena:

\`\`\`csharp
foreach (string clave in conteo.Keys.OrderBy(k => k, StringComparer.Ordinal))
\`\`\``,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<string> visitas = new List<string> { "lab", "biblio", "lab", "cafe", "biblio", "lab" };

        var lugares = visitas.Distinct().OrderBy(l => l, StringComparer.Ordinal);
        Console.WriteLine(string.Join(", ", lugares));

        Dictionary<string, int> conteo = visitas
            .GroupBy(v => v)
            .ToDictionary(g => g.Key, g => g.Count());

        foreach (string clave in conteo.Keys.OrderBy(k => k, StringComparer.Ordinal))
        {
            Console.WriteLine(clave + " = " + conteo[clave]);
        }
    }
}`,
      explanation:
        "`Distinct` deja tres lugares; el diccionario guarda cuántas veces aparece cada uno. Ambas salidas se ordenan antes de imprimirse.",
      runnable: true,
      expectedOutput: `biblio, cafe, lab
biblio = 2
cafe = 1
lab = 3`,
    },
    {
      type: "quiz",
      question: "¿Por qué el ejemplo ordena `conteo.Keys` antes de imprimir?",
      options: [
        "Porque `Dictionary` no permite recorrer sus claves sin ordenarlas.",
        "Porque el orden en que un `Dictionary` entrega sus claves no está garantizado; ordenar hace la salida determinista.",
        "Porque `OrderBy` elimina las claves repetidas.",
        "Porque así el diccionario busca más rápido.",
      ],
      correctIndex: 1,
      explanation:
        "Un diccionario está hecho para buscar por clave, no para conservar un orden. Si la salida debe ser estable, ordénala tú.",
    },
    {
      type: "fill_blank",
      prompt:
        "Construye un diccionario clave → precio, obtén las categorías sin repetir y recórrelas en orden ordinal.",
      template: `var precios = productos.{{0}}(p => p.Clave, p => p.Precio);
var categorias = productos.Select(p => p.Categoria).{{1}}();
foreach (var c in categorias.{{2}}(x => x, StringComparer.Ordinal))
    Console.WriteLine(c);`,
      blanks: [{ answer: "ToDictionary" }, { answer: "Distinct" }, { answer: "OrderBy" }],
      explanation:
        "`ToDictionary` crea el índice, `Distinct` quita repetidos y `OrderBy` fija el orden de impresión.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Asistencia al laboratorio

El lector de credenciales registra cada entrada al laboratorio (una matrícula puede aparecer varias veces). Con LINQ:

1. Imprime \`Únicos: k\` (matrículas distintas, con \`Distinct\`).
2. Construye un \`Dictionary<string, int>\` matrícula → entradas (\`GroupBy\` + \`ToDictionary\`) e imprime \`matricula: n\` ordenado por matrícula con \`StringComparer.Ordinal\`.
3. Responde consultas: \`matricula -> n\` (0 si nunca entró; usa \`TryGetValue\`).

**Entrada**

- Línea 1: \`n\`; línea 2: \`n\` matrículas separadas por espacio.
- Línea 3: \`q\`; luego \`q\` matrículas a consultar.

**Salida** (ejemplo)

\`\`\`
Únicos: 3
A01: 2
A03: 3
B02: 1
A01 -> 2
C99 -> 0
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<string> entradas = Console.ReadLine()
            .Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries)
            .ToList();

        // TODO: únicos, diccionario ordenado y consultas
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<string> entradas = Console.ReadLine()
            .Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries)
            .ToList();

        Console.WriteLine("Únicos: " + entradas.Distinct().Count());

        Dictionary<string, int> conteo = entradas
            .GroupBy(m => m)
            .ToDictionary(g => g.Key, g => g.Count());

        foreach (string matricula in conteo.Keys.OrderBy(k => k, StringComparer.Ordinal))
        {
            Console.WriteLine(matricula + ": " + conteo[matricula]);
        }

        int q = int.Parse(Console.ReadLine());
        for (int i = 0; i < q; i++)
        {
            string consulta = Console.ReadLine().Trim();
            int veces;
            if (!conteo.TryGetValue(consulta, out veces)) veces = 0;
            Console.WriteLine(consulta + " -> " + veces);
        }
    }
}`,
        hints: [
          "¿Qué método cuenta matrículas distintas sin escribir un ciclo?",
          "`GroupBy(m => m)` agrupa matrículas iguales; `ToDictionary(g => g.Key, g => g.Count())` arma el conteo.",
          "Con `StringComparer.Ordinal`, `B1` queda antes que `a1` y `a1` antes que `b1`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            visible: true,
            stdin: "6\nA03 A01 A03 B02 A01 A03\n2\nA01\nC99\n",
            expectedStdout: "Únicos: 3\nA01: 2\nA03: 3\nB02: 1\nA01 -> 2\nC99 -> 0\n",
            description: "Repetidos y consulta inexistente",
          },
          {
            visible: false,
            stdin: "1\nZ1\n1\nZ1\n",
            expectedStdout: "Únicos: 1\nZ1: 1\nZ1 -> 1\n",
            description: "Una sola entrada",
          },
          {
            visible: false,
            stdin: "4\nb1 B1 b1 a1\n1\nB1\n",
            expectedStdout: "Únicos: 3\nB1: 1\na1: 1\nb1: 2\nB1 -> 1\n",
            description: "Mayúsculas y minúsculas son distintas",
          },
        ],
      },
    },
  ],
});
