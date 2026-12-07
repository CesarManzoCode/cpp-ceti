import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "async-await",
  title: "async y await",
  description:
    "Escribe métodos asíncronos que esperan sin bloquear, devuelven `Task<T>` y se leen como código secuencial.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Esperar sin congelar

Consultar un servidor o leer un archivo tarda. Con \`Result\` el hilo se queda **bloqueado** esperando. Con \`await\` el método se **suspende**, el hilo queda libre para otra cosa y la ejecución sigue cuando llega el resultado.

\`\`\`csharp
static async Task<int> DescargarAsync(string materia)
{
    await Task.Delay(10);          // simula la red
    return materia.Length * 10;
}
\`\`\`

- Un método \`async\` devuelve \`Task\` (sin valor) o \`Task<T>\`; \`return\` entrega directamente el \`T\`.
- Por convención su nombre termina en \`Async\`.
- \`await\` sólo se usa dentro de un método \`async\`.
- Evita \`async void\` (salvo en manejadores de eventos): nadie puede esperarlo ni atrapar sus errores.

En este curso \`Main\` no es \`async\`: arranca con \`EjecutarAsync().GetAwaiter().GetResult();\` y desde ahí todo es \`await\`.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Threading.Tasks;

class Program
{
    static async Task<int> DescargarCalificacionAsync(string materia)
    {
        await Task.Delay(10);
        return materia.Length * 10;
    }

    static async Task EjecutarAsync()
    {
        Console.WriteLine("Consultando...");
        int mate = await DescargarCalificacionAsync("Mate");
        Console.WriteLine("Mate: " + mate);
        int fisica = await DescargarCalificacionAsync("Física");
        Console.WriteLine("Física: " + fisica);
        Console.WriteLine("Fin");
    }

    static void Main()
    {
        EjecutarAsync().GetAwaiter().GetResult();
    }
}`,
      explanation:
        "Cada `await` espera su resultado antes de pasar a la siguiente línea, así que el orden de la salida es el del código.",
      runnable: true,
      expectedOutput: `Consultando...
Mate: 40
Física: 60
Fin`,
    },
    {
      type: "quiz",
      question: "¿Qué hace `await` cuando la tarea todavía no termina?",
      options: [
        "Bloquea el hilo hasta que termine, igual que `Result`.",
        "Suspende el método, libera el hilo y continúa en la línea siguiente cuando la tarea termina.",
        "Cancela la tarea.",
        "Ignora la tarea y sigue sin su resultado.",
      ],
      correctIndex: 1,
      explanation:
        "Esa es la diferencia con `Result`: el método se reanuda después, pero el hilo no se queda parado.",
    },
    {
      type: "quiz",
      question: "¿Qué tipo de retorno debe declarar un método `async` que entrega un `string`?",
      options: ["`string`", "`async string`", "`Task<string>`", "`void`"],
      correctIndex: 2,
      explanation:
        "El método devuelve la promesa (`Task<string>`); el `return` de adentro entrega el `string`.",
    },
    {
      type: "fill_blank",
      prompt: "Completa un método asíncrono que simula una consulta y devuelve 3.",
      template: `static {{0}} Task<int> ContarAsync()
{
    {{1}} Task.Delay(5);
    return 3;
}`,
      blanks: [{ answer: "async" }, { answer: "await" }],
      explanation: "`async` habilita `await` dentro del método.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Almacén de laboratorio asíncrono

\`Almacen\` guarda existencias en un \`Dictionary<string, int>\` y ofrece:

\`\`\`csharp
public async Task<string> SurtirAsync(string clave, int cantidad)
\`\`\`

Simula la consulta con \`await Task.Delay(1)\` y devuelve:

- \`clave: NO EXISTE\` si la clave no está;
- \`clave: SURTIDO\` si hay suficiente (y **descuenta** la cantidad);
- \`clave: INSUFICIENTE (hay x)\` si no alcanza (no descuenta).

Procesa las solicitudes **en orden**, esperando cada una antes de la siguiente, e imprime cada respuesta.

**Entrada**: línea 1 \`k\`; \`k\` líneas \`clave existencia\`; luego \`m\` y \`m\` líneas \`clave cantidad\`.

**Salida** (ejemplo)

\`\`\`
A1: SURTIDO
B2: INSUFICIENTE (hay 1)
A1: INSUFICIENTE (hay 2)
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;
using System.Threading.Tasks;

class Almacen
{
    private Dictionary<string, int> existencias = new Dictionary<string, int>();

    public void Agregar(string clave, int cantidad) { existencias[clave] = cantidad; }

    // TODO: SurtirAsync
}

class Program
{
    static async Task EjecutarAsync()
    {
        Almacen almacen = new Almacen();
        // TODO: lee existencias y solicitudes; espera cada respuesta e imprímela
    }

    static void Main()
    {
        EjecutarAsync().GetAwaiter().GetResult();
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Threading.Tasks;

class Almacen
{
    private Dictionary<string, int> existencias = new Dictionary<string, int>();

    public void Agregar(string clave, int cantidad) { existencias[clave] = cantidad; }

    public async Task<string> SurtirAsync(string clave, int cantidad)
    {
        await Task.Delay(1);
        if (!existencias.ContainsKey(clave)) return clave + ": NO EXISTE";
        if (existencias[clave] < cantidad)
        {
            return clave + ": INSUFICIENTE (hay " + existencias[clave] + ")";
        }
        existencias[clave] -= cantidad;
        return clave + ": SURTIDO";
    }
}

class Program
{
    static async Task EjecutarAsync()
    {
        Almacen almacen = new Almacen();
        int k = int.Parse(Console.ReadLine());
        for (int i = 0; i < k; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            almacen.Agregar(partes[0], int.Parse(partes[1]));
        }

        int m = int.Parse(Console.ReadLine());
        for (int i = 0; i < m; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            string respuesta = await almacen.SurtirAsync(partes[0], int.Parse(partes[1]));
            Console.WriteLine(respuesta);
        }
    }

    static void Main()
    {
        EjecutarAsync().GetAwaiter().GetResult();
    }
}`,
        hints: [
          "¿Qué tipo devuelve `SurtirAsync` y qué tipo tiene la variable que recibe el `await`?",
          "Revisa primero si la clave existe; después, si alcanza.",
          "Sólo descuenta cuando la respuesta es `SURTIDO`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        structure: {
          classes: [
            {
              name: "Almacen",
              methods: [{ name: "SurtirAsync", paramCount: 2 }],
              requiresConstructs: ["async", "await"],
            },
            { name: "Program", requiresConstructs: ["await"] },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "2\nA1 5\nB2 1\n3\nA1 3\nB2 2\nA1 3\n",
            expectedStdout: "A1: SURTIDO\nB2: INSUFICIENTE (hay 1)\nA1: INSUFICIENTE (hay 2)\n",
            description: "Existencias que se agotan",
          },
          {
            visible: false,
            stdin: "1\nX 0\n2\nX 1\nY 1\n",
            expectedStdout: "X: INSUFICIENTE (hay 0)\nY: NO EXISTE\n",
            description: "Sin existencia y clave desconocida",
          },
          {
            visible: false,
            stdin: "1\nP 10\n2\nP 10\nP 1\n",
            expectedStdout: "P: SURTIDO\nP: INSUFICIENTE (hay 0)\n",
            description: "Surtir exactamente todo",
          },
        ],
      },
    },
  ],
});
