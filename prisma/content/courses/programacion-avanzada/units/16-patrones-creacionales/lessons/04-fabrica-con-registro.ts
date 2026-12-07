import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "fabrica-con-registro",
  title: "Fábrica con registro de creadores",
  description:
    "Sustituye la cadena de `if` de una fábrica por un diccionario de delegados creadores, abierto a nuevos tipos.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Una fábrica que no crece con \`if\`

Una **fábrica simple** decide qué crear con una cadena de condiciones:

\`\`\`csharp
if (clave == "cafe") return new Cafe();
if (clave == "horchata") return new Horchata();
// ...un if más por cada bebida nueva
\`\`\`

Combinando lo que ya sabes de delegados, la fábrica puede guardar **cómo crear** cada tipo en un diccionario:

\`\`\`csharp
Dictionary<string, Func<IBebida>> registro;
registro["cafe"] = () => new Cafe();
\`\`\`

\`Crear(clave)\` busca el creador y lo invoca. Agregar un producto nuevo es **registrarlo**: la fábrica no se modifica. Si la clave no existe, la fábrica lanza una excepción clara en vez de devolver \`null\`.

Cada llamada a \`Crear\` invoca la lambda otra vez, así que entrega un **objeto nuevo** (a diferencia de un Singleton).`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

interface IBebida { string Describir(); }

class Cafe : IBebida { public string Describir() { return "Café de olla"; } }
class Horchata : IBebida { public string Describir() { return "Agua de horchata"; } }

class FabricaBebidas
{
    private Dictionary<string, Func<IBebida>> registro = new Dictionary<string, Func<IBebida>>();

    public void Registrar(string clave, Func<IBebida> creador)
    {
        registro[clave] = creador;
    }

    public IBebida Crear(string clave)
    {
        Func<IBebida> creador;
        if (!registro.TryGetValue(clave, out creador))
            throw new ArgumentException("Bebida desconocida: " + clave);
        return creador();
    }
}

