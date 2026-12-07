import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "singleton",
  title: "Singleton: una sola instancia",
  description:
    "Garantiza que una clase tenga una única instancia accesible desde todo el programa, y conoce sus riesgos.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Una instancia para todos

Los **patrones de diseño** son soluciones con nombre a problemas que se repiten. Los **creacionales** tratan sobre **cómo se crean** los objetos.

**Singleton** asegura que una clase tenga **una sola instancia** y da un punto de acceso global a ella. Útil para una bitácora, la configuración del sistema o un generador de folios.

Receta:

1. Constructor **privado**: nadie de fuera puede hacer \`new\`.
2. Campo **estático** privado que guarda la única instancia.
3. Propiedad **estática** pública que la crea la primera vez y después siempre devuelve la misma.

**Cuidado:** un Singleton es estado global. Abusar de él acopla el código y complica las pruebas. Úsalo sólo cuando de verdad debe existir uno solo.`,
    },
    {
      type: "code_example",
      code: `using System;

class Configuracion
{
    private static Configuracion instancia;
    private static int vecesCreada = 0;

    public string Plantel { get; set; }

    private Configuracion()
    {
        vecesCreada++;
        Plantel = "Colomos";
    }

    public static Configuracion Instancia
    {
        get
        {
            if (instancia == null) instancia = new Configuracion();
            return instancia;
        }
    }

    public static int VecesCreada { get { return vecesCreada; } }
}

class Program
{
    static void Main()
    {
        Configuracion a = Configuracion.Instancia;
        Configuracion b = Configuracion.Instancia;
        b.Plantel = "Tonalá";

        Console.WriteLine(a.Plantel);
        Console.WriteLine(object.ReferenceEquals(a, b));
        Console.WriteLine(Configuracion.VecesCreada);
    }
}`,
      explanation:
        "`a` y `b` son el mismo objeto: cambiar el plantel desde `b` se ve desde `a`, y el constructor sólo corrió una vez.",
      runnable: true,
      expectedOutput: `Tonalá
True
1`,
    },
    {
      type: "quiz",
      question: "¿Qué impide que otro código escriba `new Configuracion()`?",
      options: [
        "El campo estático `instancia`.",
        "El constructor privado.",
        "La propiedad `Plantel`.",
        "Que la clase no tenga métodos.",
      ],
      correctIndex: 1,
      explanation:
        "Con el constructor `private`, sólo la propia clase puede crear instancias; los demás deben pasar por `Instancia`.",
    },
    {
      type: "fill_blank",
      prompt: "Completa el Singleton `Bitacora`.",
      template: `class Bitacora
{
    private {{0}} Bitacora instancia;

    {{1}} Bitacora() { }

    public static Bitacora Instancia
    {
        get
        {
            if (instancia == {{2}}) instancia = new Bitacora();
            return instancia;
        }
    }
}`,
      blanks: [{ answer: "static" }, { answer: "private" }, { answer: "null" }],
      explanation:
        "Campo estático, constructor privado y creación perezosa la primera vez que se pide.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Bitácora única del sistema escolar

Implementa \`Bitacora\` como Singleton (constructor privado, campo estático \`instancia\`, propiedad estática \`Instancia\`) con:

- \`Registrar(string texto)\`: agrega una entrada.
- \`Imprimir()\`: imprime cada entrada como \`k. texto\` (desde 1) y al final \`Total: n\`.

Crea dos módulos que **no reciben** la bitácora: la obtienen con \`Bitacora.Instancia\`.

- \`Inscripciones.Procesar(accion)\` registra \`INS: accion\`.
- \`Pagos.Procesar(accion)\` registra \`PAG: accion\`.

**Entrada**: línea 1 \`n\`; luego \`n\` líneas \`MODULO accion\` (\`MODULO\` es \`INS\` o \`PAG\`; la acción es todo lo que sigue al primer espacio).

**Salida**: lo que imprime \`Bitacora.Instancia.Imprimir()\` al final.

\`\`\`
1. INS: alta Ana
2. PAG: colegiatura 1500
3. INS: baja Beto
Total: 3
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;

class Bitacora
{
    private List<string> entradas = new List<string>();
    // TODO: Singleton, Registrar e Imprimir
}

class Inscripciones
{
    public void Procesar(string accion)
    {
        // TODO: usa Bitacora.Instancia
    }
}

class Pagos
{
    public void Procesar(string accion)
    {
        // TODO: usa Bitacora.Instancia
    }
}

class Program
{
    static void Main()
    {
        Inscripciones inscripciones = new Inscripciones();
        Pagos pagos = new Pagos();
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string linea = Console.ReadLine();
            int espacio = linea.IndexOf(' ');
            string modulo = linea.Substring(0, espacio);
            string accion = linea.Substring(espacio + 1);
            // TODO
        }
        // TODO: imprime la bitácora
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Bitacora
{
    private static Bitacora instancia;
    private List<string> entradas = new List<string>();

    private Bitacora() { }

    public static Bitacora Instancia
    {
        get
        {
            if (instancia == null) instancia = new Bitacora();
            return instancia;
        }
    }

    public void Registrar(string texto)
    {
        entradas.Add(texto);
    }

    public void Imprimir()
    {
        for (int i = 0; i < entradas.Count; i++)
        {
            Console.WriteLine((i + 1) + ". " + entradas[i]);
        }
        Console.WriteLine("Total: " + entradas.Count);
    }
}

class Inscripciones
{
    public void Procesar(string accion)
    {
        Bitacora.Instancia.Registrar("INS: " + accion);
    }
}

class Pagos
{
    public void Procesar(string accion)
    {
        Bitacora.Instancia.Registrar("PAG: " + accion);
    }
}

class Program
{
    static void Main()
    {
        Inscripciones inscripciones = new Inscripciones();
        Pagos pagos = new Pagos();
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string linea = Console.ReadLine();
            int espacio = linea.IndexOf(' ');
            string modulo = linea.Substring(0, espacio);
            string accion = linea.Substring(espacio + 1);
            if (modulo == "INS") inscripciones.Procesar(accion);
            else pagos.Procesar(accion);
        }
        Bitacora.Instancia.Imprimir();
    }
}`,
        hints: [
          "¿Cómo logran dos clases distintas escribir en la MISMA lista sin recibirla como parámetro?",
          "La propiedad estática crea la instancia sólo si `instancia == null`.",
          "Con `n = 0` la bitácora existe pero está vacía: sólo se imprime `Total: 0`.",
        ],
        difficulty: "easy",
        xpReward: 26,
        structure: {
          classes: [
            {
              name: "Bitacora",
              fields: [{ name: "instancia", static: true, visibility: "private" }],
              properties: [{ name: "Instancia", static: true, visibility: "public" }],
              constructors: [{ paramCount: 0, visibility: "private" }],
              methods: [{ name: "Registrar", paramCount: 1 }, { name: "Imprimir" }],
            },
            { name: "Inscripciones", requiresConstructs: ["Instancia"], notStores: [{ type: "Bitacora" }] },
            { name: "Pagos", requiresConstructs: ["Instancia"], notStores: [{ type: "Bitacora" }] },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "3\nINS alta Ana\nPAG colegiatura 1500\nINS baja Beto\n",
            expectedStdout: "1. INS: alta Ana\n2. PAG: colegiatura 1500\n3. INS: baja Beto\nTotal: 3\n",
            description: "Dos módulos, una bitácora",
          },
          {
            visible: false,
            stdin: "0\n",
            expectedStdout: "Total: 0\n",
            description: "Sin movimientos",
          },
          {
            visible: false,
            stdin: "2\nPAG ficha\nPAG credencial\n",
            expectedStdout: "1. PAG: ficha\n2. PAG: credencial\nTotal: 2\n",
            description: "Sólo pagos",
          },
        ],
      },
    },
  ],
});
