import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "task-y-task-t",
  title: "Task y Task<T>: trabajo en paralelo",
  description:
    "Lanza cálculos con `Task.Run`, recoge sus resultados con `Result` y conserva una salida ordenada aunque las tareas terminen en cualquier orden.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Una promesa de resultado

Un \`Task\` representa trabajo **en curso**. Un \`Task<T>\` además promete un valor de tipo \`T\` cuando termine.

\`\`\`csharp
Task<int> tarea = Task.Run(() => SumarHasta(100));
// ... el hilo principal sigue con otras cosas ...
int total = tarea.Result;   // espera (si hace falta) y entrega el valor
\`\`\`

- \`Task.Run\` manda la lambda a un hilo del *thread pool*.
- \`Result\` y \`Wait()\` **bloquean** hasta que la tarea termina.
- \`Task.WaitAll(arreglo)\` espera a varias.

**Regla de oro para salidas reproducibles**: las tareas calculan, **no imprimen**. Dos tareas que escriben en consola pueden salir en cualquier orden. Junta los resultados y luego imprime en el orden que tú decidas.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Threading.Tasks;

class Program
{
    static int SumarHasta(int n)
    {
        int suma = 0;
        for (int i = 1; i <= n; i++) suma += i;
        return suma;
    }

    static void Main()
    {
        Task<int> grande = Task.Run(() => SumarHasta(100));
        Task<int> chica = Task.Run(() => SumarHasta(10));
        Console.WriteLine("Tareas lanzadas");

        Console.WriteLine(grande.Result);
        Console.WriteLine(chica.Result);
    }
}`,
      explanation:
        "Las dos sumas pueden correr a la vez. `Main` imprime primero su mensaje y luego pide cada resultado en el orden que eligió.",
      runnable: true,
      expectedOutput: `Tareas lanzadas
5050
55`,
    },
    {
      type: "quiz",
      question:
        "Tres tareas calculan y cada una hace `Console.WriteLine` con su resultado. ¿Qué pasa con la salida?",
      options: [
        "Sale siempre en el orden en que se crearon las tareas.",
        "Puede salir en cualquier orden, según cuál termine primero.",
        "No sale nada: las tareas no pueden usar la consola.",
        "Sale en orden alfabético.",
      ],
      correctIndex: 1,
      explanation:
        "El planificador decide cuándo corre cada tarea. Por eso se juntan resultados y se imprime después.",
    },
    {
      type: "quiz",
      question:
        "¿Qué riesgo tiene `for (int i = 0; i < 3; i++) tareas.Add(Task.Run(() => Cuadrado(i)));`?",
      options: [
        "Ninguno; cada tarea recibe su propio `i`.",
        "Todas las lambdas comparten la misma variable `i`, que puede valer 3 cuando la tarea por fin corre.",
        "No compila: las lambdas no pueden usar variables de un `for`.",
        "Las tareas se ejecutan en secuencia y es más lento.",
      ],
      correctIndex: 1,
      explanation:
        "Es la captura de closures que viste en la unidad de lambdas. Copia el valor a una variable local dentro del ciclo: `int n = i;`.",
    },
    {
      type: "fill_blank",
      prompt: "Lanza `ContarVocales(texto)` en otra tarea y luego toma su valor.",
      template: `Task<int> tarea = Task.{{0}}(() => ContarVocales(texto));
int vocales = tarea.{{1}};`,
      blanks: [{ answer: "Run" }, { answer: "Result" }],
      explanation: "`Task.Run` lanza; `Result` espera y entrega el valor.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Contador de primos en paralelo

Para cada número \`n\` de la entrada, cuenta cuántos primos hay entre \`1\` y \`n\` (inclusive). Cada conteo debe correr en **su propia tarea** con \`Task.Run\`. Espera a todas e imprime en el **orden de entrada**.

**Entrada**: línea 1 \`k\`; línea 2 \`k\` enteros separados por espacio.

**Salida**: una línea \`n: primos\` por número.

\`\`\`
10: 4
100: 25
1000: 168
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;
using System.Threading.Tasks;

class Program
{
    static int ContarPrimos(int n)
    {
        // TODO: cuenta los primos de 2 a n
        return 0;
    }

    static void Main()
    {
        int k = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(' ');
        List<Task<int>> tareas = new List<Task<int>>();
        // TODO: lanza una tarea por número, espera e imprime en orden
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Threading.Tasks;

class Program
{
    static int ContarPrimos(int n)
    {
        int cuenta = 0;
        for (int i = 2; i <= n; i++)
        {
            bool primo = true;
            for (int d = 2; d * d <= i; d++)
            {
                if (i % d == 0)
                {
                    primo = false;
                    break;
                }
            }
            if (primo) cuenta++;
        }
        return cuenta;
    }

    static void Main()
    {
        int k = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(' ');
        List<int> numeros = new List<int>();
        List<Task<int>> tareas = new List<Task<int>>();
        for (int i = 0; i < k; i++)
        {
            int numero = int.Parse(partes[i]);
            numeros.Add(numero);
            tareas.Add(Task.Run(() => ContarPrimos(numero)));
        }

        Task.WaitAll(tareas.ToArray());

        for (int i = 0; i < k; i++)
        {
            Console.WriteLine(numeros[i] + ": " + tareas[i].Result);
        }
    }
}`,
        hints: [
          "¿Dónde debe ocurrir el `Console.WriteLine`: dentro de cada tarea o después de esperarlas?",
          "Dentro del `for`, copia el número a una variable local antes de usarlo en la lambda.",
          "La lista `tareas` conserva el orden de entrada: `tareas[i].Result` corresponde al número `i`.",
        ],
        difficulty: "medium",
        xpReward: 28,
        structure: {
          classes: [{ name: "Program", requiresConstructs: ["Task.Run"] }],
        },
        testCases: [
          {
            visible: true,
            stdin: "3\n10 100 1000\n",
            expectedStdout: "10: 4\n100: 25\n1000: 168\n",
            description: "Tres conteos",
          },
          {
            visible: false,
            stdin: "2\n1 2\n",
            expectedStdout: "1: 0\n2: 1\n",
            description: "Casos mínimos",
          },
          {
            visible: false,
            stdin: "3\n50 30 10000\n",
            expectedStdout: "50: 15\n30: 10\n10000: 1229\n",
            description: "El más pesado al final",
          },
        ],
      },
    },
  ],
});
