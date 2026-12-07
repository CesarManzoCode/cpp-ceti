import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "reflexion",
  title: "Reflexión: el programa se mira a sí mismo",
  description:
    "Inspecciona tipos en tiempo de ejecución con `GetType`, lee propiedades con `GetProperties` y `GetValue`, e invoca métodos por nombre.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Metadatos en tiempo de ejecución

Cada objeto sabe de qué tipo es: \`obj.GetType()\` (o \`typeof(Alumno)\`) devuelve un \`Type\` con su descripción completa. Con \`using System.Reflection;\`:

| Llamada | Devuelve |
| --- | --- |
| \`tipo.Name\` | nombre de la clase |
| \`tipo.GetProperties()\` | \`PropertyInfo[]\` públicas |
| \`prop.GetValue(obj)\` | el valor de esa propiedad en ese objeto |
| \`tipo.GetMethod("Saludar")\` | \`MethodInfo\` |
| \`metodo.Invoke(obj, args)\` | llama al método |

Así funcionan los serializadores JSON, los ORM y los marcos de pruebas: trabajan con **cualquier** clase sin conocerla de antemano.

Dos precauciones:

- El **orden** de \`GetProperties()\` no está garantizado: ordénalas (\`OrderBy(p => p.Name, StringComparer.Ordinal)\`) si las vas a imprimir.
- Es más lenta y se salta las verificaciones del compilador: úsala para infraestructura, no para la lógica de todos los días.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Linq;
using System.Reflection;

class Alumno
{
    public string Nombre { get; set; }
    public int Semestre { get; set; }

    public string Saludar() { return "Hola, soy " + Nombre; }
}

class Program
{
    static void Main()
    {
        object obj = new Alumno { Nombre = "Ana", Semestre = 5 };
        Type tipo = obj.GetType();
        Console.WriteLine(tipo.Name);

        foreach (PropertyInfo prop in tipo.GetProperties().OrderBy(p => p.Name, StringComparer.Ordinal))
        {
            Console.WriteLine(prop.Name + " = " + prop.GetValue(obj));
        }

        MethodInfo saludar = tipo.GetMethod("Saludar");
        Console.WriteLine(saludar.Invoke(obj, null));
    }
}`,
      explanation:
        "La variable es `object`, pero la reflexión descubre que es un `Alumno`, lee sus propiedades y ejecuta `Saludar` por su nombre.",
      runnable: true,
      expectedOutput: `Alumno
Nombre = Ana
Semestre = 5
Hola, soy Ana`,
    },
    {
      type: "quiz",
      question: "¿Por qué el ejemplo ordena el resultado de `GetProperties()`?",
      options: [
        "Porque si no, lanza una excepción.",
        "Porque el orden en que llegan no está garantizado y la salida debe ser estable.",
        "Porque `GetValue` sólo funciona con propiedades ordenadas.",
        "Porque así se vuelven públicas.",
      ],
      correctIndex: 1,
      explanation:
        "En la práctica suele coincidir con el orden de declaración, pero la documentación no lo promete.",
    },
    {
      type: "fill_blank",
      prompt: "Imprime el valor de cada propiedad pública de `obj`.",
      template: `foreach (PropertyInfo prop in obj.{{0}}().GetProperties())
{
    Console.WriteLine(prop.Name + ": " + prop.{{1}}(obj));
}`,
      blanks: [{ answer: "GetType" }, { answer: "GetValue" }],
      explanation: "`GetType` da el `Type`; `GetValue` lee la propiedad en ese objeto.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Impresora genérica de registros

Escribe \`Impresora.Imprimir(object obj)\` que funcione con **cualquier** clase usando reflexión:

1. imprime \`[NombreDelTipo]\`;
2. imprime \`Propiedad = valor\` por cada propiedad pública, **ordenadas por nombre** con \`StringComparer.Ordinal\`.

\`Imprimir\` no puede mencionar \`Producto\` ni \`Proveedor\`: recibe un \`object\` y descubre todo.

Las clases \`Producto\` (\`Clave\`, \`Nombre\`, \`Precio\`, \`Existencia\`) y \`Proveedor\` (\`Rfc\`, \`Nombre\`) ya están en el código.

**Entrada**: línea 1 \`n\`; luego \`n\` líneas \`PRODUCTO clave nombre precio existencia\` o \`PROVEEDOR rfc nombre\`.

**Salida** (ejemplo)

\`\`\`
[Producto]
Clave = P01
Existencia = 120
Nombre = Cuaderno
Precio = 35
[Proveedor]
Nombre = Papeleria
Rfc = ABC123
\`\`\``,
        starterCode: `using System;
using System.Linq;
using System.Reflection;

class Producto
{
    public string Clave { get; set; }
    public string Nombre { get; set; }
    public int Precio { get; set; }
    public int Existencia { get; set; }
}

class Proveedor
{
    public string Rfc { get; set; }
    public string Nombre { get; set; }
}

class Impresora
{
    public static void Imprimir(object obj)
    {
        // TODO: usa reflexión
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            object registro;
            if (partes[0] == "PRODUCTO")
            {
                registro = new Producto
                {
                    Clave = partes[1],
                    Nombre = partes[2],
                    Precio = int.Parse(partes[3]),
                    Existencia = int.Parse(partes[4])
                };
            }
            else
            {
                registro = new Proveedor { Rfc = partes[1], Nombre = partes[2] };
            }
            Impresora.Imprimir(registro);
        }
    }
}`,
        solutionCode: `using System;
using System.Linq;
using System.Reflection;

class Producto
{
    public string Clave { get; set; }
    public string Nombre { get; set; }
    public int Precio { get; set; }
    public int Existencia { get; set; }
}

class Proveedor
{
    public string Rfc { get; set; }
    public string Nombre { get; set; }
}

class Impresora
{
    public static void Imprimir(object obj)
    {
        Type tipo = obj.GetType();
        Console.WriteLine("[" + tipo.Name + "]");
        PropertyInfo[] propiedades = tipo.GetProperties()
            .OrderBy(p => p.Name, StringComparer.Ordinal)
            .ToArray();
        foreach (PropertyInfo prop in propiedades)
        {
            Console.WriteLine(prop.Name + " = " + prop.GetValue(obj));
        }
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            object registro;
            if (partes[0] == "PRODUCTO")
            {
                registro = new Producto
                {
                    Clave = partes[1],
                    Nombre = partes[2],
                    Precio = int.Parse(partes[3]),
                    Existencia = int.Parse(partes[4])
                };
            }
            else
            {
                registro = new Proveedor { Rfc = partes[1], Nombre = partes[2] };
            }
            Impresora.Imprimir(registro);
        }
    }
}`,
        hints: [
          "¿Cómo obtienes el nombre de la clase de un objeto que llega como `object`?",
          "`GetProperties()` + `OrderBy(p => p.Name, StringComparer.Ordinal)`.",
          "`prop.GetValue(obj)` devuelve `object`; al concatenarlo se convierte a texto.",
        ],
        difficulty: "medium",
        xpReward: 28,
        structure: {
          classes: [
            {
              name: "Impresora",
              methods: [{ name: "Imprimir", paramCount: 1, static: true }],
              requiresConstructs: ["GetType", "GetProperties", "GetValue"],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "2\nPRODUCTO P01 Cuaderno 35 120\nPROVEEDOR ABC123 Papeleria\n",
            expectedStdout:
              "[Producto]\nClave = P01\nExistencia = 120\nNombre = Cuaderno\nPrecio = 35\n[Proveedor]\nNombre = Papeleria\nRfc = ABC123\n",
            description: "Dos tipos distintos",
          },
          {
            visible: false,
            stdin: "1\nPROVEEDOR XYZ9 Distribuidora\n",
            expectedStdout: "[Proveedor]\nNombre = Distribuidora\nRfc = XYZ9\n",
            description: "Sólo proveedor",
          },
          {
            visible: false,
            stdin: "2\nPRODUCTO A Lapiz 5 0\nPRODUCTO B Goma 3 7\n",
            expectedStdout:
              "[Producto]\nClave = A\nExistencia = 0\nNombre = Lapiz\nPrecio = 5\n[Producto]\nClave = B\nExistencia = 7\nNombre = Goma\nPrecio = 3\n",
            description: "Varios productos",
          },
        ],
      },
    },
  ],
});
