import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "sintaxis-consulta-diferida",
  title: "Sintaxis de consulta y ejecución diferida",
  description:
    "Escribe consultas con `from … where … orderby … select` y entiende cuándo se ejecuta realmente una consulta LINQ.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Otra forma de escribir lo mismo

La **sintaxis de consulta** se parece a SQL y el compilador la traduce a métodos:

\`\`\`csharp
var grandes = from p in pedidos
              where p >= 100
              orderby p descending
              select p;
// equivale a: pedidos.Where(p => p >= 100).OrderByDescending(p => p).Select(p => p)
\`\`\`

**Ejecución diferida.** Definir una consulta **no** la ejecuta: sólo guarda la receta. Se ejecuta cada vez que la recorres (\`foreach\`, \`string.Join\`, \`Count()\`…). Por eso ve los cambios hechos a la lista **después** de definirla.

\`ToList()\` y \`ToArray()\` la ejecutan **en ese momento** y guardan una "foto" que ya no cambia.`,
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
        List<int> pedidos = new List<int> { 120, 45, 300 };

        var grandes = from p in pedidos
                      where p >= 100
                      orderby p descending
                      select p;

        pedidos.Add(500);
        Console.WriteLine(string.Join(" ", grandes));

        List<int> foto = grandes.ToList();
        pedidos.Add(999);
        Console.WriteLine(string.Join(" ", grandes));
        Console.WriteLine(string.Join(" ", foto));
    }
}`,
      explanation:
        "La consulta se ejecuta al recorrerla: la primera vez ya incluye el 500; la segunda incluye también el 999. `foto` se tomó antes del 999 y no cambia.",
      runnable: true,
      expectedOutput: `500 300 120
999 500 300 120
500 300 120`,
    },
    {
      type: "quiz",
      question:
        "En el ejemplo, ¿por qué la primera línea incluye el 500 si se agregó después de definir `grandes`?",
      options: [
        "Porque `orderby` vuelve a leer la lista cada segundo.",
        "Porque la consulta no se ejecuta al definirla, sino al recorrerla con `string.Join`.",
        "Porque `Add` modifica también las consultas ya ejecutadas.",
        "Porque la sintaxis de consulta copia la lista al definirla.",
      ],
      correctIndex: 1,
      explanation:
        "Es la ejecución diferida: `grandes` es una receta que se evalúa cada vez que se enumera.",
    },
    {
      type: "fill_blank",
      prompt:
        "Escribe en sintaxis de consulta: alumnos con promedio de 80 o más, ordenados por nombre, quedándote sólo con el nombre.",
      template: `var nombres = {{0}} a in alumnos
              {{1}} a.Promedio >= 80
              orderby a.Nombre
              {{2}} a.Nombre;`,
      blanks: [{ answer: "from" }, { answer: "where" }, { answer: "select" }],
      explanation:
        "Toda consulta empieza con `from` y termina con `select` (o `group`).",
    },
    {
      type: "quiz",
      question:
        "`var q = lista.Where(x => x > 0); lista.Clear(); Console.WriteLine(q.Count());` — si `lista` tenía `{ 3, 5 }`, ¿qué imprime?",
      options: ["2", "0", "Lanza una excepción", "3"],
      correctIndex: 1,
      feedbackPerOption: [
        "Eso pasaría con `ToList()` antes de `Clear()`.",
        "",
        "Recorrer una lista vacía es válido.",
        "`Count()` cuenta elementos, no suma.",
      ],
      explanation:
        "`Count()` ejecuta la consulta en ese momento, cuando la lista ya está vacía.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Reporte de ventas con sintaxis de consulta

Lee ventas \`vendedor monto\` y un monto mínimo. Con **sintaxis de consulta** (\`from … where … orderby … select\`) obtén las ventas con \`monto >= mínimo\`, ordenadas por monto **de mayor a menor**. Si dos montos empatan, se conserva el **orden de captura** (el orden de LINQ es estable: no agregues otro criterio).

Imprime \`vendedor: monto\` por cada una y al final \`Registros: k\`.

**Entrada**: línea 1 \`n\`; luego \`n\` líneas \`vendedor monto\`; última línea: mínimo.

**Salida** (ejemplo)

\`\`\`
Caro: 1500
Ana: 1200
Dani: 1200
Registros: 3
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Venta
{
    public string Vendedor { get; set; }
    public int Monto { get; set; }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Venta> ventas = new List<Venta>();
        for (int i = 0; i < n; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            ventas.Add(new Venta { Vendedor = campos[0], Monto = int.Parse(campos[1]) });
        }
        int minimo = int.Parse(Console.ReadLine());

        // TODO: consulta con from / where / orderby / select
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Venta
{
    public string Vendedor { get; set; }
    public int Monto { get; set; }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Venta> ventas = new List<Venta>();
        for (int i = 0; i < n; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            ventas.Add(new Venta { Vendedor = campos[0], Monto = int.Parse(campos[1]) });
        }
        int minimo = int.Parse(Console.ReadLine());

        var reporte = from v in ventas
                      where v.Monto >= minimo
                      orderby v.Monto descending
                      select v.Vendedor + ": " + v.Monto;

        List<string> lineas = reporte.ToList();
        foreach (string linea in lineas) Console.WriteLine(linea);
        Console.WriteLine("Registros: " + lineas.Count);
    }
}`,
        hints: [
          "¿Qué palabra de la sintaxis de consulta ordena y cómo se pide el orden descendente?",
          "`orderby v.Monto descending` va entre el `where` y el `select`.",
          "Haz `ToList()` una vez y usa esa lista para imprimir y contar; así la consulta se ejecuta una sola vez.",
        ],
        difficulty: "easy",
        xpReward: 26,
        testCases: [
          {
            visible: true,
            stdin: "5\nAna 1200\nBeto 800\nCaro 1500\nDani 1200\nEli 300\n1000\n",
            expectedStdout: "Caro: 1500\nAna: 1200\nDani: 1200\nRegistros: 3\n",
            description: "Empate conserva el orden de captura",
          },
          {
            visible: false,
            stdin: "2\nFer 10\nGil 20\n100\n",
            expectedStdout: "Registros: 0\n",
            description: "Sin registros",
          },
          {
            visible: false,
            stdin: "3\nZoe 500\nAbel 500\nMia 700\n500\n",
            expectedStdout: "Mia: 700\nZoe: 500\nAbel: 500\nRegistros: 3\n",
            description: "No se ordena por nombre en el empate",
          },
        ],
      },
    },
  ],
});
