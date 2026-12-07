import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "fuzzing-entradas-limite",
  title: "Fuzzing básico con entradas límite",
  description:
    "Bombardea tu propia función con entradas vacías, negativas, enormes y mal formadas hasta que deje de lanzar excepciones.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Fuzzing: entradas raras a propósito

**Fuzzing** es alimentar una función con muchas entradas inesperadas y observar si truena. Aquí lo hacemos a mano, sobre **nuestro propio código**, con una lista de valores límite:

- Vacío: \`""\`
- Negativos y cero: \`-1\`, \`0\`
- Justo en el borde y uno más: \`120\`, \`121\`
- Más grande que un \`int\`: \`2147483648\`
- Formato incorrecto: \`18.5\`, \`abc\`, \`  18\`

Una excepción no controlada es un hallazgo: tumba el servicio (disponibilidad) y a veces filtra detalles internos en el mensaje de error.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static int EdadFragil(string s)
    {
        return int.Parse(s);
    }

    static void Main()
    {
        string[] casos = { "18", "", "-1", "2147483648", "18.5" };
        int excepciones = 0;
        foreach (string c in casos)
        {
            try
            {
                EdadFragil(c);
            }
            catch (Exception)
            {
                excepciones++;
            }
        }
        Console.WriteLine("Casos: " + casos.Length + ", excepciones: " + excepciones);
    }
}`,
      explanation:
        "`\"\"` y `\"18.5\"` lanzan `FormatException`; `\"2147483648\"` no cabe en un `int` y lanza `OverflowException`. `-1` no truena, pero tampoco es una edad válida: ese error es más silencioso.",
      runnable: true,
      expectedOutput: `Casos: 5, excepciones: 3`,
    },
    {
      type: "quiz",
      question: "Una función acepta cupo de taller entre 1 y 30. ¿Qué conjunto prueba mejor sus límites?",
      options: [
        "`5`, `10`, `15`",
        "`0`, `1`, `30`, `31`",
        "`1`, `2`, `3`",
        "`100`, `200`, `300`",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Son valores cómodos del centro: casi nunca encuentran errores.",
        "",
        "Sólo prueba el borde inferior por dentro.",
        "Todos están fuera por arriba; no pruebas el borde exacto.",
      ],
      explanation:
        "Los errores se esconden en los bordes: el último válido y el primero inválido de cada lado (`< 1` contra `<= 1`).",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la versión robusta: usa el método que **no** lanza excepción al convertir y el límite superior `120`.",
      template: `static bool Validar(string s)
{
    int edad;
    if (!int.{{0}}(s.Trim(), out edad)) return false;
    return edad >= 0 && edad <= {{1}};
}`,
      blanks: [{ answer: "TryParse" }, { answer: "120" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Arnés de fuzzing para la edad

El portal del CETI valida la edad con \`int.Parse\` y se cae con entradas raras. Reescribe \`Validar\` para que **nunca** lance excepción:

- Quita espacios al inicio y al final, convierte con \`int.TryParse\`.
- Es válida si es entero entre 0 y 120 (inclusive).

**Entrada:** \`n\` y después \`n\` líneas (pueden venir vacías o con espacios).

**Salida:** por cada línea \`[<entrada tal cual>] -> VALIDA\` o \`[<entrada tal cual>] -> INVALIDA\`. Cada llamada va dentro de \`try/catch\`; si algo lanzara excepción, imprime \`ERROR\` en lugar del resultado y cuéntala. Al final: \`Excepciones: <k>\` (con tu versión debe ser 0).`,
        starterCode: `using System;

class Program
{
    static bool Validar(string s)
    {
        // Version fragil: truena con "", "18.5" o "2147483648"
        int edad = int.Parse(s);
        return edad >= 0 && edad <= 120;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int excepciones = 0;
        for (int k = 0; k < n; k++)
        {
            string entrada = Console.ReadLine() ?? "";
            string resultado = "";
            // TODO: llama a Validar dentro de try/catch
            Console.WriteLine("[" + entrada + "] -> " + resultado);
        }
        Console.WriteLine("Excepciones: " + excepciones);
    }
}`,
        solutionCode: `using System;

class Program
{
    static bool Validar(string s)
    {
        int edad;
        if (!int.TryParse(s.Trim(), out edad)) return false;
        return edad >= 0 && edad <= 120;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int excepciones = 0;
        for (int k = 0; k < n; k++)
        {
            string entrada = Console.ReadLine() ?? "";
            string resultado;
            try
            {
                resultado = Validar(entrada) ? "VALIDA" : "INVALIDA";
            }
            catch (Exception)
            {
                excepciones++;
                resultado = "ERROR";
            }
            Console.WriteLine("[" + entrada + "] -> " + resultado);
        }
        Console.WriteLine("Excepciones: " + excepciones);
    }
}`,
        hints: [
          "¿Qué método de `int` regresa `false` en vez de lanzar una excepción?",
          "`int.TryParse(s.Trim(), out edad)`: si regresa `false`, la entrada es inválida.",
          "`2147483648` no cabe en un `int`: `TryParse` también regresa `false` ahí.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "4\n18\n\n-1\n2147483648\n",
            expectedStdout:
              "[18] -> VALIDA\n[] -> INVALIDA\n[-1] -> INVALIDA\n[2147483648] -> INVALIDA\nExcepciones: 0\n",
            visible: true,
            description: "Vacío, negativo y desbordamiento",
          },
          {
            stdin: "3\n  120\n121\n18.5\n",
            expectedStdout: "[  120] -> VALIDA\n[121] -> INVALIDA\n[18.5] -> INVALIDA\nExcepciones: 0\n",
            visible: false,
            description: "Borde superior, uno más y decimal",
          },
          {
            stdin: "2\n0\nabc\n",
            expectedStdout: "[0] -> VALIDA\n[abc] -> INVALIDA\nExcepciones: 0\n",
            visible: false,
            description: "Borde inferior y texto",
          },
        ],
      },
    },
  ],
});
