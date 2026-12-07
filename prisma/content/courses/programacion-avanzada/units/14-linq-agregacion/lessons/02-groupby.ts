import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "groupby",
  title: "GroupBy: resúmenes por categoría",
  description:
    "Agrupa elementos por una clave, agrega cada grupo y ordena los grupos antes de imprimirlos.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Un resumen por cada clave

\`GroupBy(x => clave)\` reparte los elementos en **grupos**. Cada grupo es un \`IGrouping<TClave, T>\`:

- \`g.Key\` es la clave del grupo;
- \`g\` en sí es una secuencia con sus elementos, así que acepta \`Count()\`, \`Sum(...)\`, \`Average(...)\`, \`Max(...)\`…

\`\`\`csharp
var porArea = ventas.GroupBy(v => v.Area);
foreach (var g in porArea)
    Console.WriteLine(g.Key + ": " + g.Sum(v => v.Monto));
\`\`\`

**Ordena los grupos antes de imprimir** (\`OrderBy(g => g.Key, StringComparer.Ordinal)\`): así el reporte no depende del orden en que llegaron los datos.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;
using System.Linq;

class Venta
{
    public string Area { get; set; }
    public int Monto { get; set; }
}

class Program
{
    static void Main()
    {
        List<Venta> ventas = new List<Venta>
        {
            new Venta { Area = "Cafetería", Monto = 120 },
            new Venta { Area = "Papelería", Monto = 45 },
            new Venta { Area = "Cafetería", Monto = 80 },
            new Venta { Area = "Librería", Monto = 300 },
            new Venta { Area = "Papelería", Monto = 15 }
        };

        var porArea = ventas
            .GroupBy(v => v.Area)
            .OrderBy(g => g.Key, StringComparer.Ordinal);

        foreach (var grupo in porArea)
        {
            Console.WriteLine(grupo.Key + " | " + grupo.Count() + " | " + grupo.Sum(v => v.Monto));
        }
    }
}`,
      explanation:
        "Tres grupos: cada uno sabe su clave, cuántas ventas tiene y cuánto suman. Se imprimen ordenados por nombre de área.",
      runnable: true,
      expectedOutput: `Cafetería | 2 | 200
Librería | 1 | 300
Papelería | 2 | 60`,
    },
    {
      type: "quiz",
      question: "Dentro de `foreach (var g in datos.GroupBy(x => x.Area))`, ¿qué es `g`?",
      options: [
        "Un `string` con el nombre del área.",
        "Un grupo: tiene `Key` (el área) y es una secuencia con los elementos de esa área.",
        "Un `int` con el número de elementos del área.",
        "El primer elemento de cada área.",
      ],
      correctIndex: 1,
      explanation:
        "Cada `g` es un `IGrouping`: la clave más todos sus elementos, listos para agregarse.",
    },
    {
      type: "fill_blank",
      prompt:
        "Agrupa a los alumnos por grupo escolar, ordena los grupos por su clave y muestra el promedio de cada uno.",
      template: `var resumen = alumnos
    .{{0}}(a => a.Grupo)
    .OrderBy(g => g.{{1}}, StringComparer.Ordinal);

foreach (var g in resumen)
{
    double prom = g.{{2}}(a => a.Promedio);
    Console.WriteLine(g.Key + ": " + prom.ToString("F2", CultureInfo.InvariantCulture));
}`,
      blanks: [{ answer: "GroupBy" }, { answer: "Key" }, { answer: "Average" }],
      explanation:
        "`GroupBy` crea los grupos, `Key` permite ordenarlos y `Average` resume cada uno.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada expresión dentro de un grupo con lo que calcula.",
      pairs: [
        { left: "g.Key", right: "La clave compartida por el grupo" },
        { left: "g.Count()", right: "Cuántos elementos tiene el grupo" },
        { left: "g.Sum(v => v.Monto)", right: "El total del grupo" },
        { left: "g.Max(v => v.Monto)", right: "El valor más alto del grupo" },
      ],
      explanation: "Un grupo es una secuencia: todos los agregados funcionan sobre él.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Resumen por carrera

Lee registros \`matricula carrera calificacion\` y, con \`GroupBy\`, imprime una línea por carrera, **ordenadas por carrera** (\`StringComparer.Ordinal\`):

\`\`\`
carrera: alumnos=k, promedio=x.xx, mejor=m
\`\`\`

El promedio va con dos decimales (\`F2\`, \`CultureInfo.InvariantCulture\`).

**Entrada**: línea 1 \`n\` (al menos 1); luego \`n\` registros.

**Salida** (ejemplo)

\`\`\`
DS: alumnos=3, promedio=81.00, mejor=90
ELEC: alumnos=1, promedio=88.00, mejor=88
MEC: alumnos=2, promedio=85.00, mejor=95
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Registro
{
    public string Matricula { get; set; }
    public string Carrera { get; set; }
    public int Calificacion { get; set; }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Registro> registros = new List<Registro>();
        for (int i = 0; i < n; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            registros.Add(new Registro
            {
                Matricula = campos[0],
                Carrera = campos[1],
                Calificacion = int.Parse(campos[2])
            });
        }

        // TODO: agrupa, ordena e imprime
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Registro
{
    public string Matricula { get; set; }
    public string Carrera { get; set; }
    public int Calificacion { get; set; }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Registro> registros = new List<Registro>();
        for (int i = 0; i < n; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            registros.Add(new Registro
            {
                Matricula = campos[0],
                Carrera = campos[1],
                Calificacion = int.Parse(campos[2])
            });
        }

        var porCarrera = registros
            .GroupBy(r => r.Carrera)
            .OrderBy(g => g.Key, StringComparer.Ordinal);

        foreach (var grupo in porCarrera)
        {
            string promedio = grupo.Average(r => r.Calificacion).ToString("F2", CultureInfo.InvariantCulture);
            Console.WriteLine(grupo.Key + ": alumnos=" + grupo.Count()
                + ", promedio=" + promedio
                + ", mejor=" + grupo.Max(r => r.Calificacion));
        }
    }
}`,
        hints: [
          "¿Cuál es la clave que comparten los registros que deben resumirse juntos?",
          "Ordena los grupos con `OrderBy(g => g.Key, StringComparer.Ordinal)` antes del `foreach`.",
          "Dentro del ciclo: `grupo.Count()`, `grupo.Average(r => r.Calificacion)` y `grupo.Max(r => r.Calificacion)`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            visible: true,
            stdin: "6\nA1 DS 90\nA2 MEC 75\nA3 DS 70\nA4 ELEC 88\nA5 MEC 95\nA6 DS 83\n",
            expectedStdout:
              "DS: alumnos=3, promedio=81.00, mejor=90\nELEC: alumnos=1, promedio=88.00, mejor=88\nMEC: alumnos=2, promedio=85.00, mejor=95\n",
            description: "Tres carreras",
          },
          {
            visible: false,
            stdin: "1\nZ9 QUIM 60\n",
            expectedStdout: "QUIM: alumnos=1, promedio=60.00, mejor=60\n",
            description: "Una sola carrera",
          },
          {
            visible: false,
            stdin: "4\nB1 MEC 70\nB2 DS 71\nB3 MEC 71\nB4 DS 70\n",
            expectedStdout: "DS: alumnos=2, promedio=70.50, mejor=71\nMEC: alumnos=2, promedio=70.50, mejor=71\n",
            description: "Promedios con medio punto y orden por clave",
          },
        ],
      },
    },
  ],
});
