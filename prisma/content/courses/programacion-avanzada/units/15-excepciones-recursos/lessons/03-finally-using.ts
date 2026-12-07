import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "finally-using",
  title: "finally, IDisposable y using",
  description:
    "Garantiza que un recurso se libere aunque ocurra un error, con `finally` o con el bloque `using` sobre objetos `IDisposable`.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Liberar siempre, pase lo que pase

Un archivo abierto, una conexión o un puerto deben **cerrarse** aunque el código falle a la mitad.

- \`finally\` se ejecuta **siempre** al salir del \`try\`: si terminó bien, si hubo \`return\` o si se lanzó una excepción.
- Un recurso implementa \`IDisposable\`, cuyo único método es \`Dispose()\`: ahí se libera.
- El bloque \`using\` es azúcar para \`try/finally\`:

\`\`\`csharp
using (Conexion bd = new Conexion("BD"))
{
    bd.Consultar(7);
}   // aquí se llama bd.Dispose(), aunque Consultar lance
\`\`\`

Con varios \`using\` anidados, los recursos se cierran en **orden inverso** al que se abrieron: el último en abrirse es el primero en cerrarse.`,
    },
    {
      type: "code_example",
      code: `using System;

class Conexion : IDisposable
{
    private string nombre;

    public Conexion(string nombre)
    {
        this.nombre = nombre;
        Console.WriteLine("Abrir " + nombre);
    }

    public void Consultar(int id)
    {
        if (id < 0) throw new ArgumentException("id negativo");
        Console.WriteLine(nombre + ": registro " + id);
    }

    public void Dispose()
    {
        Console.WriteLine("Cerrar " + nombre);
    }
}

class Program
{
    static void Main()
    {
        using (Conexion bd = new Conexion("BD"))
        using (Conexion log = new Conexion("LOG"))
        {
            bd.Consultar(7);
            log.Consultar(1);
        }

        try
        {
            using (Conexion respaldo = new Conexion("RESPALDO"))
            {
                respaldo.Consultar(-1);
            }
        }
        catch (ArgumentException ex)
        {
            Console.WriteLine("Error: " + ex.Message);
        }
        finally
        {
            Console.WriteLine("Fin");
        }
    }
}`,
      explanation:
        "LOG se abrió después de BD, así que se cierra antes. En el segundo bloque, `Dispose` corre ANTES del `catch`: el recurso ya está cerrado cuando se reporta el error. `finally` se ejecuta al final de todo.",
      runnable: true,
      expectedOutput: `Abrir BD
Abrir LOG
BD: registro 7
LOG: registro 1
Cerrar LOG
Cerrar BD
Abrir RESPALDO
Cerrar RESPALDO
Error: id negativo
Fin`,
    },
    {
      type: "quiz",
      question:
        "En `using (A a = new A()) using (B b = new B()) { ... }`, ¿en qué orden se llama `Dispose`?",
      options: [
        "Primero `a`, luego `b`.",
        "Primero `b`, luego `a`.",
        "Sólo se llama el de `b`.",
        "Depende de cuál tarde más.",
      ],
      correctIndex: 1,
      explanation:
        "Los `using` anidados se cierran en orden inverso: el más interno (`b`) primero.",
    },
    {
      type: "fill_blank",
      prompt:
        "Haz que `Archivo` sea un recurso liberable y úsalo en un bloque que lo cierre automáticamente.",
      template: `class Archivo : {{0}}
{
    public void {{1}}() { Console.WriteLine("Archivo cerrado"); }
}

// en Main:
{{2}} (Archivo a = new Archivo())
{
    Console.WriteLine("Escribiendo");
}`,
      blanks: [{ answer: "IDisposable" }, { answer: "Dispose" }, { answer: "using" }],
      explanation:
        "Implementa `IDisposable` con su método `Dispose`; el bloque `using` lo llama al salir.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada construcción con lo que garantiza.",
      pairs: [
        { left: "finally", right: "Código que corre siempre al salir del try" },
        { left: "IDisposable", right: "Contrato de un recurso que debe liberarse" },
        { left: "using (...) { }", right: "Llama a Dispose automáticamente al salir" },
        { left: "using anidados", right: "Se cierran en orden inverso" },
      ],
      explanation: "`using` es un `try/finally` que llama a `Dispose` por ti.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Sesiones en el laboratorio de cómputo

Crea:

- \`ComandoProhibidoException(string comando)\` con mensaje \`Bloqueado: comando\`.
- \`Sesion : IDisposable\`: el constructor recibe el equipo e imprime \`Sesión iniciada: equipo\`; \`Ejecutar(comando)\` imprime \`equipo> comando\`, salvo \`FORMAT\` y \`APAGAR\`, que lanzan la excepción; \`Dispose()\` imprime \`Sesión cerrada: equipo\` y suma 1 a un contador estático \`Cerradas\`.

Para cada sesión: **primero lee todos sus comandos**, después abre la sesión con \`using\` y ejecútalos en orden. El \`try/catch\` va **fuera** del \`using\`: al fallar un comando, la sesión se cierra antes de que se imprima el mensaje del error, y los comandos restantes de esa sesión ya no se ejecutan.

Al final imprime \`Sesiones cerradas: k\`.

**Entrada**: línea 1 \`n\`; para cada sesión, una línea \`equipo k\` y luego \`k\` comandos.

**Salida** (ejemplo)

\`\`\`
Sesión iniciada: PC01
PC01> dir
Sesión cerrada: PC01
Bloqueado: FORMAT
Sesión iniciada: PC02
PC02> compilar
Sesión cerrada: PC02
Sesiones cerradas: 2
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;

// TODO: ComandoProhibidoException

class Sesion : IDisposable
{
    public static int Cerradas = 0;
    private string equipo;

    // TODO: constructor, Ejecutar y Dispose
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] cabecera = Console.ReadLine().Split(' ');
            int k = int.Parse(cabecera[1]);
            List<string> comandos = new List<string>();
            for (int j = 0; j < k; j++) comandos.Add(Console.ReadLine().Trim());

            // TODO: try { using (...) { ... } } catch (...) { ... }
        }
        Console.WriteLine("Sesiones cerradas: " + Sesion.Cerradas);
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class ComandoProhibidoException : Exception
{
    public ComandoProhibidoException(string comando) : base("Bloqueado: " + comando)
    {
    }
}

class Sesion : IDisposable
{
    public static int Cerradas = 0;
    private string equipo;

    public Sesion(string equipo)
    {
        this.equipo = equipo;
        Console.WriteLine("Sesión iniciada: " + equipo);
    }

    public void Ejecutar(string comando)
    {
        if (comando == "FORMAT" || comando == "APAGAR") throw new ComandoProhibidoException(comando);
        Console.WriteLine(equipo + "> " + comando);
    }

    public void Dispose()
    {
        Cerradas++;
        Console.WriteLine("Sesión cerrada: " + equipo);
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] cabecera = Console.ReadLine().Split(' ');
            int k = int.Parse(cabecera[1]);
            List<string> comandos = new List<string>();
            for (int j = 0; j < k; j++) comandos.Add(Console.ReadLine().Trim());

            try
            {
                using (Sesion sesion = new Sesion(cabecera[0]))
                {
                    foreach (string comando in comandos) sesion.Ejecutar(comando);
                }
            }
            catch (ComandoProhibidoException ex)
            {
                Console.WriteLine(ex.Message);
            }
        }
        Console.WriteLine("Sesiones cerradas: " + Sesion.Cerradas);
    }
}`,
        hints: [
          "Si la excepción sale del bloque `using`, ¿qué se ejecuta primero: `Dispose` o tu `catch`?",
          "Lee los `k` comandos antes de abrir la sesión: si un comando falla, las líneas restantes ya están consumidas y no desordenan la entrada.",
          "`Dispose` es el único lugar que incrementa `Cerradas`; así cuenta también las sesiones que terminaron con error.",
        ],
        difficulty: "medium",
        xpReward: 32,
        structure: {
          classes: [
            { name: "ComandoProhibidoException", extends: "Exception" },
            {
              name: "Sesion",
              extends: "IDisposable",
              constructors: [{ paramCount: 1 }],
              methods: [
                { name: "Ejecutar", paramCount: 1 },
                { name: "Dispose", paramCount: 0 },
              ],
            },
            { name: "Program", requiresConstructs: ["using"] },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "2\nPC01 3\ndir\nFORMAT\nnotas\nPC02 1\ncompilar\n",
            expectedStdout:
              "Sesión iniciada: PC01\nPC01> dir\nSesión cerrada: PC01\nBloqueado: FORMAT\nSesión iniciada: PC02\nPC02> compilar\nSesión cerrada: PC02\nSesiones cerradas: 2\n",
            description: "Un comando prohibido a la mitad",
          },
          {
            visible: false,
            stdin: "1\nLAB7 0\n",
            expectedStdout: "Sesión iniciada: LAB7\nSesión cerrada: LAB7\nSesiones cerradas: 1\n",
            description: "Sesión sin comandos",
          },
          {
            visible: false,
            stdin: "2\nA 1\nAPAGAR\nB 2\nls\nFORMAT\n",
            expectedStdout:
              "Sesión iniciada: A\nSesión cerrada: A\nBloqueado: APAGAR\nSesión iniciada: B\nB> ls\nSesión cerrada: B\nBloqueado: FORMAT\nSesiones cerradas: 2\n",
            description: "Ambas sesiones fallan",
          },
        ],
      },
    },
  ],
});
