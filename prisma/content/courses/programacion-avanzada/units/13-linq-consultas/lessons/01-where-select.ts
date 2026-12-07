import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "where-select",
  title: "Where y Select",
  description:
    "Filtra colecciones con `Where`, transfórmalas con `Select` y encadena ambos con lambdas.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# LINQ: consultas sobre colecciones

**LINQ** (Language Integrated Query) es un conjunto de métodos para cualquier \`IEnumerable<T>\` (listas, arreglos, diccionarios…). Se activan con \`using System.Linq;\` y reciben **lambdas**, igual que tus funciones de orden superior de la unidad pasada.

- \`Where(x => condición)\` → **filtra**: deja pasar los elementos que cumplen.
- \`Select(x => nuevoValor)\` → **transforma**: produce un valor por elemento.

\`\`\`csharp
var aprobadas = calificaciones.Where(c => c >= 70);
var etiquetas = aprobadas.Select(c => "[" + c + "]");
\`\`\`

Ninguno modifica la lista original: devuelven una **secuencia nueva**. Si necesitas una lista, termina con \`.ToList()\`.`,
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
        List<int> calificaciones = new List<int> { 95, 58, 72, 100, 64 };

        IEnumerable<int> aprobadas = calificaciones.Where(c => c >= 70);
        IEnumerable<string> etiquetas = aprobadas.Select(c => "[" + c + "]");

        Console.WriteLine(string.Join(" ", etiquetas));
        Console.WriteLine(calificaciones.Where(c => c < 70).Count());
    }
}`,
      explanation:
        "`Where` conserva el orden original y `Select` produce un texto por cada calificación aprobada. La lista `calificaciones` no cambia.",
      runnable: true,
      expectedOutput: `[95] [72] [100]
2`,
    },
    {
      type: "quiz",
      question: "Si `datos` es `List<int>`, ¿qué devuelve `datos.Select(x => x * 2)`?",
      options: [
        "La misma lista `datos`, ahora con cada valor duplicado.",
        "Una secuencia nueva `IEnumerable<int>` con los dobles; `datos` no cambia.",
        "Un solo `int`: la suma de los dobles.",
        "Un `bool` que indica si todos son pares.",
      ],
      correctIndex: 1,
      explanation:
        "LINQ no modifica la colección de origen: `Select` produce una secuencia nueva con un resultado por elemento.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la consulta para quedarte con los nombres de más de 3 letras y convertirlos a mayúsculas. Resultado: `BETO CAROLINA`.",
      template: `List<string> nombres = new List<string> { "ana", "beto", "carolina" };
var largos = nombres
    .{{0}}(n => n.Length > 3)
    .{{1}}(n => n.ToUpperInvariant());
Console.WriteLine(string.Join(" ", largos));`,
      blanks: [{ answer: "Where" }, { answer: "Select" }],
      explanation: "Primero filtras con `Where` y después transformas con `Select`.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada llamada con su resultado sobre `{ 3, 8, 5 }`.",
      pairs: [
        { left: "Where(x => x > 4)", right: "8, 5" },
        { left: "Select(x => x * 10)", right: "30, 80, 50" },
        { left: "Where(x => x > 4).Select(x => x * 10)", right: "80, 50" },
        { left: "Where(x => x > 9)", right: "secuencia vacía" },
      ],
      explanation: "`Where` decide quién pasa; `Select` decide qué sale por cada uno.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Catálogo disponible

Crea la clase \`Producto\` con propiedades \`Nombre\`, \`Precio\` y \`Existencia\` (enteros los dos últimos). Lee los productos y un precio mínimo.

Con **una sola cadena LINQ** (\`Where\` + \`Select\` + \`ToList\`) obtén los nombres **en mayúsculas** (\`ToUpperInvariant\`) de los productos con \`Precio >= mínimo\` **y** \`Existencia > 0\`, en el orden de captura.

**Entrada**

- Línea 1: \`n\`.
- Siguientes \`n\` líneas: \`nombre precio existencia\`.
- Última línea: precio mínimo.

**Salida**: un nombre por línea, o \`SIN RESULTADOS\` si no hay ninguno.

\`\`\`
MOUSE
MONITOR
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Producto
{
    // TODO: Nombre, Precio, Existencia y constructor
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Producto> productos = new List<Producto>();
        for (int i = 0; i < n; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            // TODO: agrega el producto
        }
        int minimo = int.Parse(Console.ReadLine());

        // TODO: consulta LINQ e impresión
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Producto
{
    public string Nombre { get; private set; }
    public int Precio { get; private set; }
    public int Existencia { get; private set; }

    public Producto(string nombre, int precio, int existencia)
    {
        Nombre = nombre;
        Precio = precio;
        Existencia = existencia;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Producto> productos = new List<Producto>();
        for (int i = 0; i < n; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            productos.Add(new Producto(campos[0], int.Parse(campos[1]), int.Parse(campos[2])));
        }
        int minimo = int.Parse(Console.ReadLine());

        List<string> resultado = productos
            .Where(p => p.Precio >= minimo && p.Existencia > 0)
            .Select(p => p.Nombre.ToUpperInvariant())
            .ToList();

        if (resultado.Count == 0) Console.WriteLine("SIN RESULTADOS");
        foreach (string nombre in resultado) Console.WriteLine(nombre);
    }
}`,
        hints: [
          "¿Qué condición combinada debe cumplir un producto para pasar el `Where`?",
          "Las dos condiciones van en la misma lambda con `&&`.",
          "`Select(p => p.Nombre.ToUpperInvariant())` y al final `.ToList()` para poder revisar `Count`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            visible: true,
            stdin: "4\nmouse 250 5\nteclado 400 0\nmonitor 3200 2\ncable 80 10\n200\n",
            expectedStdout: "MOUSE\nMONITOR\n",
            description: "Filtra por precio y existencia",
          },
          {
            visible: false,
            stdin: "2\nlapiz 10 3\ngoma 5 1\n100\n",
            expectedStdout: "SIN RESULTADOS\n",
            description: "Nadie alcanza el mínimo",
          },
          {
            visible: false,
            stdin: "3\nusb 150 1\nhub 150 0\nssd 900 4\n150\n",
            expectedStdout: "USB\nSSD\n",
            description: "Precio igual al mínimo",
          },
        ],
      },
    },
  ],
});
