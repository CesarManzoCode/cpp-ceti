import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "join",
  title: "Join: cruzar dos colecciones",
  description:
    "Une dos listas por una clave común con `Join` y detecta los registros que no tienen pareja.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Relacionar listas por una clave

Muchas veces los datos vienen separados: los pedidos traen una **clave** de producto, y el nombre y precio están en el catálogo. \`Join\` los empareja:

\`\`\`csharp
var detalle = pedidos.Join(
    catalogo,                    // la otra colección (interna)
    p => p.Clave,                // clave en pedidos (externa)
    c => c.Clave,                // clave en catálogo
    (p, c) => c.Nombre + " x" + p.Cantidad);   // qué producir por cada pareja
\`\`\`

Dos detalles que cuentan:

- Es un **join interno**: un pedido cuya clave no existe en el catálogo **desaparece** del resultado.
- El resultado conserva el **orden de la colección externa** (aquí, \`pedidos\`).`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;
using System.Linq;

class Alumno
{
    public string Nombre;
    public int CarreraId;
    public Alumno(string nombre, int carreraId) { Nombre = nombre; CarreraId = carreraId; }
}

class Carrera
{
    public int Id;
    public string Nombre;
    public Carrera(int id, string nombre) { Id = id; Nombre = nombre; }
}

class Program
{
    static void Main()
    {
        List<Alumno> alumnos = new List<Alumno>
        {
            new Alumno("Ana", 2), new Alumno("Beto", 1), new Alumno("Caro", 9)
        };
        List<Carrera> carreras = new List<Carrera>
        {
            new Carrera(1, "Mecatrónica"), new Carrera(2, "Software")
        };

        var reporte = alumnos.Join(
            carreras,
            a => a.CarreraId,
            c => c.Id,
            (a, c) => a.Nombre + " - " + c.Nombre);

        foreach (string linea in reporte) Console.WriteLine(linea);
    }
}`,
      explanation:
        "Ana y Beto encuentran su carrera. Caro tiene `CarreraId = 9`, que no existe en `carreras`, así que el join interno la deja fuera.",
      runnable: true,
      expectedOutput: `Ana - Software
