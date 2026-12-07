import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "func-action-predicate",
  title: "Func, Action y Predicate",
  description:
    "Usa los delegados genéricos de .NET en vez de declarar un tipo delegado para cada firma.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Delegados que ya existen

Declarar \`delegate int Operacion(int a, int b);\` para cada caso cansa. .NET trae tres familias genéricas:

| Tipo | Qué guarda | Ejemplo |
| --- | --- | --- |
| \`Func<T1, …, TResult>\` | método que **devuelve** algo; el **último** tipo es el retorno | \`Func<int, int, int>\` |
| \`Action<T1, …>\` | método que **no devuelve** nada (\`void\`) | \`Action<string>\` |
| \`Predicate<T>\` | método que recibe un \`T\` y devuelve \`bool\` | \`Predicate<int>\` |

\`Func<int, int, int>\` es exactamente la firma de \`Operacion\`: dos \`int\` de entrada y un \`int\` de salida.

Para asignarles código usaremos **lambdas** (\`x => x * 2\`), que verás a fondo en la siguiente lección.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        Func<int, int, int> sumar = (a, b) => a + b;
        Action<string> saludar = nombre => Console.WriteLine("Hola, " + nombre);
        Predicate<int> esAprobatoria = cal => cal >= 70;

        Console.WriteLine(sumar(8, 5));
        saludar("Ana");
        Console.WriteLine(esAprobatoria(65));
    }
}`,
      explanation:
        "`sumar` devuelve 13; `saludar` imprime y no devuelve nada; `esAprobatoria(65)` devuelve `false`, que `Console.WriteLine` muestra como `False`.",
      runnable: true,
      expectedOutput: `13
Hola, Ana
False`,
    },
    {
      type: "quiz",
      question:
        "¿Qué tipo describe un método que recibe un `string` y un `int` y devuelve `bool`?",
      options: [
        "`Func<bool, string, int>`",
        "`Func<string, int, bool>`",
        "`Action<string, int, bool>`",
        "`Predicate<string, int>`",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "En `Func` el tipo de retorno va al final, no al principio.",
        "",
        "`Action` siempre devuelve `void`; ahí `bool` sería un tercer parámetro.",
        "`Predicate` sólo acepta un parámetro de tipo.",
      ],
      explanation:
        "En `Func` los primeros tipos son parámetros y el último es el retorno: `Func<string, int, bool>`.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa los tipos: `mitad` devuelve un `double`, `imprimir` no devuelve nada y `vacio` revisa si un texto está vacío.",
      template: `Func<int, {{0}}> mitad = x => x / 2.0;
{{1}}<string> imprimir = s => Console.WriteLine(s);
Predicate<{{2}}> vacio = s => s.Length == 0;`,
      blanks: [{ answer: "double" }, { answer: "Action" }, { answer: "string" }],
      explanation:
        "`x / 2.0` produce `double`; un método `void` es `Action`; `Predicate<string>` recibe el texto y devuelve `bool`.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada tipo con la firma que representa.",
      pairs: [
        { left: "Func<int, int>", right: "Recibe un int y devuelve un int" },
        { left: "Action<string>", right: "Recibe un string y no devuelve nada" },
        { left: "Predicate<int>", right: "Recibe un int y devuelve bool" },
        { left: "Func<int>", right: "No recibe nada y devuelve un int" },
      ],
      explanation: "En `Func` el último tipo siempre es el de retorno.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Filtrar y transformar con delegados genéricos

Lee una lista de enteros y un umbral. Declara:

- \`Predicate<int> pasa\`: verdadero si el número es **mayor o igual** que el umbral.
- \`Func<int, int> cuadrado\`: devuelve el número al cuadrado.
- \`Action<string> mostrar\`: imprime el texto recibido.

Recorre la lista en orden; por cada número que \`pasa\`, muestra su cuadrado. Al final muestra \`Total: k\` con cuántos pasaron. Toda la salida debe hacerse con \`mostrar\`.

**Entrada**

- Línea 1: \`n\`.
- Línea 2: \`n\` enteros separados por espacio.
- Línea 3: el umbral.

**Salida** (para \`4 9 2 7 5\` con umbral \`5\`)

\`\`\`
81
49
25
Total: 3
\`\`\``,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int umbral = int.Parse(Console.ReadLine());

        // TODO: declara pasa, cuadrado y mostrar

        int total = 0;
        for (int i = 0; i < n; i++)
        {
            int valor = int.Parse(partes[i]);
            // TODO: usa los delegados
        }
        // TODO: muestra el total
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int umbral = int.Parse(Console.ReadLine());

        Predicate<int> pasa = x => x >= umbral;
        Func<int, int> cuadrado = x => x * x;
        Action<string> mostrar = texto => Console.WriteLine(texto);

        int total = 0;
        for (int i = 0; i < n; i++)
        {
            int valor = int.Parse(partes[i]);
            if (pasa(valor))
            {
                mostrar(cuadrado(valor).ToString());
                total++;
            }
        }
        mostrar("Total: " + total);
    }
}`,
        hints: [
          "¿Cuál de los tres delegados devuelve `bool` y cuál devuelve `void`?",
          "`Predicate<int> pasa = x => x >= umbral;` puede usar `umbral` porque ya existe cuando se declara la lambda.",
          "`mostrar` recibe un `string`: convierte el número con `.ToString()` antes de pasarlo.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            visible: true,
            stdin: "5\n4 9 2 7 5\n5\n",
            expectedStdout: "81\n49\n25\nTotal: 3\n",
            description: "Varios pasan el umbral",
          },
          {
            visible: false,
            stdin: "3\n1 2 3\n10\n",
            expectedStdout: "Total: 0\n",
            description: "Ninguno pasa",
          },
          {
            visible: false,
            stdin: "4\n-2 0 3 -5\n-2\n",
            expectedStdout: "4\n0\n9\nTotal: 3\n",
            description: "Umbral negativo y frontera",
          },
        ],
      },
    },
  ],
});
