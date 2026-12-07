import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "builder",
  title: "Builder: construir paso a paso",
  description:
    "Arma objetos con muchas partes opcionales mediante métodos encadenables y una validación final en `Construir()`.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Constructores con demasiados parámetros

\`new Torta("birote", carnitas, cebolla, null, false, true, 0)\` es difícil de leer: ¿qué era el quinto parámetro?

**Builder** separa la construcción en pasos con nombre:

\`\`\`csharp
Torta t = new TortaBuilder()
    .ConPan("birote")
    .Agregar("carnitas")
    .Dorar()
    .Construir();
\`\`\`

- El builder **guarda** la configuración y tiene **valores por defecto**.
- Cada método devuelve \`this\` para poder **encadenar** llamadas.
- \`Construir()\` **valida** que el objeto tenga sentido y crea el producto final.

El producto puede quedar con propiedades de sólo lectura: el builder es el único que lo arma.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Torta
{
    public string Pan { get; private set; }
    public List<string> Ingredientes { get; private set; }
    public bool Doradita { get; private set; }

    public Torta(string pan, List<string> ingredientes, bool doradita)
    {
        Pan = pan;
        Ingredientes = ingredientes;
        Doradita = doradita;
    }

    public override string ToString()
    {
        return "Torta en " + Pan + " con " + string.Join(", ", Ingredientes) + (Doradita ? " (doradita)" : "");
    }
}

class TortaBuilder
{
    private string pan = "bolillo";
    private List<string> ingredientes = new List<string>();
    private bool doradita = false;

    public TortaBuilder ConPan(string tipo) { pan = tipo; return this; }
    public TortaBuilder Agregar(string ingrediente) { ingredientes.Add(ingrediente); return this; }
    public TortaBuilder Dorar() { doradita = true; return this; }

    public Torta Construir()
    {
        if (ingredientes.Count == 0)
            throw new InvalidOperationException("Una torta necesita al menos un ingrediente");
        return new Torta(pan, new List<string>(ingredientes), doradita);
    }
}

class Program
{
    static void Main()
    {
        Torta ahogada = new TortaBuilder()
            .ConPan("birote")
            .Agregar("carnitas")
            .Agregar("cebolla")
            .Construir();
        Torta sencilla = new TortaBuilder().Agregar("jamón").Dorar().Construir();

        Console.WriteLine(ahogada);
        Console.WriteLine(sencilla);
    }
}`,
      explanation:
        "Cada paso devuelve el mismo builder. La segunda torta no pidió pan, así que usa el valor por defecto (`bolillo`).",
      runnable: true,
      expectedOutput: `Torta en birote con carnitas, cebolla
Torta en bolillo con jamón (doradita)`,
    },
    {
      type: "quiz",
      question: "¿Por qué cada método del builder termina con `return this;`?",
      options: [
        "Para liberar la memoria del builder.",
        "Para que la siguiente llamada se haga sobre el mismo builder y se puedan encadenar.",
        "Porque C# lo exige en todos los métodos.",
        "Para construir el producto en cada paso.",
      ],
      correctIndex: 1,
      explanation:
        "Devolver el propio builder permite escribir `.ConPan(...).Agregar(...).Construir()` en una sola expresión.",
    },
    {
      type: "fill_blank",
      prompt: "Completa un método encadenable del `PedidoBuilder` y el tipo que devuelve `Construir`.",
      template: `public PedidoBuilder ConCliente(string nombre)
{
    cliente = nombre;
    return {{0}};
}

public {{1}} Construir()
{
    return new Pedido(cliente, productos);
}`,
      blanks: [{ answer: "this" }, { answer: "Pedido" }],
      explanation:
        "Los pasos devuelven el builder; `Construir` devuelve el producto.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada parte del patrón con su responsabilidad.",
      pairs: [
        { left: "Campos del builder", right: "Guardan la configuración y sus valores por defecto" },
        { left: "return this", right: "Permite encadenar pasos" },
        { left: "Construir()", right: "Valida y crea el producto" },
        { left: "Producto", right: "Objeto final, ya armado" },
      ],
      explanation: "El builder es temporal; el producto es lo que el programa usa.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Credenciales escolares

Crea \`Credencial\` (Nombre, Matricula, Carrera, Vigencia) con un método \`Describir()\` que devuelve \`Nombre | Matricula | Carrera | Vigencia\`.

Crea \`CredencialBuilder\` con métodos encadenables \`ConNombre\`, \`ConMatricula\`, \`ConCarrera\` y \`ConVigencia(int)\`, y \`Construir()\`:

- valores por defecto: carrera \`Tronco común\`, vigencia \`2027\`;
- si falta el nombre lanza \`InvalidOperationException("Falta nombre")\`; si falta la matrícula, \`InvalidOperationException("Falta matrícula")\` (se revisa primero el nombre).

**Entrada**: línea 1 \`n\`; luego \`n\` líneas con pares \`campo=valor\` separados por \`;\` en cualquier orden (campos: \`nombre\`, \`matricula\`, \`carrera\`, \`vigencia\`).

**Salida**: \`Describir()\` o \`ERROR: mensaje\`.

\`\`\`
Ana Lopez | 21300123 | Software | 2027
Beto Ruiz | 21300999 | Tronco común | 2028
ERROR: Falta matrícula
\`\`\``,
        starterCode: `using System;

class Credencial
{
    // TODO: propiedades, constructor y Describir
}

class CredencialBuilder
{
    // TODO: campos con valores por defecto, métodos encadenables y Construir
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string linea = Console.ReadLine();
            CredencialBuilder builder = new CredencialBuilder();
            foreach (string par in linea.Split(';'))
            {
                int igual = par.IndexOf('=');
                string campo = par.Substring(0, igual);
                string valor = par.Substring(igual + 1);
                // TODO: llama al paso del builder que corresponde
            }
            // TODO: construye e imprime, atrapando InvalidOperationException
        }
    }
}`,
        solutionCode: `using System;

class Credencial
{
    public string Nombre { get; private set; }
    public string Matricula { get; private set; }
    public string Carrera { get; private set; }
    public int Vigencia { get; private set; }

    public Credencial(string nombre, string matricula, string carrera, int vigencia)
    {
        Nombre = nombre;
        Matricula = matricula;
        Carrera = carrera;
        Vigencia = vigencia;
    }

    public string Describir()
    {
        return Nombre + " | " + Matricula + " | " + Carrera + " | " + Vigencia;
    }
}

class CredencialBuilder
{
    private string nombre = null;
    private string matricula = null;
    private string carrera = "Tronco común";
    private int vigencia = 2027;

    public CredencialBuilder ConNombre(string valor) { nombre = valor; return this; }
    public CredencialBuilder ConMatricula(string valor) { matricula = valor; return this; }
    public CredencialBuilder ConCarrera(string valor) { carrera = valor; return this; }
    public CredencialBuilder ConVigencia(int valor) { vigencia = valor; return this; }

    public Credencial Construir()
    {
        if (nombre == null) throw new InvalidOperationException("Falta nombre");
        if (matricula == null) throw new InvalidOperationException("Falta matrícula");
        return new Credencial(nombre, matricula, carrera, vigencia);
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string linea = Console.ReadLine();
            CredencialBuilder builder = new CredencialBuilder();
            foreach (string par in linea.Split(';'))
            {
                int igual = par.IndexOf('=');
                string campo = par.Substring(0, igual);
                string valor = par.Substring(igual + 1);
                if (campo == "nombre") builder.ConNombre(valor);
                else if (campo == "matricula") builder.ConMatricula(valor);
                else if (campo == "carrera") builder.ConCarrera(valor);
                else if (campo == "vigencia") builder.ConVigencia(int.Parse(valor));
            }
            try
            {
                Console.WriteLine(builder.Construir().Describir());
            }
            catch (InvalidOperationException ex)
            {
                Console.WriteLine("ERROR: " + ex.Message);
            }
        }
    }
}`,
        hints: [
          "¿Dónde se guardan los valores por defecto: en `Credencial` o en el builder?",
          "Cada paso asigna su campo y hace `return this;`.",
          "`Construir()` revisa `null` en el orden pedido: primero nombre, luego matrícula.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "Credencial",
              constructors: [{ paramCount: 4 }],
              methods: [{ name: "Describir", returnType: "string" }],
            },
            {
              name: "CredencialBuilder",
              methods: [
                { name: "ConNombre", returnType: "CredencialBuilder", paramCount: 1 },
                { name: "ConMatricula", returnType: "CredencialBuilder", paramCount: 1 },
                { name: "ConCarrera", returnType: "CredencialBuilder", paramCount: 1 },
                { name: "ConVigencia", returnType: "CredencialBuilder", paramCount: 1 },
                { name: "Construir", returnType: "Credencial", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin:
              "3\nnombre=Ana Lopez;matricula=21300123;carrera=Software\nmatricula=21300999;nombre=Beto Ruiz;vigencia=2028\nnombre=Caro Gil;carrera=Mecatronica\n",
            expectedStdout:
              "Ana Lopez | 21300123 | Software | 2027\nBeto Ruiz | 21300999 | Tronco común | 2028\nERROR: Falta matrícula\n",
            description: "Valores por defecto y validación",
          },
          {
            visible: false,
            stdin: "1\ncarrera=Software\n",
            expectedStdout: "ERROR: Falta nombre\n",
            description: "Faltan ambos: se reporta el nombre",
          },
          {
            visible: false,
            stdin: "2\nvigencia=2030;matricula=1;nombre=Dani;carrera=Quimica\nnombre=Eva;matricula=2\n",
            expectedStdout: "Dani | 1 | Quimica | 2030\nEva | 2 | Tronco común | 2027\n",
            description: "Orden libre de campos",
          },
        ],
      },
    },
  ],
});
