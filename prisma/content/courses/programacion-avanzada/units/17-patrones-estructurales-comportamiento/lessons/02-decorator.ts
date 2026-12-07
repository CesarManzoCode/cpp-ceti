import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "decorator",
  title: "Decorator: agregar capas",
  description:
    "Añade responsabilidades a un objeto envolviéndolo en otros que cumplen la misma interfaz, y combínalas en tiempo de ejecución.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Envolver en vez de heredar

En la cafetería un café puede llevar leche, canela, crema… Con herencia necesitarías \`CafeConLeche\`, \`CafeConLecheYCanela\`, \`CafeConCanelaYCrema\`: una clase por combinación.

**Decorator** propone capas:

- Todos (el café base y los extras) implementan \`IBebida\`.
- Un **decorador** guarda otra \`IBebida\` (la que envuelve) y le **suma** algo: \`Precio()\` = precio interior + 8.
- Como el decorador también es una \`IBebida\`, se puede volver a envolver.

\`\`\`csharp
IBebida pedido = new Leche(new Canela(new CafeAmericano()));
\`\`\`

El orden de las capas puede importar: cada una ve el resultado de la que envuelve.`,
    },
    {
      type: "code_example",
      code: `using System;

interface IBebida
{
    string Descripcion();
    int Precio();
}

class CafeAmericano : IBebida
{
    public string Descripcion() { return "Americano"; }
    public int Precio() { return 30; }
}

abstract class Extra : IBebida
{
    protected IBebida interior;

    protected Extra(IBebida interior) { this.interior = interior; }

    public abstract string Descripcion();
    public abstract int Precio();
}

class Leche : Extra
{
    public Leche(IBebida interior) : base(interior) { }
    public override string Descripcion() { return interior.Descripcion() + " + leche"; }
    public override int Precio() { return interior.Precio() + 8; }
}

class Canela : Extra
{
    public Canela(IBebida interior) : base(interior) { }
    public override string Descripcion() { return interior.Descripcion() + " + canela"; }
    public override int Precio() { return interior.Precio() + 5; }
}

class Program
{
    static void Main()
    {
        IBebida pedido = new CafeAmericano();
        pedido = new Leche(pedido);
        pedido = new Canela(pedido);
        pedido = new Leche(pedido);

        Console.WriteLine(pedido.Descripcion());
        Console.WriteLine(pedido.Precio());
    }
}`,
      explanation:
        "Cada capa delega en la anterior y agrega lo suyo: 30 + 8 + 5 + 8 = 51. Doble leche sale gratis en diseño: es la misma clase aplicada dos veces.",
      runnable: true,
      expectedOutput: `Americano + leche + canela + leche
51`,
    },
    {
      type: "quiz",
      question: "¿Qué ventaja tiene Decorator frente a crear la subclase `CafeConLecheYCanela`?",
      options: [
        "Es más rápido de ejecutar.",
        "Las combinaciones se arman en tiempo de ejecución sin crear una clase por cada una.",
        "Evita usar interfaces.",
        "Hace que el precio no pueda cambiar.",
      ],
      correctIndex: 1,
      explanation:
        "Con N extras hay muchísimas combinaciones; con decoradores basta una clase por extra.",
    },
    {
      type: "fill_blank",
      prompt: "Completa el decorador `Crema` (+10 pesos) siguiendo el ejemplo.",
      template: `class Crema : Extra
{
    public Crema(IBebida interior) : {{0}}(interior) { }
    public override int Precio() { return {{1}}.Precio() + 10; }
    public override string Descripcion() { return interior.Descripcion() + " + crema"; }
}`,
      blanks: [{ answer: "base" }, { answer: "interior" }],
      explanation:
        "El constructor entrega la bebida envuelta a la base; los métodos delegan en `interior` y agregan su parte.",
    },
    {
      type: "code_completion",
      prompt: "Ordena las líneas para que se imprima `Americano + canela + leche`.",
      lines: [
        "IBebida b = new CafeAmericano();",
        "b = new Canela(b);",
        "b = new Leche(b);",
        "Console.WriteLine(b.Descripcion());",
      ],
      explanation: "La capa que se aplica primero queda más adentro y su texto aparece antes.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Mensajes decorados

Implementa Decorator para los avisos de prefectura:

- \`interface IMensaje { string Texto(); }\`
- \`MensajeBase(texto)\`.
- \`abstract class Decorador : IMensaje\` con un campo \`protected IMensaje interior\` y \`public abstract string Texto();\`.
- Decoradores concretos (heredan de \`Decorador\`):

| Comando | Clase | Efecto sobre el texto interior |
| --- | --- | --- |
| \`MAYUS\` | \`Mayusculas\` | \`ToUpperInvariant()\` |
| \`FIRMA nombre\` | \`Firma\` | agrega \` -- nombre\` |
| \`CORCHETES\` | \`Corchetes\` | lo encierra en \`[\` y \`]\` |
| \`RECORTAR n\` | \`Recortado\` | si mide más de \`n\`, deja los primeros \`n\` caracteres y agrega \`...\` |

Aplica los decoradores **en el orden leído**: cada uno envuelve al resultado anterior.

**Entrada**: línea 1 el texto; línea 2 \`m\`; luego \`m\` comandos.

**Salida**: el \`Texto()\` final.

\`\`\`
HOLA GRUPO... -- Prefectura
\`\`\``,
        starterCode: `using System;

interface IMensaje
{
    string Texto();
}

class MensajeBase : IMensaje
{
    private string texto;
    public MensajeBase(string texto) { this.texto = texto; }
    public string Texto() { return texto; }
}

abstract class Decorador : IMensaje
{
    // TODO: campo interior, constructor y Texto abstracto
}

// TODO: Mayusculas, Firma, Corchetes y Recortado

class Program
{
    static void Main()
    {
        IMensaje mensaje = new MensajeBase(Console.ReadLine());
        int m = int.Parse(Console.ReadLine());
        for (int i = 0; i < m; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            // TODO: envuelve mensaje con el decorador que corresponde
        }
        Console.WriteLine(mensaje.Texto());
    }
}`,
        solutionCode: `using System;

interface IMensaje
{
    string Texto();
}

class MensajeBase : IMensaje
{
    private string texto;
    public MensajeBase(string texto) { this.texto = texto; }
    public string Texto() { return texto; }
}

abstract class Decorador : IMensaje
{
    protected IMensaje interior;

    protected Decorador(IMensaje interior) { this.interior = interior; }

    public abstract string Texto();
}

class Mayusculas : Decorador
{
    public Mayusculas(IMensaje interior) : base(interior) { }
    public override string Texto() { return interior.Texto().ToUpperInvariant(); }
}

class Firma : Decorador
{
    private string nombre;
    public Firma(IMensaje interior, string nombre) : base(interior) { this.nombre = nombre; }
    public override string Texto() { return interior.Texto() + " -- " + nombre; }
}

class Corchetes : Decorador
{
    public Corchetes(IMensaje interior) : base(interior) { }
    public override string Texto() { return "[" + interior.Texto() + "]"; }
}

class Recortado : Decorador
{
    private int limite;
    public Recortado(IMensaje interior, int limite) : base(interior) { this.limite = limite; }

    public override string Texto()
    {
        string texto = interior.Texto();
        if (texto.Length <= limite) return texto;
        return texto.Substring(0, limite) + "...";
    }
}

class Program
{
    static void Main()
    {
        IMensaje mensaje = new MensajeBase(Console.ReadLine());
        int m = int.Parse(Console.ReadLine());
        for (int i = 0; i < m; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            if (partes[0] == "MAYUS") mensaje = new Mayusculas(mensaje);
            else if (partes[0] == "FIRMA") mensaje = new Firma(mensaje, partes[1]);
            else if (partes[0] == "CORCHETES") mensaje = new Corchetes(mensaje);
            else mensaje = new Recortado(mensaje, int.Parse(partes[1]));
        }
        Console.WriteLine(mensaje.Texto());
    }
}`,
        hints: [
          "¿Qué tipo debe tener la variable `mensaje` para poder guardar tanto el mensaje base como cualquier decorador?",
          "Cada comando hace `mensaje = new Decorador(mensaje, ...)`: el nuevo envuelve al anterior.",
          "En `Recortado`, `Substring(0, limite)` sólo si el texto mide más que el límite.",
        ],
        difficulty: "medium",
        xpReward: 32,
        structure: {
          classes: [
            { name: "IMensaje", methods: [{ name: "Texto" }] },
            {
              name: "Decorador",
              abstract: true,
              extends: "IMensaje",
              stores: [{ type: "IMensaje" }],
              methods: [{ name: "Texto", abstract: true }],
            },
            { name: "Mayusculas", extends: "Decorador", methods: [{ name: "Texto", override: true }] },
            { name: "Firma", extends: "Decorador", methods: [{ name: "Texto", override: true }] },
            { name: "Corchetes", extends: "Decorador", methods: [{ name: "Texto", override: true }] },
            { name: "Recortado", extends: "Decorador", methods: [{ name: "Texto", override: true }] },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "Hola grupo 3B\n3\nRECORTAR 10\nMAYUS\nFIRMA Prefectura\n",
            expectedStdout: "HOLA GRUPO... -- Prefectura\n",
            description: "Recortar, mayúsculas y firma",
          },
          {
            visible: false,
            stdin: "ok\n2\nCORCHETES\nCORCHETES\n",
            expectedStdout: "[[ok]]\n",
            description: "El mismo decorador dos veces",
          },
          {
            visible: false,
            stdin: "Examen\n3\nFIRMA Ana\nRECORTAR 6\nCORCHETES\n",
            expectedStdout: "[Examen...]\n",
            description: "El recorte afecta a la firma",
          },
          {
            visible: false,
            stdin: "abc\n0\n",
            expectedStdout: "abc\n",
            description: "Sin decoradores",
          },
        ],
      },
    },
  ],
});
