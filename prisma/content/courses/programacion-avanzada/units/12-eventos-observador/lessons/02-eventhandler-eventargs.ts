import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "eventhandler-eventargs",
  title: "EventHandler<T> y EventArgs",
  description:
    "Sigue la convención de .NET: manejadores `(sender, e)`, datos en una clase derivada de `EventArgs` y un método `On…` que dispara el evento.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# La forma estándar de un evento

En .NET casi todos los eventos tienen la misma forma:

\`\`\`csharp
public event EventHandler<PagoEventArgs> PagoRecibido;
\`\`\`

- \`EventHandler<T>\` es un delegado que ya existe: \`void (object sender, T e)\`.
- \`sender\` es el objeto que disparó el evento.
- \`e\` lleva los datos, en una clase que **hereda de \`EventArgs\`**.

La clase que publica suele tener un método \`protected virtual void OnPagoRecibido(PagoEventArgs e)\`: es el **único** lugar donde se dispara el evento, y una subclase puede redefinirlo.

Copiar el evento a una variable local antes de revisar \`null\` evita que cambie entre la revisión y la invocación.`,
    },
    {
      type: "code_example",
      code: `using System;

class PagoEventArgs : EventArgs
{
    public string Alumno { get; private set; }
    public int Monto { get; private set; }

    public PagoEventArgs(string alumno, int monto)
    {
        Alumno = alumno;
        Monto = monto;
    }
}

class Caja
{
    public string Nombre { get; private set; }
    public event EventHandler<PagoEventArgs> PagoRecibido;

    public Caja(string nombre) { Nombre = nombre; }

    public void Cobrar(string alumno, int monto)
    {
        OnPagoRecibido(new PagoEventArgs(alumno, monto));
    }

    protected virtual void OnPagoRecibido(PagoEventArgs e)
    {
        EventHandler<PagoEventArgs> manejador = PagoRecibido;
        if (manejador != null) manejador(this, e);
    }
}

class Program
{
    static void Main()
    {
        Caja caja = new Caja("Ventanilla 2");
        caja.PagoRecibido += (sender, e) =>
        {
            Caja origen = (Caja)sender;
            Console.WriteLine(origen.Nombre + ": " + e.Alumno + " pagó " + e.Monto);
        };
        caja.Cobrar("Ana", 350);
        caja.Cobrar("Luis", 120);
    }
}`,
      explanation:
        "El manejador recibe quién disparó el evento (`sender`, convertido a `Caja`) y los datos del pago (`e`). `Caja` dispara siempre a través de `OnPagoRecibido`.",
      runnable: true,
      expectedOutput: `Ventanilla 2: Ana pagó 350
Ventanilla 2: Luis pagó 120`,
    },
    {
      type: "quiz",
      question: "¿Qué parámetros recibe un manejador de `EventHandler<PagoEventArgs>`?",
      options: [
        "Sólo un `PagoEventArgs`.",
        "Un `object sender` y un `PagoEventArgs e`.",
        "Un `Caja` y un `int`.",
        "Ninguno: lee los datos de variables globales.",
      ],
      correctIndex: 1,
      explanation:
        "`EventHandler<T>` es `void (object sender, T e)`: quién lo disparó y los datos del evento.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la clase de datos, el tipo del evento y el `sender` con el que se dispara.",
      template: `class CalificacionEventArgs : {{0}}
{
    public int Valor { get; private set; }
    public CalificacionEventArgs(int valor) { Valor = valor; }
}

class Grupo
{
    public event {{1}}<CalificacionEventArgs> Capturada;

    public void Capturar(int valor)
    {
        if (Capturada != null) Capturada({{2}}, new CalificacionEventArgs(valor));
    }
}`,
      blanks: [{ answer: "EventArgs" }, { answer: "EventHandler" }, { answer: "this" }],
      explanation:
        "Los datos heredan de `EventArgs`, el evento es un `EventHandler<T>` y el `sender` es el propio objeto: `this`.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada pieza con su papel.",
      pairs: [
        { left: "sender", right: "Objeto que disparó el evento" },
        { left: "Clase que hereda de EventArgs", right: "Datos que viajan con el evento" },
        { left: "protected virtual void OnX(...)", right: "Único punto donde se dispara" },
        { left: "+=", right: "Suscribir un manejador" },
      ],
      explanation: "Es la convención que siguen los eventos de la biblioteca de .NET.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Alerta de stock bajo

Crea:

- \`StockBajoEventArgs : EventArgs\` con propiedades \`Producto\` (string) y \`Existencia\` (int).
- \`Inventario\` con un mínimo (constructor), un \`Dictionary<string, int>\`, \`Agregar(producto, cantidad)\`, el evento \`public event EventHandler<StockBajoEventArgs> StockBajo;\` y \`bool Vender(producto, cantidad)\`.

\`Vender\` devuelve \`false\` (sin cambiar nada) si no alcanza la existencia. Si sí alcanza, descuenta y, si la existencia queda **por debajo** del mínimo, dispara \`StockBajo\`.

En \`Main\`, un manejador imprime \`Stock bajo: producto (existencia)\`; si \`Vender\` devuelve \`false\`, \`Main\` imprime \`Venta rechazada: producto\`. Al final imprime \`Inventario final:\` y cada producto \`nombre: existencia\` **ordenado por nombre** (orden ordinal).

**Entrada**

- Línea 1: mínimo.
- Línea 2: \`p\`; luego \`p\` líneas \`producto existencia\`.
- Siguiente línea: \`v\`; luego \`v\` líneas \`producto cantidad\`.

**Salida** (ejemplo)

\`\`\`
Stock bajo: Lapiz (4)
Venta rechazada: Regla
Stock bajo: Cuaderno (3)
Inventario final:
Cuaderno: 3
Lapiz: 4
Regla: 4
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;

class StockBajoEventArgs : EventArgs
{
    // TODO: Producto y Existencia
}

class Inventario
{
    private Dictionary<string, int> existencias = new Dictionary<string, int>();
    // TODO: mínimo, evento StockBajo, Agregar, Vender, OnStockBajo

    public List<string> Reporte()
    {
        List<string> nombres = new List<string>(existencias.Keys);
        nombres.Sort(StringComparer.Ordinal);
        List<string> lineas = new List<string>();
        foreach (string nombre in nombres) lineas.Add(nombre + ": " + existencias[nombre]);
        return lineas;
    }
}

class Program
{
    static void Main()
    {
        int minimo = int.Parse(Console.ReadLine());
        // TODO: lee productos, suscribe el manejador y procesa las ventas
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class StockBajoEventArgs : EventArgs
{
    public string Producto { get; private set; }
    public int Existencia { get; private set; }

    public StockBajoEventArgs(string producto, int existencia)
    {
        Producto = producto;
        Existencia = existencia;
    }
}

class Inventario
{
    private Dictionary<string, int> existencias = new Dictionary<string, int>();
    private int minimo;
    public event EventHandler<StockBajoEventArgs> StockBajo;

    public Inventario(int minimo) { this.minimo = minimo; }

    public void Agregar(string producto, int cantidad) { existencias[producto] = cantidad; }

    public bool Vender(string producto, int cantidad)
    {
        if (existencias[producto] < cantidad) return false;
        existencias[producto] -= cantidad;
        if (existencias[producto] < minimo)
        {
            OnStockBajo(new StockBajoEventArgs(producto, existencias[producto]));
        }
        return true;
    }

    protected virtual void OnStockBajo(StockBajoEventArgs e)
    {
        EventHandler<StockBajoEventArgs> manejador = StockBajo;
        if (manejador != null) manejador(this, e);
    }

    public List<string> Reporte()
    {
        List<string> nombres = new List<string>(existencias.Keys);
        nombres.Sort(StringComparer.Ordinal);
        List<string> lineas = new List<string>();
        foreach (string nombre in nombres) lineas.Add(nombre + ": " + existencias[nombre]);
        return lineas;
    }
}

class Program
{
    static void Main()
    {
        int minimo = int.Parse(Console.ReadLine());
        Inventario inventario = new Inventario(minimo);
        inventario.StockBajo += (sender, e) =>
            Console.WriteLine("Stock bajo: " + e.Producto + " (" + e.Existencia + ")");

        int p = int.Parse(Console.ReadLine());
        for (int i = 0; i < p; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            inventario.Agregar(partes[0], int.Parse(partes[1]));
        }

        int v = int.Parse(Console.ReadLine());
        for (int i = 0; i < v; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            if (!inventario.Vender(partes[0], int.Parse(partes[1])))
            {
                Console.WriteLine("Venta rechazada: " + partes[0]);
            }
        }

        Console.WriteLine("Inventario final:");
        foreach (string linea in inventario.Reporte()) Console.WriteLine(linea);
    }
}`,
        hints: [
          "¿Cuándo exactamente se dispara el evento: antes o después de descontar la existencia?",
          "Dispara sólo si la existencia queda estrictamente menor que el mínimo; igual al mínimo no alerta.",
          "El manejador usa `e.Producto` y `e.Existencia`; `Main` sólo imprime el rechazo cuando `Vender` devuelve `false`.",
        ],
        difficulty: "medium",
        xpReward: 32,
        structure: {
          classes: [
            {
              name: "StockBajoEventArgs",
              extends: "EventArgs",
              properties: [
                { name: "Producto", type: "string" },
                { name: "Existencia", type: "int" },
              ],
            },
            {
              name: "Inventario",
              methods: [
                { name: "Vender", paramCount: 2, returnType: "bool" },
                { name: "Agregar", paramCount: 2 },
              ],
              requiresConstructs: ["event", "EventHandler"],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "5\n3\nCuaderno 10\nLapiz 6\nRegla 4\n4\nCuaderno 3\nLapiz 2\nRegla 5\nCuaderno 4\n",
            expectedStdout:
              "Stock bajo: Lapiz (4)\nVenta rechazada: Regla\nStock bajo: Cuaderno (3)\nInventario final:\nCuaderno: 3\nLapiz: 4\nRegla: 4\n",
            description: "Alertas y un rechazo",
          },
          {
            visible: false,
            stdin: "2\n2\nGoma 3\nBorrador 2\n2\nGoma 1\nBorrador 2\n",
            expectedStdout: "Stock bajo: Borrador (0)\nInventario final:\nBorrador: 0\nGoma: 2\n",
            description: "Igual al mínimo no alerta",
          },
          {
            visible: false,
            stdin: "1\n1\nMarcador 1\n3\nMarcador 2\nMarcador 1\nMarcador 1\n",
            expectedStdout:
              "Venta rechazada: Marcador\nStock bajo: Marcador (0)\nVenta rechazada: Marcador\nInventario final:\nMarcador: 0\n",
            description: "Rechazos antes y después de agotar",
          },
        ],
      },
    },
  ],
});
