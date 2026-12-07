import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "cancelacion",
  title: "Cancelar con CancellationToken",
  description:
    "Detén operaciones asíncronas de forma cooperativa con `CancellationTokenSource`, revisa el token en puntos seguros y maneja `OperationCanceledException`.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Pedir que algo se detenga

Una descarga larga, una búsqueda que ya no interesa… A veces hay que **detener** una tarea. En .NET la cancelación es **cooperativa**:

1. Quien manda crea un \`CancellationTokenSource\` (\`cts\`) y pasa \`cts.Token\` a la operación.
2. Para cancelar llama a \`cts.Cancel()\`.
3. La operación **revisa** el token en puntos seguros: \`token.ThrowIfCancellationRequested()\` lanza \`OperationCanceledException\` si ya se pidió cancelar.

\`\`\`csharp
foreach (int d in datos)
{
    token.ThrowIfCancellationRequested();
    await Task.Delay(1);
    suma += d;
}
\`\`\`

Nadie interrumpe el método a la mitad de un paso: se detiene **en la siguiente revisión**. Quien espera la tarea atrapa \`OperationCanceledException\`.

Para que la salida sea reproducible, en estos ejercicios la cancelación se dispara por una **condición de los datos** (un límite superado), no por un reloj.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Threading;
using System.Threading.Tasks;

class Program
{
    static async Task<int> ProcesarAsync(int[] datos, CancellationToken token)
    {
        int suma = 0;
        foreach (int d in datos)
        {
            token.ThrowIfCancellationRequested();
            await Task.Delay(1);
            suma += d;
        }
        return suma;
    }

    static async Task EjecutarAsync()
    {
        CancellationTokenSource normal = new CancellationTokenSource();
        Console.WriteLine(await ProcesarAsync(new int[] { 10, 20 }, normal.Token));

        CancellationTokenSource cancelado = new CancellationTokenSource();
        cancelado.Cancel();
        try
        {
            await ProcesarAsync(new int[] { 1, 2 }, cancelado.Token);
            Console.WriteLine("No debería verse");
        }
        catch (OperationCanceledException)
        {
            Console.WriteLine("Proceso cancelado");
        }
    }

    static void Main()
    {
        EjecutarAsync().GetAwaiter().GetResult();
    }
}`,
      explanation:
        "La segunda llamada recibe un token ya cancelado: la primera revisión lanza la excepción y el `catch` la atiende.",
      runnable: true,
      expectedOutput: `30
Proceso cancelado`,
    },
    {
      type: "quiz",
      question: "Se llama a `cts.Cancel()` mientras la operación está a la mitad de `Task.Delay`. ¿Qué pasa?",
      options: [
        "El método se detiene en ese instante, sin terminar el paso.",
        "Nada inmediato: el método se detiene la próxima vez que revise el token.",
        "Se lanza la excepción en el hilo que llamó a `Cancel`.",
        "La tarea se reinicia desde el principio.",
      ],
      correctIndex: 1,
      explanation:
        "La cancelación es cooperativa: sólo tiene efecto donde el código consulta el token.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada pieza con su papel.",
      pairs: [
        { left: "CancellationTokenSource", right: "Quien decide cancelar" },
        { left: "CancellationToken", right: "Lo que recibe la operación" },
        { left: "ThrowIfCancellationRequested", right: "Punto de revisión" },
        { left: "OperationCanceledException", right: "Aviso de que se canceló" },
      ],
      explanation: "La fuente emite tokens; la operación los revisa y lanza la excepción.",
    },
    {
      type: "fill_blank",
      prompt: "Completa: crea la fuente, pasa su token y cancela.",
      template: `CancellationTokenSource cts = new {{0}}();
Task<int> tarea = ContarAsync(datos, cts.{{1}});
cts.{{2}}();`,
      blanks: [
        { answer: "CancellationTokenSource" },
        { answer: "Token" },
        { answer: "Cancel" },
      ],
      explanation: "La fuente reparte `Token` y controla `Cancel()`.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Descargas con límite de datos

\`Descargador\` tiene la propiedad \`Descargados\` y:

\`\`\`csharp
public async Task<int> DescargarAsync(List<Archivo> archivos, Action<int> progreso, CancellationToken token)
\`\`\`

Para **cada** archivo, en orden:

1. \`token.ThrowIfCancellationRequested()\` (la cancelación se revisa **antes** de cada archivo);
2. \`await Task.Delay(1)\`;
3. suma su tamaño al acumulado, imprime \`Descargado: nombre (t MB)\` y aumenta \`Descargados\`;
4. llama a \`progreso(acumulado)\`.

Devuelve el acumulado. En \`Main\`, el callback de progreso llama a \`cts.Cancel()\` cuando el acumulado **supera** el límite.

Al final imprime \`Completo: T MB\`, o, si se canceló, \`Cancelado tras N archivo(s): límite de L MB superado\`.

Ojo: si el límite se supera con el **último** archivo, ya no hay revisión pendiente y la descarga termina completa.

**Entrada**: línea 1 límite \`L\`; línea 2 \`n\`; luego \`n\` líneas \`nombre tamaño\`.

**Salida** (ejemplo)

\`\`\`
Descargado: a.pdf (40 MB)
Descargado: b.zip (50 MB)
Descargado: c.mp4 (30 MB)
Cancelado tras 3 archivo(s): límite de 100 MB superado
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

class Archivo
{
    public string Nombre { get; private set; }
    public int Tamano { get; private set; }

    public Archivo(string nombre, int tamano)
    {
        Nombre = nombre;
        Tamano = tamano;
    }
}

class Descargador
{
    public int Descargados { get; private set; }

    // TODO: DescargarAsync
}

class Program
{
    static async Task EjecutarAsync()
    {
        int limite = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        List<Archivo> archivos = new List<Archivo>();
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            archivos.Add(new Archivo(partes[0], int.Parse(partes[1])));
        }
        // TODO: fuente de cancelación, callback de progreso y manejo de la excepción
    }

    static void Main()
    {
        EjecutarAsync().GetAwaiter().GetResult();
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

class Archivo
{
    public string Nombre { get; private set; }
    public int Tamano { get; private set; }

    public Archivo(string nombre, int tamano)
    {
        Nombre = nombre;
        Tamano = tamano;
    }
}

class Descargador
{
    public int Descargados { get; private set; }

    public async Task<int> DescargarAsync(List<Archivo> archivos, Action<int> progreso, CancellationToken token)
    {
        int acumulado = 0;
        foreach (Archivo archivo in archivos)
        {
            token.ThrowIfCancellationRequested();
            await Task.Delay(1);
            acumulado += archivo.Tamano;
            Console.WriteLine("Descargado: " + archivo.Nombre + " (" + archivo.Tamano + " MB)");
            Descargados++;
            progreso(acumulado);
        }
        return acumulado;
    }
}

class Program
{
    static async Task EjecutarAsync()
    {
        int limite = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        List<Archivo> archivos = new List<Archivo>();
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            archivos.Add(new Archivo(partes[0], int.Parse(partes[1])));
        }

        CancellationTokenSource cts = new CancellationTokenSource();
        Descargador descargador = new Descargador();
        try
        {
            int total = await descargador.DescargarAsync(archivos, acumulado =>
            {
                if (acumulado > limite) cts.Cancel();
            }, cts.Token);
            Console.WriteLine("Completo: " + total + " MB");
        }
        catch (OperationCanceledException)
        {
            Console.WriteLine("Cancelado tras " + descargador.Descargados
                + " archivo(s): límite de " + limite + " MB superado");
        }
    }

    static void Main()
    {
        EjecutarAsync().GetAwaiter().GetResult();
    }
}`,
        hints: [
          "¿Quién conoce el límite: el descargador o el programa principal? Ahí debe vivir la decisión de cancelar.",
          "El callback es una lambda `acumulado => { if (acumulado > limite) cts.Cancel(); }`.",
          "Envuelve el `await` en `try` y atrapa `OperationCanceledException`; `Descargados` te dice cuántos alcanzaron a bajar.",
        ],
        difficulty: "hard",
        xpReward: 35,
        structure: {
          classes: [
            {
              name: "Descargador",
              methods: [{ name: "DescargarAsync", paramCount: 3 }],
              requiresConstructs: ["ThrowIfCancellationRequested", "await"],
            },
            {
              name: "Program",
              requiresConstructs: ["CancellationTokenSource", "Cancel", "OperationCanceledException"],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "100\n4\na.pdf 40\nb.zip 50\nc.mp4 30\nd.txt 10\n",
            expectedStdout:
              "Descargado: a.pdf (40 MB)\nDescargado: b.zip (50 MB)\nDescargado: c.mp4 (30 MB)\nCancelado tras 3 archivo(s): límite de 100 MB superado\n",
            description: "Se supera el límite antes del último",
          },
          {
            visible: false,
            stdin: "50\n2\nx 10\ny 20\n",
            expectedStdout: "Descargado: x (10 MB)\nDescargado: y (20 MB)\nCompleto: 30 MB\n",
            description: "Sin superar el límite",
          },
          {
            visible: false,
            stdin: "5\n2\nuno 8\ndos 1\n",
            expectedStdout: "Descargado: uno (8 MB)\nCancelado tras 1 archivo(s): límite de 5 MB superado\n",
            description: "El primero ya supera",
          },
          {
            visible: false,
            stdin: "10\n2\np 5\nq 6\n",
            expectedStdout: "Descargado: p (5 MB)\nDescargado: q (6 MB)\nCompleto: 11 MB\n",
            description: "Se supera con el último: ya no hay revisión",
          },
        ],
      },
    },
  ],
});
