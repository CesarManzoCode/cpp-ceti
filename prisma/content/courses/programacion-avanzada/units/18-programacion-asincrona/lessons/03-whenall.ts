import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "whenall",
  title: "Varias tareas a la vez con Task.WhenAll",
  description:
    "Lanza varias operaciones asíncronas juntas, espéralas con `Task.WhenAll` y recibe los resultados en el orden en que las pediste.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Pedir todo y esperar una sola vez

Si haces \`await\` a cada consulta en secuencia, el tiempo total es la **suma** de todas. Si son independientes, lánzalas primero y espera después:

\`\`\`csharp
Task<int> a = PrecioAsync("Torta", 30);   // empieza ya
Task<int> b = PrecioAsync("Agua", 10);    // empieza ya
int[] precios = await Task.WhenAll(a, b); // tiempo ≈ la más lenta
\`\`\`

- Llamar a un método \`async\` **inicia** la operación; no hace falta \`await\` en ese momento.
- \`Task.WhenAll\` devuelve un \`Task<T[]>\` que termina cuando **todas** terminan.
- El arreglo de resultados respeta el **orden en que pasaste las tareas**, no el orden en que terminaron. Eso hace la salida predecible.
- También acepta una lista: \`await Task.WhenAll(listaDeTareas)\`.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Linq;
using System.Threading.Tasks;

class Program
{
    static async Task<int> PrecioAsync(string producto, int demora)
    {
        await Task.Delay(demora);
        return producto.Length * 5;
    }

    static async Task EjecutarAsync()
    {
        Task<int> torta = PrecioAsync("Torta", 30);
        Task<int> agua = PrecioAsync("Agua", 10);
        Task<int> fruta = PrecioAsync("Fruta", 20);

        int[] precios = await Task.WhenAll(torta, agua, fruta);
        Console.WriteLine(string.Join(", ", precios));
        Console.WriteLine("Total: " + precios.Sum());
    }

    static void Main()
    {
        EjecutarAsync().GetAwaiter().GetResult();
    }
}`,
      explanation:
        "El agua termina primero, pero en el arreglo ocupa la posición en que se pasó: segunda. El tiempo total ronda los 30 ms, no 60.",
      runnable: true,
      expectedOutput: `25, 20, 25
Total: 70`,
    },
    {
      type: "quiz",
      question:
        "Tres tareas tardan 30, 10 y 20 ms y se pasan en ese orden a `Task.WhenAll`. ¿En qué orden quedan sus resultados?",
      options: [
        "10, 20, 30: por tiempo de término.",
        "En el orden en que se pasaron: la de 30, la de 10, la de 20.",
        "En orden aleatorio.",
        "Sólo se guarda el de la más lenta.",
      ],
      correctIndex: 1,
      explanation:
        "`WhenAll` asocia cada resultado con la posición de su tarea.",
    },
    {
      type: "quiz",
      question: "¿Cuánto tarda, aproximadamente, `await Task.WhenAll(...)` con tareas de 30, 10 y 20 ms?",
      options: ["10 ms", "30 ms", "60 ms", "20 ms"],
      correctIndex: 1,
      explanation: "Corren al mismo tiempo; se espera a la más lenta.",
      feedbackPerOption: [
        "Eso es lo que tarda la más rápida, pero hay que esperar a todas.",
        "Correcto: el total lo marca la más lenta.",
        "Eso tardaría si se esperaran una por una.",
        "Ésa es la de en medio.",
      ],
    },
    {
      type: "fill_blank",
      prompt: "Espera todas las tareas de la lista y guarda sus resultados.",
      template: `List<Task<int>> tareas = new List<Task<int>>();
foreach (string grupo in grupos) tareas.Add(ContarAlumnosAsync(grupo));
int[] resultados = {{0}} Task.{{1}}(tareas);`,
      blanks: [{ answer: "await" }, { answer: "WhenAll" }],
      explanation: "`WhenAll` combina las tareas; `await` espera a que todas terminen.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Corte de caja de sucursales

Cada sucursal de la cooperativa reporta sus ventas con distinta demora. Implementa:

\`\`\`csharp
static async Task<int> TotalSucursalAsync(int demora, int[] ventas)
\`\`\`

que espera \`Task.Delay(demora)\` y devuelve la suma de las ventas (0 si no hay).

Lanza **todas** las sucursales y espéralas juntas con \`Task.WhenAll\`. Imprime en el **orden de entrada** \`nombre: total\`, luego \`Global: suma\` y \`Mejor: nombre\` (la de mayor total; si empatan, la primera).

**Entrada**: línea 1 \`n\` (al menos 1); luego \`n\` líneas \`nombre demora v1 v2 ...\` (puede no haber ventas).

**Salida** (ejemplo)

\`\`\`
Centro: 350
Tonala: 300
Colomos: 150
Global: 800
Mejor: Centro
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;
using System.Threading.Tasks;

class Program
{
    static async Task<int> TotalSucursalAsync(int demora, int[] ventas)
    {
        // TODO
        await Task.Delay(demora);
        return 0;
    }

    static async Task EjecutarAsync()
    {
        int n = int.Parse(Console.ReadLine());
        List<string> nombres = new List<string>();
        List<Task<int>> tareas = new List<Task<int>>();
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            // TODO: arma el arreglo de ventas y lanza la tarea
        }
        // TODO: espera todas e imprime
    }

    static void Main()
    {
        EjecutarAsync().GetAwaiter().GetResult();
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Threading.Tasks;

class Program
{
    static async Task<int> TotalSucursalAsync(int demora, int[] ventas)
    {
        await Task.Delay(demora);
        int suma = 0;
        foreach (int v in ventas) suma += v;
        return suma;
    }

    static async Task EjecutarAsync()
    {
        int n = int.Parse(Console.ReadLine());
        List<string> nombres = new List<string>();
        List<Task<int>> tareas = new List<Task<int>>();
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            nombres.Add(partes[0]);
            int demora = int.Parse(partes[1]);
            int[] ventas = new int[partes.Length - 2];
            for (int j = 2; j < partes.Length; j++) ventas[j - 2] = int.Parse(partes[j]);
            tareas.Add(TotalSucursalAsync(demora, ventas));
        }

        int[] totales = await Task.WhenAll(tareas);

        int global = 0;
        int mejor = 0;
        for (int i = 0; i < n; i++)
        {
            Console.WriteLine(nombres[i] + ": " + totales[i]);
            global += totales[i];
            if (totales[i] > totales[mejor]) mejor = i;
        }
        Console.WriteLine("Global: " + global);
        Console.WriteLine("Mejor: " + nombres[mejor]);
    }

    static void Main()
    {
        EjecutarAsync().GetAwaiter().GetResult();
    }
}`,
        hints: [
          "¿Qué pasa si haces `await` dentro del ciclo de lectura en vez de guardar la tarea en la lista?",
          "Las ventas empiezan en la posición 2 de `partes`; si sólo hay nombre y demora, el arreglo queda vacío.",
          "`totales[i]` corresponde a `nombres[i]`: `WhenAll` respeta el orden de la lista.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "Program",
              methods: [{ name: "TotalSucursalAsync", paramCount: 2 }],
              requiresConstructs: ["WhenAll", "await"],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "3\nCentro 40 100 250\nTonala 5 300\nColomos 20 50 50 50\n",
            expectedStdout: "Centro: 350\nTonala: 300\nColomos: 150\nGlobal: 800\nMejor: Centro\n",
            description: "La más lenta es la mejor",
          },
          {
            visible: false,
            stdin: "1\nUnica 0\n",
            expectedStdout: "Unica: 0\nGlobal: 0\nMejor: Unica\n",
            description: "Sucursal sin ventas",
          },
          {
            visible: false,
            stdin: "2\nA 30 10 10\nB 1 20\n",
            expectedStdout: "A: 20\nB: 20\nGlobal: 40\nMejor: A\n",
            description: "Empate: gana la primera",
          },
        ],
      },
    },
  ],
});
