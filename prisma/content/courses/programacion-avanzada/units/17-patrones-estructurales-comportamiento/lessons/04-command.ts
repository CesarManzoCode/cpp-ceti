import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "command",
  title: "Command: acciones que se pueden deshacer",
  description:
    "Convierte cada acción en un objeto con `Ejecutar` y `Deshacer`, guárdalas en un historial y revierte en orden inverso.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Una petición convertida en objeto

**Command** encapsula una acción en un objeto:

\`\`\`csharp
interface IComando
{
    void Ejecutar();
    void Deshacer();
}
\`\`\`

Cada comando guarda **todo lo necesario** para hacerse y revertirse: el receptor (la cuenta, el documento) y los datos (el monto, el texto borrado).

Un **invocador** (\`Historial\`) ejecuta comandos y los apila en un \`Stack<IComando>\`. Deshacer = sacar el último (\`Pop\`) y llamar a su \`Deshacer\`. Como la pila es LIFO, se revierte en orden inverso, que es justo lo correcto.

Otros usos: colas de tareas, macros (una lista de comandos) y registro de operaciones.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

interface IComando
{
    void Ejecutar();
    void Deshacer();
}

class Cuenta
{
    public int Saldo { get; set; }
}

class Depositar : IComando
{
    private Cuenta cuenta;
    private int monto;

    public Depositar(Cuenta cuenta, int monto)
    {
        this.cuenta = cuenta;
        this.monto = monto;
    }

    public void Ejecutar() { cuenta.Saldo += monto; }
    public void Deshacer() { cuenta.Saldo -= monto; }
}

class Historial
{
    private Stack<IComando> hechos = new Stack<IComando>();

    public void Ejecutar(IComando comando)
    {
        comando.Ejecutar();
        hechos.Push(comando);
    }

    public void DeshacerUltimo()
    {
        if (hechos.Count > 0) hechos.Pop().Deshacer();
    }
}

class Program
{
    static void Main()
    {
        Cuenta cuenta = new Cuenta();
        Historial historial = new Historial();

        historial.Ejecutar(new Depositar(cuenta, 100));
        historial.Ejecutar(new Depositar(cuenta, 50));
        Console.WriteLine(cuenta.Saldo);

        historial.DeshacerUltimo();
        Console.WriteLine(cuenta.Saldo);

        historial.DeshacerUltimo();
        historial.DeshacerUltimo();
        Console.WriteLine(cuenta.Saldo);
    }
}`,
      explanation:
        "Primero se deshace el depósito de 50, luego el de 100. El tercer `DeshacerUltimo` encuentra la pila vacía y no hace nada.",
      runnable: true,
      expectedOutput: `150
100
0`,
    },
    {
      type: "quiz",
      question: "¿Qué hace posible el \"deshacer\" en este patrón?",
      options: [
        "Que la cuenta guarde una copia de todos sus saldos.",
        "Que cada comando guarde lo necesario para revertirse y el historial los apile en orden.",
        "Que `Deshacer` vuelva a ejecutar el programa desde el inicio.",
        "Que los comandos sean estáticos.",
      ],
      correctIndex: 1,
      explanation:
        "El comando conoce su efecto y su inverso; la pila garantiza revertir del más reciente al más antiguo.",
    },
    {
      type: "fill_blank",
      prompt: "Completa `DeshacerUltimo`: saca el comando más reciente de la pila y revierte su efecto.",
      template: `public void DeshacerUltimo()
{
    if (hechos.Count > 0)
    {
        IComando ultimo = hechos.{{0}}();
        ultimo.{{1}}();
    }
}`,
      blanks: [{ answer: "Pop" }, { answer: "Deshacer" }],
      explanation: "`Pop` quita y devuelve el tope de la pila.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Editor de notas con deshacer

Implementa Command:

- \`Documento\` con propiedad \`Texto\` (inicia vacío).
- \`interface IComando { void Ejecutar(); void Deshacer(); }\`
- \`Escribir(doc, palabra)\`: si el texto está vacío agrega la palabra; si no, agrega un espacio y la palabra. Guarda lo que agregó para poder quitarlo.
- \`Borrar(doc, n)\`: quita los últimos \`n\` caracteres (o todos, si hay menos). Guarda lo que borró para poder restaurarlo.
- \`Editor\` con un \`Stack<IComando>\`: \`Ejecutar(IComando)\` y \`Deshacer()\` (si no hay nada que deshacer, no hace nada).

**Comandos de entrada**: \`ESCRIBIR palabra\`, \`BORRAR n\`, \`DESHACER\`, \`MOSTRAR\` (imprime \`[texto]\`).

**Entrada**: línea 1 \`n\`; luego \`n\` comandos.

**Salida** (ejemplo)

\`\`\`
[Hola mundo]
[Hola mu]
[Hola mundo]
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;

class Documento
{
    public string Texto { get; set; }
    public Documento() { Texto = ""; }
}

interface IComando
{
    void Ejecutar();
    void Deshacer();
}

// TODO: Escribir, Borrar y Editor

class Program
{
    static void Main()
    {
        Documento doc = new Documento();
        // TODO: crea el editor y procesa los comandos
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            // TODO
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Documento
{
    public string Texto { get; set; }
    public Documento() { Texto = ""; }
}

interface IComando
{
    void Ejecutar();
    void Deshacer();
}

class Escribir : IComando
{
    private Documento doc;
    private string palabra;
    private string agregado = "";

    public Escribir(Documento doc, string palabra)
    {
        this.doc = doc;
        this.palabra = palabra;
    }

    public void Ejecutar()
    {
        agregado = doc.Texto.Length == 0 ? palabra : " " + palabra;
        doc.Texto += agregado;
    }

    public void Deshacer()
    {
        doc.Texto = doc.Texto.Substring(0, doc.Texto.Length - agregado.Length);
    }
}

class Borrar : IComando
{
    private Documento doc;
    private int cantidad;
    private string borrado = "";

    public Borrar(Documento doc, int cantidad)
    {
        this.doc = doc;
        this.cantidad = cantidad;
    }

    public void Ejecutar()
    {
        int quitar = Math.Min(cantidad, doc.Texto.Length);
        borrado = doc.Texto.Substring(doc.Texto.Length - quitar);
        doc.Texto = doc.Texto.Substring(0, doc.Texto.Length - quitar);
    }

    public void Deshacer()
    {
        doc.Texto += borrado;
    }
}

class Editor
{
    private Stack<IComando> historial = new Stack<IComando>();

    public void Ejecutar(IComando comando)
    {
        comando.Ejecutar();
        historial.Push(comando);
    }

    public void Deshacer()
    {
        if (historial.Count > 0) historial.Pop().Deshacer();
    }
}

class Program
{
    static void Main()
    {
        Documento doc = new Documento();
        Editor editor = new Editor();
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            if (partes[0] == "ESCRIBIR") editor.Ejecutar(new Escribir(doc, partes[1]));
            else if (partes[0] == "BORRAR") editor.Ejecutar(new Borrar(doc, int.Parse(partes[1])));
            else if (partes[0] == "DESHACER") editor.Deshacer();
            else Console.WriteLine("[" + doc.Texto + "]");
        }
    }
}`,
        hints: [
          "¿Qué tiene que recordar cada comando, después de ejecutarse, para poder revertirse exactamente?",
          "`Escribir` guarda la cadena que agregó (con o sin espacio); `Borrar` guarda la que quitó.",
          "`MOSTRAR` y `DESHACER` no son comandos del historial: no se apilan.",
        ],
        difficulty: "hard",
        xpReward: 35,
        structure: {
          classes: [
            {
              name: "IComando",
              methods: [{ name: "Ejecutar" }, { name: "Deshacer" }],
            },
            { name: "Escribir", extends: "IComando", stores: [{ type: "Documento" }] },
            { name: "Borrar", extends: "IComando", stores: [{ type: "Documento" }] },
            {
              name: "Editor",
              stores: [{ type: "IComando" }],
              methods: [
                { name: "Ejecutar", paramCount: 1 },
                { name: "Deshacer", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "7\nESCRIBIR Hola\nESCRIBIR mundo\nMOSTRAR\nBORRAR 3\nMOSTRAR\nDESHACER\nMOSTRAR\n",
            expectedStdout: "[Hola mundo]\n[Hola mu]\n[Hola mundo]\n",
            description: "Borrar y deshacer",
          },
          {
            visible: false,
            stdin: "6\nESCRIBIR uno\nDESHACER\nDESHACER\nMOSTRAR\nESCRIBIR dos\nMOSTRAR\n",
            expectedStdout: "[]\n[dos]\n",
            description: "Deshacer de más no falla",
          },
          {
            visible: false,
            stdin: "7\nESCRIBIR abc\nBORRAR 10\nMOSTRAR\nDESHACER\nMOSTRAR\nDESHACER\nMOSTRAR\n",
            expectedStdout: "[]\n[abc]\n[]\n",
            description: "Borrar más de lo que hay",
          },
        ],
      },
    },
  ],
});
