import { defineLesson } from "../../../../../authoring";

export const leccion05 = defineLesson({
  slug: "atributos-descubrir-pruebas",
  title: "Atributos personalizados: un corredor de pruebas",
  description:
    "Marca métodos con un atributo propio, descúbrelos con reflexión y ejecútalos con `Invoke`, como lo hacen NUnit y xUnit.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Etiquetas que el programa puede leer

Un **atributo** es metadato pegado a una clase, método o propiedad: \`[Obsolete]\`, \`[Serializable]\`, \`[Test]\` en NUnit. No cambia lo que hace el código; otro código lo **lee** con reflexión.

Crear uno propio:

\`\`\`csharp
[AttributeUsage(AttributeTargets.Method)]
class PruebaAttribute : Attribute
{
    public string Categoria { get; private set; }
    public PruebaAttribute(string categoria) { Categoria = categoria; }
}
\`\`\`

Se usa sin el sufijo: \`[Prueba("rapida")]\`.

Para leerlo:

\`\`\`csharp
PruebaAttribute a = (PruebaAttribute)Attribute.GetCustomAttribute(metodo, typeof(PruebaAttribute));
\`\`\`

devuelve \`null\` si el método no lo tiene.

Un **corredor de pruebas** junta todo: \`GetMethods()\` → filtra los que tienen \`[Prueba]\` → \`Invoke\` dentro de un \`try\`. Si el método lanza, \`Invoke\` envuelve el error en \`TargetInvocationException\`; el motivo real está en \`InnerException\`.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Linq;
using System.Reflection;

[AttributeUsage(AttributeTargets.Method)]
class PruebaAttribute : Attribute
{
    public string Categoria { get; private set; }
    public PruebaAttribute(string categoria) { Categoria = categoria; }
}

class Pruebas
{
    [Prueba("rapida")]
    public void SumaBasica() { }

    public void Ayudante() { }

    [Prueba("lenta")]
    public void ArchivoGrande() { }
}

class Program
{
    static void Main()
    {
        MethodInfo[] metodos = typeof(Pruebas).GetMethods()
            .OrderBy(m => m.Name, StringComparer.Ordinal)
            .ToArray();

        foreach (MethodInfo metodo in metodos)
        {
            PruebaAttribute marca = (PruebaAttribute)Attribute.GetCustomAttribute(metodo, typeof(PruebaAttribute));
            if (marca != null)
            {
                Console.WriteLine(metodo.Name + " [" + marca.Categoria + "]");
            }
        }
    }
}`,
      explanation:
        "`GetMethods()` también trae `Ayudante`, `ToString`, `Equals`… pero sólo dos tienen la marca `[Prueba]`.",
      runnable: true,
      expectedOutput: `ArchivoGrande [lenta]
SumaBasica [rapida]`,
    },
    {
      type: "quiz",
      question:
        "Un método marcado con `[Prueba]` lanza `new Exception(\"saldo negativo\")`. ¿Qué atrapa el corredor al llamarlo con `Invoke`?",
      options: [
        "Una `Exception` con mensaje `saldo negativo`.",
        "Una `TargetInvocationException` cuya `InnerException` tiene el mensaje `saldo negativo`.",
        "Nada: `Invoke` ignora las excepciones.",
        "Una `NullReferenceException`.",
      ],
      correctIndex: 1,
      explanation:
        "La reflexión envuelve la excepción original; hay que mirar `InnerException` para reportar el motivo.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la declaración del atributo y su uso.",
      template: `class AutorAttribute : {{0}}
{
    public string Nombre { get; private set; }
    public AutorAttribute(string nombre) { Nombre = nombre; }
}

[{{1}}("Ana")]
class Reporte { }`,
      blanks: [{ answer: "Attribute" }, { answer: "Autor" }],
      explanation: "Los atributos heredan de `Attribute` y al usarlos se omite el sufijo.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Corredor de pruebas por categoría

En el código ya están \`Inventario\` (con un error escondido) y \`PruebasInventario\`, cuyas pruebas están marcadas con \`[Prueba("rapida")]\` o \`[Prueba("lenta")]\`. Una prueba falla lanzando una excepción con el motivo.

1. Completa \`PruebaAttribute\` (guarda la categoría).
2. Escribe \`Corredor.Ejecutar(string categoria)\`:
   - obtiene los métodos públicos de \`PruebasInventario\` con \`GetMethods()\`, **ordenados por nombre** (\`StringComparer.Ordinal\`);
   - se queda con los que tienen \`[Prueba]\` y cuya categoría coincide (\`todas\` = cualquiera);
   - ejecuta cada uno con \`Invoke\` sobre una instancia nueva;
   - imprime \`PASA Metodo\` o \`FALLA Metodo: motivo\` (el mensaje de \`InnerException\`);
   - al final \`Resumen: p de t\`.

**Entrada**: una línea con la categoría (\`rapida\`, \`lenta\`, \`todas\` u otra).

**Salida** (ejemplo con \`todas\`)

\`\`\`
PASA InventarioInicialNegativo
FALLA SacarDeMasNoCambia: la existencia cambió a -1
PASA SacarRestaExistencia
PASA SacarTodoDejaCero
Resumen: 3 de 4
\`\`\``,
        starterCode: `using System;
using System.Linq;
using System.Reflection;

[AttributeUsage(AttributeTargets.Method)]
class PruebaAttribute : Attribute
{
    public string Categoria { get; private set; }

    public PruebaAttribute(string categoria)
    {
        // TODO: guarda la categoría
    }
}

class Inventario
{
    public int Existencia { get; private set; }

    public Inventario(int inicial)
    {
        if (inicial < 0) throw new ArgumentException("inicial negativa");
        Existencia = inicial;
    }

    public void Sacar(int cantidad)
    {
        Existencia -= cantidad;
        if (Existencia < 0) throw new InvalidOperationException("sin existencia");
    }
}

class PruebasInventario
{
    private static void Verificar(bool condicion, string motivo)
    {
        if (!condicion) throw new Exception(motivo);
    }

    [Prueba("rapida")]
    public void SacarRestaExistencia()
    {
        Inventario inv = new Inventario(10);
        inv.Sacar(3);
        Verificar(inv.Existencia == 7, "esperaba 7 y hay " + inv.Existencia);
    }

    [Prueba("rapida")]
    public void SacarTodoDejaCero()
    {
        Inventario inv = new Inventario(5);
        inv.Sacar(5);
        Verificar(inv.Existencia == 0, "esperaba 0 y hay " + inv.Existencia);
    }

    [Prueba("lenta")]
    public void SacarDeMasNoCambia()
    {
        Inventario inv = new Inventario(2);
        try { inv.Sacar(3); } catch (InvalidOperationException) { }
        Verificar(inv.Existencia == 2, "la existencia cambió a " + inv.Existencia);
    }

    [Prueba("lenta")]
    public void InventarioInicialNegativo()
    {
        bool lanzo = false;
        try { new Inventario(-1); } catch (ArgumentException) { lanzo = true; }
        Verificar(lanzo, "no lanzó ArgumentException");
    }

    public string Descripcion() { return "Pruebas del inventario"; }
}

class Corredor
{
    public static void Ejecutar(string categoria)
    {
        // TODO
    }
}

class Program
{
    static void Main()
    {
        Corredor.Ejecutar(Console.ReadLine().Trim());
    }
}`,
        solutionCode: `using System;
using System.Linq;
using System.Reflection;

[AttributeUsage(AttributeTargets.Method)]
class PruebaAttribute : Attribute
{
    public string Categoria { get; private set; }

    public PruebaAttribute(string categoria)
    {
        Categoria = categoria;
    }
}

class Inventario
{
    public int Existencia { get; private set; }

    public Inventario(int inicial)
    {
        if (inicial < 0) throw new ArgumentException("inicial negativa");
        Existencia = inicial;
    }

    public void Sacar(int cantidad)
    {
        Existencia -= cantidad;
        if (Existencia < 0) throw new InvalidOperationException("sin existencia");
    }
}

class PruebasInventario
{
    private static void Verificar(bool condicion, string motivo)
    {
        if (!condicion) throw new Exception(motivo);
    }

    [Prueba("rapida")]
    public void SacarRestaExistencia()
    {
        Inventario inv = new Inventario(10);
        inv.Sacar(3);
        Verificar(inv.Existencia == 7, "esperaba 7 y hay " + inv.Existencia);
    }

    [Prueba("rapida")]
    public void SacarTodoDejaCero()
    {
        Inventario inv = new Inventario(5);
        inv.Sacar(5);
        Verificar(inv.Existencia == 0, "esperaba 0 y hay " + inv.Existencia);
    }

    [Prueba("lenta")]
    public void SacarDeMasNoCambia()
    {
        Inventario inv = new Inventario(2);
        try { inv.Sacar(3); } catch (InvalidOperationException) { }
        Verificar(inv.Existencia == 2, "la existencia cambió a " + inv.Existencia);
    }

    [Prueba("lenta")]
    public void InventarioInicialNegativo()
    {
        bool lanzo = false;
        try { new Inventario(-1); } catch (ArgumentException) { lanzo = true; }
        Verificar(lanzo, "no lanzó ArgumentException");
    }

    public string Descripcion() { return "Pruebas del inventario"; }
}

class Corredor
{
    public static void Ejecutar(string categoria)
    {
        MethodInfo[] metodos = typeof(PruebasInventario).GetMethods()
            .OrderBy(m => m.Name, StringComparer.Ordinal)
            .ToArray();

        int pasadas = 0;
        int total = 0;
        foreach (MethodInfo metodo in metodos)
        {
            PruebaAttribute marca = (PruebaAttribute)Attribute.GetCustomAttribute(metodo, typeof(PruebaAttribute));
            if (marca == null) continue;
            if (categoria != "todas" && marca.Categoria != categoria) continue;

            total++;
            try
            {
                metodo.Invoke(new PruebasInventario(), null);
                pasadas++;
                Console.WriteLine("PASA " + metodo.Name);
            }
            catch (TargetInvocationException ex)
            {
                Console.WriteLine("FALLA " + metodo.Name + ": " + ex.InnerException.Message);
            }
        }
        Console.WriteLine("Resumen: " + pasadas + " de " + total);
    }
}

class Program
{
    static void Main()
    {
        Corredor.Ejecutar(Console.ReadLine().Trim());
    }
}`,
        hints: [
          "¿Qué devuelve `Attribute.GetCustomAttribute` para un método sin la marca, como `Descripcion` o `ToString`?",
          "`metodo.Invoke(new PruebasInventario(), null)`: los métodos de prueba no reciben parámetros.",
          "Atrapa `TargetInvocationException` y reporta `ex.InnerException.Message`. La prueba que falla está descubriendo un error real de `Sacar`: no lo corrijas.",
        ],
        difficulty: "hard",
        xpReward: 35,
        structure: {
          classes: [
            { name: "PruebaAttribute", extends: "Attribute" },
            {
              name: "Corredor",
              methods: [{ name: "Ejecutar", paramCount: 1, static: true }],
              requiresConstructs: ["GetMethods", "Invoke", "InnerException"],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "todas\n",
            expectedStdout:
              "PASA InventarioInicialNegativo\nFALLA SacarDeMasNoCambia: la existencia cambió a -1\nPASA SacarRestaExistencia\nPASA SacarTodoDejaCero\nResumen: 3 de 4\n",
            description: "Todas las pruebas",
          },
          {
            visible: false,
            stdin: "rapida\n",
            expectedStdout: "PASA SacarRestaExistencia\nPASA SacarTodoDejaCero\nResumen: 2 de 2\n",
            description: "Sólo rápidas",
          },
          {
            visible: false,
            stdin: "lenta\n",
            expectedStdout:
              "PASA InventarioInicialNegativo\nFALLA SacarDeMasNoCambia: la existencia cambió a -1\nResumen: 1 de 2\n",
            description: "Sólo lentas",
          },
          {
            visible: false,
            stdin: "nocturna\n",
            expectedStdout: "Resumen: 0 de 0\n",
            description: "Categoría sin pruebas",
          },
        ],
      },
    },
  ],
});