Beto - Mecatrónica`,
    },
    {
      type: "quiz",
      question: "En el ejemplo, ¿qué pasa con Caro?",
      options: [
        "Aparece como `Caro - ` con carrera vacía.",
        "No aparece: `Join` sólo produce resultados para claves que existen en ambas colecciones.",
        "El programa lanza una excepción.",
        "Aparece con la primera carrera de la lista.",
      ],
      correctIndex: 1,
      explanation:
        "`Join` es interno. Para detectar a los que no tienen pareja, compara aparte con `Any` o usa `GroupJoin`.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada argumento de `alumnos.Join(carreras, a => a.CarreraId, c => c.Id, (a, c) => ...)`.",
      pairs: [
        { left: "alumnos", right: "Colección externa: marca el orden del resultado" },
        { left: "carreras", right: "Colección interna con la que se empareja" },
        { left: "a => a.CarreraId", right: "Clave de la colección externa" },
        { left: "(a, c) => ...", right: "Qué se produce por cada pareja" },
      ],
      explanation: "Las dos claves deben ser del mismo tipo para poder compararse.",
    },
    {
      type: "fill_blank",
      prompt:
        "Cada pedido tiene `ClaveProducto` y `Cantidad`; cada producto tiene `Clave` y `Nombre`. Completa el join.",
      template: `var detalle = pedidos.{{0}}(
    productos,
    p => p.{{1}},
    prod => prod.Clave,
    (p, prod) => prod.Nombre + " x" + p.Cantidad);`,
      blanks: [{ answer: "Join" }, { answer: "ClaveProducto" }],
      explanation: "La clave externa sale del pedido; la interna, del producto.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Ticket de la cafetería

Lee el catálogo (\`clave nombre precio\`) y los pedidos (\`clave cantidad\`). Con \`Join\` (pedidos como colección externa) imprime, en el orden de los pedidos:

\`\`\`
nombre xcantidad = subtotal
\`\`\`

Después imprime \`Total: T\` (suma de subtotales) y \`Claves no encontradas: k\` (pedidos cuya clave no está en el catálogo).

**Entrada**

- Línea 1: \`m\`; luego \`m\` productos.
- Siguiente línea: \`p\`; luego \`p\` pedidos.

**Salida** (ejemplo)

\`\`\`
Agua x2 = 30
Torta x1 = 45
Agua x1 = 15
Total: 90
Claves no encontradas: 1
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Producto
{
    public string Clave { get; set; }
    public string Nombre { get; set; }
    public int Precio { get; set; }
}

class Pedido
{
    public string Clave { get; set; }
    public int Cantidad { get; set; }
}

class Program
{
    static void Main()
    {
        int m = int.Parse(Console.ReadLine());
        List<Producto> catalogo = new List<Producto>();
        for (int i = 0; i < m; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            catalogo.Add(new Producto { Clave = campos[0], Nombre = campos[1], Precio = int.Parse(campos[2]) });
        }
        int p = int.Parse(Console.ReadLine());
        List<Pedido> pedidos = new List<Pedido>();
        for (int i = 0; i < p; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            pedidos.Add(new Pedido { Clave = campos[0], Cantidad = int.Parse(campos[1]) });
        }

        // TODO: Join, total y claves no encontradas
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Producto
{
    public string Clave { get; set; }
    public string Nombre { get; set; }
    public int Precio { get; set; }
}

class Pedido
{
    public string Clave { get; set; }
    public int Cantidad { get; set; }
}

class Program
{
    static void Main()
    {
        int m = int.Parse(Console.ReadLine());
        List<Producto> catalogo = new List<Producto>();
        for (int i = 0; i < m; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            catalogo.Add(new Producto { Clave = campos[0], Nombre = campos[1], Precio = int.Parse(campos[2]) });
        }
        int p = int.Parse(Console.ReadLine());
        List<Pedido> pedidos = new List<Pedido>();
        for (int i = 0; i < p; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            pedidos.Add(new Pedido { Clave = campos[0], Cantidad = int.Parse(campos[1]) });
        }

        var lineas = pedidos.Join(
            catalogo,
            ped => ped.Clave,
            prod => prod.Clave,
            (ped, prod) => new { prod.Nombre, ped.Cantidad, Subtotal = ped.Cantidad * prod.Precio })
            .ToList();

        foreach (var linea in lineas)
        {
            Console.WriteLine(linea.Nombre + " x" + linea.Cantidad + " = " + linea.Subtotal);
        }
        Console.WriteLine("Total: " + lineas.Sum(l => l.Subtotal));

        int sinPareja = pedidos.Count(ped => !catalogo.Any(prod => prod.Clave == ped.Clave));
        Console.WriteLine("Claves no encontradas: " + sinPareja);
    }
}`,
        hints: [
          "¿Qué colección debe ir primero para que el resultado respete el orden de los pedidos?",
          "En el selector final puedes crear un objeto anónimo: `new { prod.Nombre, ped.Cantidad, Subtotal = ped.Cantidad * prod.Precio }`.",
          "Para las claves sin pareja: `pedidos.Count(ped => !catalogo.Any(prod => prod.Clave == ped.Clave))`.",
        ],
        difficulty: "medium",
        xpReward: 32,
        testCases: [
          {
            visible: true,
            stdin: "3\nP1 Torta 45\nP2 Agua 15\nP3 Fruta 25\n4\nP2 2\nP9 1\nP1 1\nP2 1\n",
            expectedStdout: "Agua x2 = 30\nTorta x1 = 45\nAgua x1 = 15\nTotal: 90\nClaves no encontradas: 1\n",
            description: "Una clave inexistente",
          },
          {
            visible: false,
            stdin: "1\nA Cafe 20\n2\nB 1\nC 2\n",
            expectedStdout: "Total: 0\nClaves no encontradas: 2\n",
            description: "Ningún pedido coincide",
          },
          {
            visible: false,
            stdin: "2\nK1 Libreta 30\nK2 Pluma 12\n2\nK2 5\nK1 0\n",
            expectedStdout: "Pluma x5 = 60\nLibreta x0 = 0\nTotal: 60\nClaves no encontradas: 0\n",
            description: "Cantidad cero",
          },
        ],
      },
    },
  ],
});
