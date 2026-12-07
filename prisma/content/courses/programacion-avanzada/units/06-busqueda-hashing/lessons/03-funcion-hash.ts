import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "funcion-hash",
  title: "Funciones hash y colisiones",
  description:
    "Convierte una clave de texto en un número de cubeta y detecta cuándo dos claves caen en el mismo lugar.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# De una clave a una casilla

Una **tabla hash** guarda datos en un arreglo de \`m\` cubetas. Una **función hash** convierte la clave (una matrícula, un nombre) en un índice de 0 a m − 1. Si es rápida y reparte bien, buscar cuesta **O(1) en promedio**.

Una función clásica para cadenas (polinomial):

\`\`\`
h = 0
para cada carácter c:  h = (h * 31 + c) % m
\`\`\`

\`c\` es el código del carácter (\`'a'\` = 97, \`'b'\` = 98…). Aplicar \`% m\` en cada paso evita desbordes.

**Colisión:** dos claves distintas con la misma cubeta. Con más claves que cubetas son inevitables; la tabla debe saber manejarlas.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static int Hash(string clave, int m)
    {
        int h = 0;
        foreach (char c in clave)
        {
            h = (h * 31 + c) % m;
        }
        return h;
    }

    static void Main()
    {
        Console.WriteLine("ana -> " + Hash("ana", 10));
        Console.WriteLine("luis -> " + Hash("luis", 10));
    }
}`,
      explanation:
        "Para \"ana\" con m = 10: 97 % 10 = 7; (7·31 + 110) % 10 = 327 % 10 = 7; (7·31 + 97) % 10 = 314 % 10 = 4. Sumar un `char` a un `int` usa su código numérico.",
      runnable: true,
      expectedOutput: `ana -> 4
luis -> 5`,
    },
    {
      type: "quiz",
      question: "¿Por qué la función hash multiplica por 31 en lugar de sólo sumar los caracteres?",
      options: [
        "Porque 31 es el número de días del mes",
        "Para que el orden importe: \"ab\" y \"ba\" suman lo mismo, pero con la multiplicación suelen caer en cubetas distintas",
        "Para que la tabla use menos memoria",
        "Porque C# lo exige",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "No tiene relación con el calendario.",
        "",
        "La memoria depende de m, no de la fórmula.",
        "Es una elección de diseño, no una regla del lenguaje.",
      ],
      explanation:
        "Con una suma simple, todos los anagramas colisionan. Multiplicar por un primo hace que la posición del carácter cuente.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada término con su significado.",
      pairs: [
        { left: "Cubeta", right: "Casilla del arreglo de la tabla" },
        { left: "Función hash", right: "Convierte la clave en un índice de 0 a m − 1" },
        { left: "Colisión", right: "Dos claves distintas caen en la misma cubeta" },
        { left: "m", right: "Número de cubetas" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Completa la función hash polinomial: el hueco 0 actualiza `h` con el carácter `c`.",
      template: `int h = 0;
foreach (char c in clave)
{
    h = {{0}};
}
return h;`,
      blanks: [{ answer: "(h * 31 + c) % m" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Repartidor de casilleros

Implementa \`static int Hash(string clave, int m)\` con la fórmula \`h = (h * 31 + c) % m\` (sin \`GetHashCode\`) y reporta en qué cubeta cae cada clave. Cuenta como **colisión** cada clave que cae en una cubeta que YA tenía alguna clave anterior.

**Entrada:** línea 1 \`m\` (número de cubetas); línea 2 \`n\`; luego \`n\` claves en minúsculas, una por línea, todas distintas.

**Salida:** una línea \`<clave> -> <cubeta>\` por clave y al final \`Colisiones: <conteo>\`.`,
        starterCode: `using System;

class Program
{
    static int Hash(string clave, int m)
    {
        // TODO
        return 0;
    }

    static void Main()
    {
        int m = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        bool[] ocupada = new bool[m];
        int colisiones = 0;
        for (int i = 0; i < n; i++)
        {
            string clave = Console.ReadLine().Trim();
            // TODO: calcula la cubeta, imprime y detecta colisiones
        }
        Console.WriteLine("Colisiones: " + colisiones);
    }
}`,
        solutionCode: `using System;

class Program
{
    static int Hash(string clave, int m)
    {
        int h = 0;
        foreach (char c in clave)
        {
            h = (h * 31 + c) % m;
        }
        return h;
    }

    static void Main()
    {
        int m = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        bool[] ocupada = new bool[m];
        int colisiones = 0;
        for (int i = 0; i < n; i++)
        {
            string clave = Console.ReadLine().Trim();
            int cubeta = Hash(clave, m);
            Console.WriteLine(clave + " -> " + cubeta);
            if (ocupada[cubeta])
            {
                colisiones++;
            }
            ocupada[cubeta] = true;
        }
        Console.WriteLine("Colisiones: " + colisiones);
    }
}`,
        hints: [
          "¿Qué valor numérico toma un `char` cuando lo sumas a un `int`?",
          "Aplica `% m` en cada vuelta, no sólo al final.",
          "Un arreglo `bool[] ocupada` te dice si la cubeta ya tenía una clave.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            visible: true,
            stdin: "7\n3\na\nab\nba\n",
            expectedStdout: "a -> 6\nab -> 4\nba -> 6\nColisiones: 1\n",
          },
          {
            visible: false,
            stdin: "10\n2\nhola\nceti\n",
            expectedStdout: "hola -> 0\nceti -> 1\nColisiones: 0\n",
          },
          {
            visible: false,
            stdin: "1\n2\nx\nyy\n",
            expectedStdout: "x -> 0\nyy -> 0\nColisiones: 1\n",
            description: "Una sola cubeta",
          },
          {
            visible: false,
            stdin: "5\n4\nab\nba\nabc\ncab\n",
            expectedStdout: "ab -> 0\nba -> 0\nabc -> 4\ncab -> 4\nColisiones: 2\n",
          },
        ],
      },
    },
  ],
});
