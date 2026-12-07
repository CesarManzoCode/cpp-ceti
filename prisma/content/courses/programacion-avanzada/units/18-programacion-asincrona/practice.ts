import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "pa2-async-promedios",
    title: "Promedios del grupo en paralelo",
    description:
      "Calcula el promedio de cada alumno con un método asíncrono, espéralos juntos y conserva el orden de la lista.",
    prompt: `## Promedios del grupo en paralelo

Implementa:

\`\`\`csharp
static async Task<double> PromedioAsync(int[] calificaciones)
\`\`\`

que simula la consulta con \`await Task.Delay(calificaciones.Length * 5)\` y devuelve el promedio.

Lanza una tarea por alumno, espéralas con \`Task.WhenAll\` e imprime, en el **orden de entrada**, \`nombre: promedio\`. Al final \`Grupo: x\`, el promedio de los promedios. Todos los números con \`F2\` e \`InvariantCulture\`.

**Entrada**: línea 1 \`n\` (al menos 1); luego \`n\` líneas \`nombre c1 c2 ...\` (al menos una calificación).

**Salida** (ejemplo)

\`\`\`
Ana: 90.00
Beto: 72.50
Caro: 60.00
Grupo: 74.17
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Threading.Tasks;

class Program
{
    static async Task<double> PromedioAsync(int[] calificaciones)
    {
        await Task.Delay(calificaciones.Length * 5);
        // TODO
        return 0;
    }

    static async Task EjecutarAsync()
    {
        int n = int.Parse(Console.ReadLine());
        // TODO: lanza, espera con WhenAll e imprime
    }

    static void Main()
    {
        EjecutarAsync().GetAwaiter().GetResult();
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Threading.Tasks;

class Program
{
    static async Task<double> PromedioAsync(int[] calificaciones)
    {
        await Task.Delay(calificaciones.Length * 5);
        int suma = 0;
        foreach (int c in calificaciones) suma += c;
        return (double)suma / calificaciones.Length;
    }

    static async Task EjecutarAsync()
    {
        int n = int.Parse(Console.ReadLine());
        List<string> nombres = new List<string>();
        List<Task<double>> tareas = new List<Task<double>>();
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            nombres.Add(partes[0]);
            int[] calificaciones = new int[partes.Length - 1];
            for (int j = 1; j < partes.Length; j++) calificaciones[j - 1] = int.Parse(partes[j]);
            tareas.Add(PromedioAsync(calificaciones));
        }

        double[] promedios = await Task.WhenAll(tareas);

        double suma = 0;
        for (int i = 0; i < n; i++)
        {
            Console.WriteLine(nombres[i] + ": " + promedios[i].ToString("F2", CultureInfo.InvariantCulture));
            suma += promedios[i];
        }
        Console.WriteLine("Grupo: " + (suma / n).ToString("F2", CultureInfo.InvariantCulture));
    }

    static void Main()
    {
        EjecutarAsync().GetAwaiter().GetResult();
    }
}`,
    hints: [
      "¿Qué alumno termina primero si su demora depende de cuántas calificaciones tiene? ¿Importa para la salida?",
      "Convierte a `double` antes de dividir: `(double)suma / calificaciones.Length`.",
      "Suma los promedios sin redondear y redondea sólo al imprimir.",
    ],
    difficulty: "easy",
    xpReward: 25,
    structure: {
      classes: [
        {
          name: "Program",
          methods: [{ name: "PromedioAsync", paramCount: 1 }],
          requiresConstructs: ["WhenAll", "await"],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "3\nAna 90 80 100\nBeto 70 75\nCaro 60\n",
        expectedStdout: "Ana: 90.00\nBeto: 72.50\nCaro: 60.00\nGrupo: 74.17\n",
        description: "Tres alumnos",
      },
      {
        visible: false,
        stdin: "1\nZoe 85 86\n",
        expectedStdout: "Zoe: 85.50\nGrupo: 85.50\n",
        description: "Un alumno",
      },
      {
        visible: false,
        stdin: "2\nA 100\nB 0 0 1\n",
        expectedStdout: "A: 100.00\nB: 0.33\nGrupo: 50.17\n",
        description: "Promedios periódicos",
      },
    ],
  },
  {
    slug: "pa2-async-reintentos",
    title: "Consultas con reintentos",
    description:
      "Reintenta operaciones asíncronas que fallan con `TimeoutException` usando un método genérico que recibe la operación como delegado.",
    prompt: `## Consultas con reintentos

Los servicios del plantel a veces no responden. \`ServicioSimulado(nombre, fallas)\` ya está en el código: su \`ConsultarAsync()\` lanza \`TimeoutException\` las primeras \`fallas\` veces y después devuelve \`"OK"\`.

Implementa:

\`\`\`csharp
static async Task<int> ConReintentosAsync(Func<Task<string>> operacion, int maximo)
\`\`\`

que intenta hasta \`maximo\` veces y devuelve el **número de intento** que tuvo éxito, o \`0\` si todos fallaron. Sólo atrapa \`TimeoutException\`.

Por cada servicio imprime \`nombre: OK en intento k\` o \`nombre: FALLÓ tras m intento(s)\`.

**Entrada**: línea 1 \`maximo\`; línea 2 \`n\`; luego \`n\` líneas \`nombre fallas\`.

**Salida** (ejemplo)

\`\`\`
Biblioteca: OK en intento 1
ControlEscolar: OK en intento 3
Cafeteria: FALLÓ tras 3 intento(s)
\`\`\``,
    starterCode: `using System;
using System.Threading.Tasks;

class ServicioSimulado
{
    public string Nombre { get; private set; }
    private int fallas;
    private int llamadas = 0;

    public ServicioSimulado(string nombre, int fallas)
    {
        Nombre = nombre;
        this.fallas = fallas;
    }

    public async Task<string> ConsultarAsync()
    {
        await Task.Delay(1);
        llamadas++;
        if (llamadas <= fallas) throw new TimeoutException("sin respuesta");
        return "OK";
    }
}

class Program
{
    static async Task<int> ConReintentosAsync(Func<Task<string>> operacion, int maximo)
    {
        // TODO
        return 0;
    }

    static async Task EjecutarAsync()
    {
        int maximo = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        // TODO
    }

    static void Main()
    {
        EjecutarAsync().GetAwaiter().GetResult();
    }
}`,
    solutionCode: `using System;
using System.Threading.Tasks;

class ServicioSimulado
{
    public string Nombre { get; private set; }
    private int fallas;
    private int llamadas = 0;

    public ServicioSimulado(string nombre, int fallas)
    {
        Nombre = nombre;
        this.fallas = fallas;
    }

    public async Task<string> ConsultarAsync()
    {
        await Task.Delay(1);
        llamadas++;
        if (llamadas <= fallas) throw new TimeoutException("sin respuesta");
        return "OK";
    }
}

class Program
{
    static async Task<int> ConReintentosAsync(Func<Task<string>> operacion, int maximo)
    {
        for (int intento = 1; intento <= maximo; intento++)
        {
            try
            {
                await operacion();
                return intento;
            }
            catch (TimeoutException)
            {
                // se intenta de nuevo
            }
        }
        return 0;
    }

    static async Task EjecutarAsync()
    {
        int maximo = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            ServicioSimulado servicio = new ServicioSimulado(partes[0], int.Parse(partes[1]));
            int exito = await ConReintentosAsync(() => servicio.ConsultarAsync(), maximo);
            if (exito > 0) Console.WriteLine(servicio.Nombre + ": OK en intento " + exito);
            else Console.WriteLine(servicio.Nombre + ": FALLÓ tras " + maximo + " intento(s)");
        }
    }

    static void Main()
    {
        EjecutarAsync().GetAwaiter().GetResult();
    }
}`,
    hints: [
      "¿Por qué el método recibe un `Func<Task<string>>` y no directamente un `Task<string>`?",
      "Una tarea ya creada no se puede repetir: cada intento debe llamar a `operacion()` para crear una nueva.",
      "Si `await operacion()` lanza `TimeoutException`, el `catch` deja que el ciclo pase al siguiente intento.",
    ],
    difficulty: "medium",
    xpReward: 30,
    structure: {
      classes: [
        {
          name: "Program",
          methods: [{ name: "ConReintentosAsync", paramCount: 2, returnType: "Task<int>" }],
          requiresConstructs: ["TimeoutException", "await"],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "3\n3\nBiblioteca 0\nControlEscolar 2\nCafeteria 5\n",
        expectedStdout:
          "Biblioteca: OK en intento 1\nControlEscolar: OK en intento 3\nCafeteria: FALLÓ tras 3 intento(s)\n",
        description: "Éxito inmediato, tardío y fallo",
      },
      {
        visible: false,
        stdin: "1\n2\nA 0\nB 1\n",
        expectedStdout: "A: OK en intento 1\nB: FALLÓ tras 1 intento(s)\n",
        description: "Un solo intento permitido",
      },
      {
        visible: false,
        stdin: "5\n1\nX 4\n",
        expectedStdout: "X: OK en intento 5\n",
        description: "Éxito en el último intento",
      },
    ],
  },
  {
    slug: "pa2-async-cancelar-busqueda",
    title: "Búsqueda cancelable de matrícula",
    description:
      "Recorre grupos de forma asíncrona y permite que el usuario cancele la búsqueda con un token.",
    prompt: `## Búsqueda cancelable de matrícula

Implementa en \`Buscador\`:

\`\`\`csharp
public async Task<string> BuscarAsync(List<Grupo> grupos, string matricula,
    Action<int> alRevisar, CancellationToken token)
\`\`\`

Para cada grupo, en orden:

1. \`token.ThrowIfCancellationRequested()\`;
2. \`await Task.Delay(1)\` e imprime \`Revisando nombre\`;
3. si el grupo contiene la matrícula, devuelve su nombre **de inmediato**;
4. si no, llama a \`alRevisar(revisados)\` con cuántos grupos lleva revisados.

Si ninguno la contiene devuelve \`""\`.

En \`Main\`, el usuario "presiona cancelar" después de revisar \`k\` grupos: el callback llama a \`cts.Cancel()\` cuando \`revisados == k\` (\`k = 0\` significa nunca).

**Salida final**: \`Encontrado en nombre\`, \`No encontrado\` o \`Búsqueda cancelada tras k grupo(s)\`.

**Entrada**: línea 1 matrícula; línea 2 \`k\`; línea 3 \`n\`; luego \`n\` líneas \`grupo m1 m2 ...\`.

**Salida** (ejemplo)

\`\`\`
Revisando 3A
Revisando 3B
Encontrado en 3B
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

class Grupo
{
    public string Nombre { get; private set; }
    public List<string> Matriculas { get; private set; }

    public Grupo(string nombre, List<string> matriculas)
    {
        Nombre = nombre;
        Matriculas = matriculas;
    }
}

class Buscador
{
    // TODO: BuscarAsync
}

class Program
{
    static async Task EjecutarAsync()
    {
        string matricula = Console.ReadLine().Trim();
        int k = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        List<Grupo> grupos = new List<Grupo>();
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            List<string> matriculas = new List<string>();
            for (int j = 1; j < partes.Length; j++) matriculas.Add(partes[j]);
            grupos.Add(new Grupo(partes[0], matriculas));
        }
        // TODO: token, callback, búsqueda y mensajes finales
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

class Grupo
{
    public string Nombre { get; private set; }
    public List<string> Matriculas { get; private set; }

    public Grupo(string nombre, List<string> matriculas)
    {
        Nombre = nombre;
        Matriculas = matriculas;
    }
}

class Buscador
{
    public async Task<string> BuscarAsync(List<Grupo> grupos, string matricula,
        Action<int> alRevisar, CancellationToken token)
    {
        int revisados = 0;
        foreach (Grupo grupo in grupos)
        {
            token.ThrowIfCancellationRequested();
            await Task.Delay(1);
            Console.WriteLine("Revisando " + grupo.Nombre);
            if (grupo.Matriculas.Contains(matricula)) return grupo.Nombre;
            revisados++;
            alRevisar(revisados);
        }
        return "";
    }
}

class Program
{
    static async Task EjecutarAsync()
    {
        string matricula = Console.ReadLine().Trim();
        int k = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        List<Grupo> grupos = new List<Grupo>();
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            List<string> matriculas = new List<string>();
            for (int j = 1; j < partes.Length; j++) matriculas.Add(partes[j]);
            grupos.Add(new Grupo(partes[0], matriculas));
        }

        CancellationTokenSource cts = new CancellationTokenSource();
        int vistos = 0;
        try
        {
            string encontrado = await new Buscador().BuscarAsync(grupos, matricula, revisados =>
            {
                vistos = revisados;
                if (revisados == k) cts.Cancel();
            }, cts.Token);

            if (encontrado == "") Console.WriteLine("No encontrado");
            else Console.WriteLine("Encontrado en " + encontrado);
        }
        catch (OperationCanceledException)
        {
            Console.WriteLine("Búsqueda cancelada tras " + vistos + " grupo(s)");
        }
    }

    static void Main()
    {
        EjecutarAsync().GetAwaiter().GetResult();
    }
}`,
    hints: [
      "¿En qué momento se nota la cancelación: cuando se llama a `Cancel` o en la siguiente revisión del token?",
      "Si la matrícula está en el grupo `k`, se devuelve antes de llamar al callback, así que gana el hallazgo.",
      "Guarda en una variable de `EjecutarAsync` cuántos grupos se revisaron; la lambda puede modificarla (closure).",
    ],
    difficulty: "hard",
    xpReward: 32,
    structure: {
      classes: [
        {
          name: "Buscador",
          methods: [{ name: "BuscarAsync", paramCount: 4 }],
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
        stdin: "2410\n0\n3\n3A 2401 2402\n3B 2410 2411\n3C 2420\n",
        expectedStdout: "Revisando 3A\nRevisando 3B\nEncontrado en 3B\n",
        description: "Encontrado sin cancelar",
      },
      {
        visible: false,
        stdin: "2420\n2\n3\n3A 2401\n3B 2410\n3C 2420\n",
        expectedStdout: "Revisando 3A\nRevisando 3B\nBúsqueda cancelada tras 2 grupo(s)\n",
        description: "Cancelada antes de llegar",
      },
      {
        visible: false,
        stdin: "9999\n0\n2\n1A 1\n1B 2\n",
        expectedStdout: "Revisando 1A\nRevisando 1B\nNo encontrado\n",
        description: "No está en ningún grupo",
      },
      {
        visible: false,
        stdin: "2410\n2\n3\n3A 1\n3B 2410\n3C 2\n",
        expectedStdout: "Revisando 3A\nRevisando 3B\nEncontrado en 3B\n",
        description: "El hallazgo gana a la cancelación",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
