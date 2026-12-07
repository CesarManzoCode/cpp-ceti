import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "agregados",
  title: "Sum, Average, Count, Min y Max",
  description:
    "Reduce una colección a un número con los operadores de agregación y cuida el caso de la colección vacía.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# De muchos valores a uno

| Método | Devuelve | Con colección vacía |
| --- | --- | --- |
| \`Sum()\` | suma (\`int\` si los datos son \`int\`) | \`0\` |
| \`Count()\` | cuántos hay | \`0\` |
| \`Average()\` | promedio, **siempre \`double\`** | lanza \`InvalidOperationException\` |
| \`Min()\` / \`Max()\` | menor / mayor | lanza \`InvalidOperationException\` |

Todos aceptan un **selector** para agregar una propiedad de objetos:

\`\`\`csharp
int unidades = pedidos.Sum(p => p.Cantidad);
double precioMedio = pedidos.Average(p => p.Precio);
\`\`\`

Al imprimir un \`double\`, fija el formato: \`promedio.ToString("F2", CultureInfo.InvariantCulture)\`. Sin la cultura invariante, un servidor configurado en otro idioma podría escribir \`82,20\`.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Program
{
    static void Main()
    {
        List<int> ventas = new List<int> { 1200, 850, 430, 2100 };

        Console.WriteLine(ventas.Sum());
        Console.WriteLine(ventas.Count());
        Console.WriteLine(ventas.Min() + " - " + ventas.Max());

        double promedio = ventas.Average();
        Console.WriteLine(promedio.ToString("F2", CultureInfo.InvariantCulture));
    }
}`,
      explanation:
        "La suma es 4580 y hay 4 ventas, así que el promedio es 1145. `F2` lo escribe con dos decimales y punto decimal.",
      runnable: true,
      expectedOutput: `4580
4
430 - 2100
1145.00`,
    },
    {
      type: "quiz",
      question: "¿Qué pasa con `new List<int>().Average()`?",
      options: [
        "Devuelve 0.",
        "Devuelve `double.NaN`.",
        "Lanza `InvalidOperationException`.",
        "No compila.",
      ],
      correctIndex: 2,
      feedbackPerOption: [
        "`Sum` sí devuelve 0 con una lista vacía, pero `Average` no puede dividir entre cero elementos.",
        "LINQ no devuelve NaN aquí: lanza una excepción.",
        "",
        "Compila sin problema; el error aparece al ejecutar.",
      ],
      explanation:
        "`Average`, `Min` y `Max` necesitan al menos un elemento. Revisa `Count()` o `Any()` antes de usarlos.",
    },
    {
      type: "fill_blank",
      prompt:
        "Calcula el importe total (`Cantidad * Precio`), el promedio de piezas por pedido y el precio más alto.",
      template: `int total = pedidos.{{0}}(p => p.Cantidad * p.Precio);
double media = pedidos.{{1}}(p => p.Cantidad);
int mayor = pedidos.{{2}}(p => p.Precio);`,
      blanks: [{ answer: "Sum" }, { answer: "Average" }, { answer: "Max" }],
      explanation: "Cada operador recibe un selector que dice qué valor agregar.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Estadísticas del grupo

Lee las calificaciones de un grupo y muestra con LINQ:

\`\`\`
Alumnos: n
Promedio: x.xx
Máxima: M
Mínima: m
Aprobados: k
\`\`\`

Aprobado es \`>= 70\`. El promedio va con dos decimales (\`F2\`, \`CultureInfo.InvariantCulture\`). Si \`n\` es 0, imprime sólo \`Sin datos\` (no llames a \`Average\`, \`Max\` ni \`Min\`).

**Entrada**: línea 1 \`n\`; línea 2 las \`n\` calificaciones separadas por espacio (vacía si \`n\` es 0).`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string linea = Console.ReadLine() ?? "";
        List<int> notas = linea
            .Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries)
            .Select(s => int.Parse(s))
            .ToList();

        // TODO: estadísticas con LINQ
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string linea = Console.ReadLine() ?? "";
        List<int> notas = linea
            .Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries)
            .Select(s => int.Parse(s))
            .ToList();

        if (notas.Count == 0)
        {
            Console.WriteLine("Sin datos");
            return;
        }

        Console.WriteLine("Alumnos: " + notas.Count);
        Console.WriteLine("Promedio: " + notas.Average().ToString("F2", CultureInfo.InvariantCulture));
        Console.WriteLine("Máxima: " + notas.Max());
        Console.WriteLine("Mínima: " + notas.Min());
        Console.WriteLine("Aprobados: " + notas.Count(c => c >= 70));
    }
}`,
        hints: [
          "¿Qué operadores fallan con una lista vacía y cómo lo evitas?",
          "`Count(c => c >= 70)` cuenta aprobados sin un `Where` aparte.",
          "`notas.Average()` ya devuelve `double`; sólo falta darle formato con `F2`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            visible: true,
            stdin: "5\n85 70 64 100 92\n",
            expectedStdout: "Alumnos: 5\nPromedio: 82.20\nMáxima: 100\nMínima: 64\nAprobados: 4\n",
            description: "Grupo normal",
          },
          {
            visible: false,
            stdin: "1\n50\n",
            expectedStdout: "Alumnos: 1\nPromedio: 50.00\nMáxima: 50\nMínima: 50\nAprobados: 0\n",
            description: "Un solo alumno reprobado",
          },
          {
            visible: false,
            stdin: "0\n\n",
            expectedStdout: "Sin datos\n",
            description: "Grupo vacío",
          },
          {
            visible: false,
            stdin: "3\n69 70 71\n",
            expectedStdout: "Alumnos: 3\nPromedio: 70.00\nMáxima: 71\nMínima: 69\nAprobados: 2\n",
            description: "Frontera de aprobación",
          },
        ],
      },
    },
  ],
});
