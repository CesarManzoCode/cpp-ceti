import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "recursion-arreglos-cadenas",
  title: "Recursión sobre arreglos y cadenas",
  description:
    "Recorre un arreglo o una cadena con un índice que avanza en cada llamada y resuelve palíndromos desde los extremos.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# El índice es el "tamaño" del problema

En un arreglo no partimos el número: avanzamos un **índice**.

\`\`\`
Suma(a, i) = a[i] + Suma(a, i + 1)
Suma(a, a.Length) = 0        ← ya no quedan elementos
\`\`\`

Con cadenas puedes trabajar desde **los dos extremos**: un palíndromo ("reconocer", "anilina") tiene iguales el primer y el último carácter, y lo de en medio también es palíndromo.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static int SumaDesde(int[] a, int i)
    {
        if (i == a.Length)
        {
            return 0;
        }
        return a[i] + SumaDesde(a, i + 1);
    }

    static string Invertir(string s)
    {
        if (s.Length <= 1)
        {
            return s;
        }
        return Invertir(s.Substring(1)) + s[0];
    }

    static void Main()
    {
        int[] calificaciones = { 3, 5, 2 };
        Console.WriteLine("Suma: " + SumaDesde(calificaciones, 0));
        Console.WriteLine("Invertida: " + Invertir("ceti"));
    }
}`,
      explanation:
        "`Invertir(\"ceti\")` = `Invertir(\"eti\") + 'c'` = `(Invertir(\"ti\") + 'e') + 'c'` = … = \"itec\". El primer carácter se pega al FINAL del resto ya invertido.",
      runnable: true,
      expectedOutput: `Suma: 10
Invertida: itec`,
    },
    {
      type: "quiz",
      question:
        "En `EsPalindromo(s, i, j)`, que compara `s[i]` con `s[j]`, ¿cuál es un caso base correcto?",
      options: [
        "`i == 0`",
        "`i >= j`: ya no quedan pares por comparar",
        "`j == s.Length`",
        "`s[i] == s[j]`",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "`i` empieza en 0: la función terminaría antes de comparar.",
        "",
        "`j` empieza en `s.Length - 1` y sólo baja.",
        "Eso es la condición para SEGUIR, no para detenerse.",
      ],
      explanation:
        "Cuando los índices se cruzan o coinciden, todos los pares ya fueron iguales: es palíndromo.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada función recursiva con su caso base.",
      pairs: [
        { left: "SumaDesde(a, i)", right: "i == a.Length → 0" },
        { left: "Invertir(s)", right: "s.Length <= 1 → s" },
        { left: "EsPalindromo(s, i, j)", right: "i >= j → true" },
        { left: "SumaDigitos(n)", right: "n < 10 → n" },
      ],
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el palíndromo: el hueco 0 es el operador que detecta caracteres DISTINTOS y los huecos 1 y 2 son los nuevos índices de la llamada recursiva.",
      template: `static bool EsPalindromo(string s, int i, int j)
{
    if (i >= j) return true;
    if (s[i] {{0}} s[j]) return false;
    return EsPalindromo(s, {{1}}, {{2}});
}`,
      blanks: [
        { answer: "!=" },
        { answer: "i + 1", pattern: "i\\s*\\+\\s*1" },
        { answer: "j - 1", pattern: "j\\s*-\\s*1" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Palíndromos del taller

Implementa **recursivamente** (sin ciclos ni \`Array.Reverse\`):
- \`static string Invertir(string s)\`
- \`static bool EsPalindromo(string s, int i, int j)\`

**Entrada:** una palabra en minúsculas, sin espacios ni acentos (longitud ≥ 1).

**Salida**
\`\`\`
Invertida: <palabra al revés>
Palíndromo: <SI|NO>
\`\`\`

**Ejemplo:** \`reconocer\` → \`Invertida: reconocer\` y \`Palíndromo: SI\`.`,
        starterCode: `using System;

class Program
{
    static string Invertir(string s)
    {
        // TODO
        return s;
    }

    static bool EsPalindromo(string s, int i, int j)
    {
        // TODO
        return false;
    }

    static void Main()
    {
        string palabra = Console.ReadLine().Trim();
        Console.WriteLine("Invertida: " + Invertir(palabra));
        bool es = EsPalindromo(palabra, 0, palabra.Length - 1);
        Console.WriteLine("Palíndromo: " + (es ? "SI" : "NO"));
    }
}`,
        solutionCode: `using System;

class Program
{
    static string Invertir(string s)
    {
        if (s.Length <= 1)
        {
            return s;
        }
        return Invertir(s.Substring(1)) + s[0];
    }

    static bool EsPalindromo(string s, int i, int j)
    {
        if (i >= j)
        {
            return true;
        }
        if (s[i] != s[j])
        {
            return false;
        }
        return EsPalindromo(s, i + 1, j - 1);
    }

    static void Main()
    {
        string palabra = Console.ReadLine().Trim();
        Console.WriteLine("Invertida: " + Invertir(palabra));
        bool es = EsPalindromo(palabra, 0, palabra.Length - 1);
        Console.WriteLine("Palíndromo: " + (es ? "SI" : "NO"));
    }
}`,
        hints: [
          "¿Qué cadenas ya están invertidas sin hacer nada?",
          "`s.Substring(1)` es la cadena sin su primer carácter.",
          "En el palíndromo, si los extremos difieren ya puedes regresar `false`.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            visible: true,
            stdin: "reconocer\n",
            expectedStdout: "Invertida: reconocer\nPalíndromo: SI\n",
          },
          { visible: false, stdin: "cetiz\n", expectedStdout: "Invertida: zitec\nPalíndromo: NO\n" },
          { visible: false, stdin: "a\n", expectedStdout: "Invertida: a\nPalíndromo: SI\n" },
          { visible: false, stdin: "ab\n", expectedStdout: "Invertida: ba\nPalíndromo: NO\n" },
          { visible: false, stdin: "anilina\n", expectedStdout: "Invertida: anilina\nPalíndromo: SI\n" },
        ],
      },
    },
  ],
});
