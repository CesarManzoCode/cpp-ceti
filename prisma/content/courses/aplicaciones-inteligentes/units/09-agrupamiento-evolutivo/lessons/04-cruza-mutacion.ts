import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "cruza-y-mutacion",
  title: "Selección, cruza y mutación",
  description:
    "Produce una nueva generación con selección por torneo, cruza en un punto y mutación por inversión de bit.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Una generación

1. **Selección por torneo**: se comparan dos individuos y gana el de mayor aptitud (empate → el de **menor índice**). Así cada padre tiene buena probabilidad de ser bueno.
2. **Cruza en un punto**: con un corte \`c\`, el hijo 1 toma los primeros \`c\` bits del padre 1 y el resto del padre 2; el hijo 2, al revés.
   - \`11111\` × \`00000\`, corte 2 → \`11000\` y \`00111\`.
3. **Mutación**: invierte un bit (\`0↔1\`). Mantiene la **diversidad** y permite explorar soluciones que ningún padre tenía.

En el curso, los índices del torneo, el corte y la posición a mutar llegan en la entrada (\`-1\` = no mutar): son el "azar" del algoritmo.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static string Mutar(string s, int pos)
    {
        char[] bits = s.ToCharArray();
        bits[pos] = bits[pos] == '1' ? '0' : '1';
        return new string(bits);
    }

    static void Main()
    {
        string padre1 = "11111";
        string padre2 = "00000";
        int corte = 2;

        string hijo1 = padre1.Substring(0, corte) + padre2.Substring(corte);
        string hijo2 = padre2.Substring(0, corte) + padre1.Substring(corte);
        Console.WriteLine("Hijo 1: " + hijo1);
        Console.WriteLine("Hijo 2: " + hijo2);
        Console.WriteLine("Hijo 1 mutado: " + Mutar(hijo1, 4));
    }
}`,
      explanation:
        "`Substring(0, corte)` toma el prefijo y `Substring(corte)` el resto. Como `string` es inmutable, para mutar se convierte a `char[]`, se cambia el bit y se crea una cadena nueva.",
      runnable: true,
      expectedOutput: `Hijo 1: 11000
Hijo 2: 00111
Hijo 1 mutado: 11001`,
    },
    {
      type: "quiz",
      question: "Padre 1 = 1010, padre 2 = 0111, corte 1. ¿Cuál es el hijo 1?",
      options: ["1111", "0010", "1010", "0111"],
      correctIndex: 0,
      explanation: "Primer bit del padre 1 (\"1\") más los bits 1 a 3 del padre 2 (\"111\"): 1111.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada operador con su efecto.",
      pairs: [
        { left: "Torneo", right: "Elige al más apto de un par" },
        { left: "Cruza", right: "Combina partes de dos padres" },
        { left: "Mutación", right: "Invierte un bit al azar" },
        { left: "Generación", right: "Población nueva formada por los hijos" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Completa la cruza: prefijo del padre 1 **hasta** el corte y resto del padre 2 **desde** el corte.",
      template: `string hijo1 = padre1.{{0}}(0, corte) + padre2.Substring({{1}});`,
      blanks: [
        { answer: "Substring", hint: "Método de string." },
        { answer: "corte", hint: "Desde dónde." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Una generación de OneMax

Aptitud = número de unos.

**Entrada**
- Línea 1: \`p\` (par).
- Siguientes \`p\` líneas: la población (índices 0 a p−1).
- Siguientes \`p/2\` líneas: \`a b c d corte m1 m2\`.
  - Padre 1 = torneo entre \`a\` y \`b\`; padre 2 = torneo entre \`c\` y \`d\` (mayor aptitud; empate → menor índice).
  - Cruza en un punto con \`corte\`.
  - \`m1\` / \`m2\`: posición a invertir en el hijo 1 / hijo 2, o \`-1\` para no mutar.

**Salida**
- \`p\` líneas con la nueva población (hijo 1 y hijo 2 de cada línea, en orden).
- \`Mejor: cromosoma (aptitud f)\` de la nueva población; empate → el primero.`,
        starterCode: `using System;
using System.Linq;

class Program
{
    static int Aptitud(string s)
    {
        return s.Count(ch => ch == '1');
    }

    static int Torneo(string[] pob, int a, int b)
    {
        // TODO: índice ganador
        return a;
    }

    static string Mutar(string s, int pos)
    {
        // TODO
        return s;
    }

    static void Main()
    {
        int p = int.Parse(Console.ReadLine());
        string[] pob = new string[p];
        for (int i = 0; i < p; i++) pob[i] = Console.ReadLine().Trim();
        string[] nueva = new string[p];
        for (int j = 0; j < p / 2; j++)
        {
            int[] v = Console.ReadLine().Split(' ').Select(x => int.Parse(x)).ToArray();
            // TODO
        }
        // TODO
    }
}`,
        solutionCode: `using System;
using System.Linq;

class Program
{
    static int Aptitud(string s)
    {
        return s.Count(ch => ch == '1');
    }

    static int Torneo(string[] pob, int a, int b)
    {
        int fa = Aptitud(pob[a]);
        int fb = Aptitud(pob[b]);
        if (fa > fb) return a;
        if (fb > fa) return b;
        return Math.Min(a, b);
    }

    static string Mutar(string s, int pos)
    {
        if (pos < 0) return s;
        char[] bits = s.ToCharArray();
        bits[pos] = bits[pos] == '1' ? '0' : '1';
        return new string(bits);
    }

    static void Main()
    {
        int p = int.Parse(Console.ReadLine());
        string[] pob = new string[p];
        for (int i = 0; i < p; i++) pob[i] = Console.ReadLine().Trim();
        string[] nueva = new string[p];
        for (int j = 0; j < p / 2; j++)
        {
            int[] v = Console.ReadLine().Split(' ').Select(x => int.Parse(x)).ToArray();
            string padre1 = pob[Torneo(pob, v[0], v[1])];
            string padre2 = pob[Torneo(pob, v[2], v[3])];
            int corte = v[4];
            string hijo1 = padre1.Substring(0, corte) + padre2.Substring(corte);
            string hijo2 = padre2.Substring(0, corte) + padre1.Substring(corte);
            nueva[2 * j] = Mutar(hijo1, v[5]);
            nueva[2 * j + 1] = Mutar(hijo2, v[6]);
        }

        string mejor = nueva[0];
        foreach (string s in nueva)
        {
            Console.WriteLine(s);
            if (Aptitud(s) > Aptitud(mejor)) mejor = s;
        }
        Console.WriteLine("Mejor: " + mejor + " (aptitud " + Aptitud(mejor) + ")");
    }
}`,
        hints: [
          "¿Qué tres funciones auxiliares hacen falta? Aptitud, torneo y mutación.",
          "En el torneo compara aptitudes; si empatan, devuelve `Math.Min(a, b)`.",
          "Muta sólo si la posición no es −1, y guarda los hijos en `nueva[2*j]` y `nueva[2*j+1]`.",
        ],
        difficulty: "hard",
        xpReward: 35,
        testCases: [
          {
            stdin: "4\n10100\n01110\n11001\n00011\n0 1 2 3 2 -1 4\n1 2 0 3 3 0 -1\n",
            expectedStdout: "01001\n11111\n11100\n10110\nMejor: 11111 (aptitud 5)\n",
            visible: true,
            description: "Generación de cuatro individuos",
          },
          {
            stdin: "2\n000\n111\n0 1 1 0 1 1 -1\n",
            expectedStdout: "101\n111\nMejor: 111 (aptitud 3)\n",
            visible: false,
            description: "El mismo padre dos veces",
          },
          {
            stdin: "2\n1100\n0011\n0 0 1 1 0 -1 -1\n",
            expectedStdout: "0011\n1100\nMejor: 0011 (aptitud 2)\n",
            visible: false,
            description: "Corte en 0 intercambia padres",
          },
          {
            stdin: "2\n1010\n0101\n0 1 1 0 4 3 0\n",
            expectedStdout: "1011\n0010\nMejor: 1011 (aptitud 3)\n",
            visible: false,
            description: "Empates en el torneo y dos mutaciones",
          },
        ],
      },
    },
  ],
});