class Program
{
    static void Main()
    {
        FabricaBebidas fabrica = new FabricaBebidas();
        fabrica.Registrar("cafe", () => new Cafe());
        fabrica.Registrar("horchata", () => new Horchata());

        Console.WriteLine(fabrica.Crear("horchata").Describir());
        Console.WriteLine(fabrica.Crear("cafe").Describir());
        Console.WriteLine(object.ReferenceEquals(fabrica.Crear("cafe"), fabrica.Crear("cafe")));
    }
}`,
      explanation:
        "La fábrica no menciona `Cafe` ni `Horchata`: sólo guarda creadores. Dos llamadas a `Crear(\"cafe\")` producen objetos distintos, por eso la última línea es `False`.",
      runnable: true,
      expectedOutput: `Agua de horchata
Café de olla
False`,
    },
    {
      type: "quiz",
      question: "Para ofrecer `Tejuino`, ¿qué hay que cambiar dentro de `FabricaBebidas`?",
      options: [
        "Agregar un `if` en `Crear`.",
        "Nada: se crea la clase `Tejuino` y se registra su creador desde fuera.",
        "Agregar un campo `Tejuino` a la fábrica.",
        "Volver estática la fábrica.",
      ],
      correctIndex: 1,
      explanation:
        "La fábrica queda cerrada a modificaciones y abierta a extensión: los tipos nuevos sólo se registran.",
    },
    {
      type: "fill_blank",
      prompt: "Completa el tipo del registro y registra el creador de `Tejuino`.",
      template: `private Dictionary<string, {{0}}<IBebida>> registro = new Dictionary<string, Func<IBebida>>();

// en Main:
fabrica.Registrar("tejuino", () => {{1}} Tejuino());`,
      blanks: [{ answer: "Func" }, { answer: "new" }],
      explanation:
        "Cada valor del diccionario es un `Func<IBebida>`: un método sin parámetros que devuelve una bebida nueva.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Fábrica de figuras

Crea \`interface IFigura { string Nombre(); int Area(); }\` y tres figuras (áreas enteras):

| Clave | Clase | Nombre | Área |
| --- | --- | --- | --- |
| \`CUADRADO l\` | \`Cuadrado\` | \`Cuadrado\` | \`l * l\` |
| \`RECTANGULO b h\` | \`Rectangulo\` | \`Rectángulo\` | \`b * h\` |
| \`TRIANGULO b h\` | \`Triangulo\` | \`Triángulo\` | \`b * h / 2\` (división entera) |

Crea \`FabricaFiguras\` con un \`Dictionary<string, Func<int[], IFigura>>\`, \`Registrar(clave, creador)\` y \`Crear(clave, datos)\`, que lanza \`ArgumentException("Figura desconocida: CLAVE")\` si la clave no está registrada. **No uses \`if\` por tipo dentro de la fábrica.**

**Entrada**: línea 1 \`n\`; luego \`n\` líneas \`CLAVE valores...\`.

**Salida**: \`Nombre: área\` o el mensaje de la excepción.

\`\`\`
Cuadrado: 25
Triángulo: 7
Figura desconocida: HEXAGONO
Rectángulo: 24
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;

interface IFigura
{
    string Nombre();
    int Area();
}

// TODO: Cuadrado, Rectangulo y Triangulo

class FabricaFiguras
{
    private Dictionary<string, Func<int[], IFigura>> registro = new Dictionary<string, Func<int[], IFigura>>();
    // TODO: Registrar y Crear
}

class Program
{
    static void Main()
    {
        FabricaFiguras fabrica = new FabricaFiguras();
        // TODO: registra las tres figuras

        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            int[] datos = new int[partes.Length - 1];
            for (int j = 1; j < partes.Length; j++) datos[j - 1] = int.Parse(partes[j]);
            // TODO: crea e imprime, atrapando ArgumentException
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

interface IFigura
{
    string Nombre();
    int Area();
}

class Cuadrado : IFigura
{
    private int lado;
    public Cuadrado(int lado) { this.lado = lado; }
    public string Nombre() { return "Cuadrado"; }
    public int Area() { return lado * lado; }
}

class Rectangulo : IFigura
{
    private int b;
    private int h;
    public Rectangulo(int b, int h) { this.b = b; this.h = h; }
    public string Nombre() { return "Rectángulo"; }
    public int Area() { return b * h; }
}

class Triangulo : IFigura
{
    private int b;
    private int h;
    public Triangulo(int b, int h) { this.b = b; this.h = h; }
    public string Nombre() { return "Triángulo"; }
    public int Area() { return b * h / 2; }
}

class FabricaFiguras
{
    private Dictionary<string, Func<int[], IFigura>> registro = new Dictionary<string, Func<int[], IFigura>>();

    public void Registrar(string clave, Func<int[], IFigura> creador)
    {
        registro[clave] = creador;
    }

    public IFigura Crear(string clave, int[] datos)
    {
        Func<int[], IFigura> creador;
        if (!registro.TryGetValue(clave, out creador))
            throw new ArgumentException("Figura desconocida: " + clave);
        return creador(datos);
    }
}

class Program
{
    static void Main()
    {
        FabricaFiguras fabrica = new FabricaFiguras();
        fabrica.Registrar("CUADRADO", d => new Cuadrado(d[0]));
        fabrica.Registrar("RECTANGULO", d => new Rectangulo(d[0], d[1]));
        fabrica.Registrar("TRIANGULO", d => new Triangulo(d[0], d[1]));

        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            int[] datos = new int[partes.Length - 1];
            for (int j = 1; j < partes.Length; j++) datos[j - 1] = int.Parse(partes[j]);
            try
            {
                IFigura figura = fabrica.Crear(partes[0], datos);
                Console.WriteLine(figura.Nombre() + ": " + figura.Area());
            }
            catch (ArgumentException ex)
            {
                Console.WriteLine(ex.Message);
            }
        }
    }
}`,
        hints: [
          "¿Qué recibe y qué devuelve cada creador del diccionario?",
          "Registra con lambdas que lean el arreglo: `d => new Rectangulo(d[0], d[1])`.",
          "`TryGetValue` te dice si la clave existe sin lanzar `KeyNotFoundException`.",
        ],
        difficulty: "medium",
        xpReward: 32,
        structure: {
          classes: [
            { name: "IFigura", methods: [{ name: "Nombre" }, { name: "Area" }] },
            { name: "Cuadrado", extends: "IFigura" },
            { name: "Rectangulo", extends: "IFigura" },
            { name: "Triangulo", extends: "IFigura" },
            {
              name: "FabricaFiguras",
              methods: [
                { name: "Registrar", paramCount: 2 },
                { name: "Crear", paramCount: 2, returnType: "IFigura" },
              ],
              requiresConstructs: ["Func", "TryGetValue"],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "4\nCUADRADO 5\nTRIANGULO 3 5\nHEXAGONO 2\nRECTANGULO 4 6\n",
            expectedStdout: "Cuadrado: 25\nTriángulo: 7\nFigura desconocida: HEXAGONO\nRectángulo: 24\n",
            description: "Tres figuras y una desconocida",
          },
          {
            visible: false,
            stdin: "1\nCIRCULO 3\n",
            expectedStdout: "Figura desconocida: CIRCULO\n",
            description: "Sólo desconocida",
          },
          {
            visible: false,
            stdin: "2\nRECTANGULO 0 9\nTRIANGULO 4 4\n",
            expectedStdout: "Rectángulo: 0\nTriángulo: 8\n",
            description: "Área cero y división exacta",
          },
        ],
      },
    },
  ],
});
