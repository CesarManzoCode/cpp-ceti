import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "closures",
  title: "Closures: lambdas que recuerdan",
  description:
    "Entiende que una lambda captura variables (no copias) y úsalo para crear generadores con estado propio.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# La lambda se lleva sus variables

Cuando una lambda usa una variable local del método que la crea, la **captura**. A esa combinación de función + variables capturadas se le llama **closure**.

Dos consecuencias importantes:

1. La variable **sobrevive** aunque el método que la declaró ya terminó.
2. Se captura la **variable**, no su valor del momento: si cambia después, la lambda ve el valor nuevo.

\`\`\`csharp
int limite = 10;
Predicate<int> excede = x => x > limite;
limite = 3;
excede(5);   // true: usa el valor actual, 3
\`\`\`

Cada llamada a un método que crea una closure produce variables **nuevas**: dos contadores creados por separado no comparten la cuenta.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static Func<int> CrearContador()
    {
        int cuenta = 0;
        return () =>
        {
            cuenta++;
            return cuenta;
        };
    }

    static void Main()
    {
        Func<int> a = CrearContador();
        Func<int> b = CrearContador();
        Console.WriteLine(a());
        Console.WriteLine(a());
        Console.WriteLine(b());

        int limite = 10;
        Predicate<int> excede = x => x > limite;
        limite = 3;
        Console.WriteLine(excede(5));
    }
}`,
      explanation:
        "`a` y `b` tienen cada uno su propia `cuenta`: `a` llega a 2 mientras `b` va en 1. `excede(5)` compara contra el valor actual de `limite` (3), no contra el 10 que tenía al crear la lambda.",
      runnable: true,
      expectedOutput: `1
2
1
True`,
    },
    {
      type: "quiz",
      question:
        "Si al final del ejemplo agregas `Console.WriteLine(a());`, ¿qué imprime?",
      options: ["1", "2", "3", "4"],
      correctIndex: 2,
      feedbackPerOption: [
        "La cuenta de `a` no se reinicia: la variable capturada sigue viva entre llamadas.",
        "`a` ya devolvió 1 y 2; la siguiente llamada vuelve a incrementar.",
        "",
        "Las llamadas a `b()` no afectan a `a`: cada contador captura su propia variable.",
      ],
      explanation:
        "`a` ya se llamó dos veces; su `cuenta` capturada pasa a 3. `b` tiene otra variable independiente.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la fábrica de multiplicadores: la lambda debe usar el parámetro capturado, y `triple` debe multiplicar por 3.",
      template: `static Func<int, int> CrearMultiplicador(int factor)
{
    return x => x * {{0}};
}

static void Main()
{
    Func<int, int> triple = CrearMultiplicador({{1}});
    Console.WriteLine(triple(7));   // 21
}`,
      blanks: [{ answer: "factor" }, { answer: "3" }],
      explanation:
        "La lambda captura `factor`; cada multiplicador creado recuerda su propio factor.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Generadores de folios

En control escolar cada ventanilla emite folios con su prefijo y un consecutivo propio. Escribe:

\`\`\`csharp
static Func<string> CrearFolio(string prefijo, int inicio)
\`\`\`

que devuelva una lambda: cada vez que se invoca regresa \`PREFIJO-numero\` y avanza el consecutivo. El estado debe vivir en la closure, no en campos estáticos.

**Entrada**

- Línea 1: \`k\`, número de ventanillas.
- Siguientes \`k\` líneas: \`PREFIJO inicio\`.
- Última línea: los prefijos que piden folio, en orden, separados por espacio.

**Salida**

Un folio por línea, en el orden de las solicitudes.

\`\`\`
TEC-1
TEC-2
ADM-100
TEC-3
ADM-101
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static Func<string> CrearFolio(string prefijo, int inicio)
    {
        // TODO: variable capturada + lambda que la avance
        return () => "";
    }

    static void Main()
    {
        int k = int.Parse(Console.ReadLine());
        Dictionary<string, Func<string>> generadores = new Dictionary<string, Func<string>>();
        for (int i = 0; i < k; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            // TODO: registra un generador por prefijo
        }
        string[] solicitudes = Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        // TODO: imprime un folio por solicitud
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static Func<string> CrearFolio(string prefijo, int inicio)
    {
        int siguiente = inicio;
        return () =>
        {
            string folio = prefijo + "-" + siguiente;
            siguiente++;
            return folio;
        };
    }

    static void Main()
    {
        int k = int.Parse(Console.ReadLine());
        Dictionary<string, Func<string>> generadores = new Dictionary<string, Func<string>>();
        for (int i = 0; i < k; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            generadores[partes[0]] = CrearFolio(partes[0], int.Parse(partes[1]));
        }
        string[] solicitudes = Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        foreach (string prefijo in solicitudes)
        {
            Console.WriteLine(generadores[prefijo]());
        }
    }
}`,
        hints: [
          "¿Dónde debe declararse el consecutivo para que cada generador tenga el suyo y no se pierda entre llamadas?",
          "Declara `int siguiente = inicio;` dentro de `CrearFolio`, antes del `return` de la lambda.",
          "Dentro de la lambda arma el folio con el valor actual, luego haz `siguiente++` y devuelve el folio.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            visible: true,
            stdin: "2\nTEC 1\nADM 100\nTEC TEC ADM TEC ADM\n",
            expectedStdout: "TEC-1\nTEC-2\nADM-100\nTEC-3\nADM-101\n",
            description: "Dos ventanillas intercaladas",
          },
          {
            visible: false,
            stdin: "1\nX 0\nX X X\n",
            expectedStdout: "X-0\nX-1\nX-2\n",
            description: "Inicio en cero",
          },
          {
            visible: false,
            stdin: "3\nA 5\nB 5\nC 9\nC B A B\n",
            expectedStdout: "C-9\nB-5\nA-5\nB-6\n",
            description: "Mismo inicio, contadores independientes",
          },
        ],
      },
    },
  ],
});
