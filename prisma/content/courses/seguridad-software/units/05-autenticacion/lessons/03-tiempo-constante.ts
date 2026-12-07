import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "tiempo-constante",
  title: "Comparación en tiempo constante",
  description:
    "Compara secretos sin revelar, por el tiempo de respuesta, cuántos caracteres acertó el atacante.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# El tiempo también habla

\`==\` entre cadenas se detiene en el **primer carácter distinto**. Comparar \`X1B2C3D4\` contra el secreto \`A1B2C3D4\` termina en un paso; \`A1B2C3DX\` tarda ocho. Midiendo tiempos con muchas repeticiones, un atacante puede adivinar un token **carácter por carácter**.

Una comparación en **tiempo constante** recorre **siempre** todo el valor y acumula las diferencias:

\`\`\`csharp
int diferencia = 0;
for (int i = 0; i < a.Length; i++) diferencia |= a[i] ^ b[i];
return diferencia == 0;
\`\`\`

En .NET moderno existe \`CryptographicOperations.FixedTimeEquals\`; aquí la escribimos a mano para entenderla.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static int PasosComparacionIngenua(string a, string b)
    {
        int pasos = 0;
        for (int i = 0; i < a.Length && i < b.Length; i++)
        {
            pasos++;
            if (a[i] != b[i]) break;
        }
        return pasos;
    }

    static void Main()
    {
        string secreto = "A1B2C3D4";
        Console.WriteLine("X1B2C3D4 -> pasos: " + PasosComparacionIngenua(secreto, "X1B2C3D4"));
        Console.WriteLine("A1B2C3DX -> pasos: " + PasosComparacionIngenua(secreto, "A1B2C3DX"));
    }
}`,
      explanation:
        "La comparación ingenua trabaja más cuanto más se parece el intento al secreto. Esa diferencia, medida en tiempo, es la fuga.",
      runnable: true,
      expectedOutput: `X1B2C3D4 -> pasos: 1
A1B2C3DX -> pasos: 8`,
    },
    {
      type: "quiz",
      question: "¿Qué hace que la comparación con `diferencia |= a[i] ^ b[i]` sea de tiempo constante?",
      options: [
        "Que usa XOR, que es más rápido",
        "Que nunca sale antes del final: recorre todos los caracteres sin importar dónde está la diferencia",
        "Que compara en orden inverso",
        "Que convierte todo a minúsculas",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "La velocidad de XOR no es el punto; lo es no salir antes.",
        "",
        "El orden no importa si de todas formas sales al primer fallo.",
        "Cambiar mayúsculas alteraría el secreto.",
      ],
      explanation: "XOR da 0 sólo si los caracteres son iguales; el OR acumula cualquier diferencia sin cortar el ciclo.",
    },
    {
      type: "fill_blank",
      prompt: "Completa el operador que acumula diferencias y el valor que significa \"iguales\".",
      template: `int diferencia = 0;
for (int i = 0; i < a.Length; i++)
{
    diferencia {{0}}= a[i] ^ b[i];
}
return diferencia == {{1}};`,
      blanks: [{ answer: "|" }, { answer: "0" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Verificar un token sin filtrar tiempo

Primera línea: el token secreto. Segunda línea: \`n\`. Después \`n\` intentos.

Para cada intento:

- Si su longitud es distinta a la del secreto → \`NO COINCIDE | longitud distinta\` (para valores de longitud fija, como hashes, esto no filtra nada útil).
- Si no, compara en tiempo constante, **contando** cuántos caracteres revisaste, e imprime \`COINCIDE | comparaciones: <k>\` o \`NO COINCIDE | comparaciones: <k>\`.

Una comparación correcta en tiempo constante siempre revisa todos los caracteres.`,
        starterCode: `using System;

class Program
{
    static bool IgualesTiempoConstante(string a, string b, out int comparaciones)
    {
        comparaciones = 0;
        // TODO: recorre todo, acumula diferencias y cuenta
        return false;
    }

    static void Main()
    {
        string secreto = Console.ReadLine();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string intento = Console.ReadLine();
            // TODO
        }
    }
}`,
        solutionCode: `using System;

class Program
{
    static bool IgualesTiempoConstante(string a, string b, out int comparaciones)
    {
        comparaciones = 0;
        int diferencia = 0;
        for (int i = 0; i < a.Length; i++)
        {
            diferencia |= a[i] ^ b[i];
            comparaciones++;
        }
        return diferencia == 0;
    }

    static void Main()
    {
        string secreto = Console.ReadLine();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string intento = Console.ReadLine();
            if (intento.Length != secreto.Length)
            {
                Console.WriteLine("NO COINCIDE | longitud distinta");
                continue;
            }
            int comparaciones;
            bool ok = IgualesTiempoConstante(secreto, intento, out comparaciones);
            Console.WriteLine((ok ? "COINCIDE" : "NO COINCIDE") + " | comparaciones: " + comparaciones);
        }
    }
}`,
        hints: [
          "¿Qué instrucción del ciclo ingenuo NO debe aparecer aquí?",
          "Nada de `break` ni `return` dentro del ciclo: siempre se recorre completo.",
          "Revisa la longitud en `Main` antes de llamar a la comparación.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: "A1B2C3D4\n3\nA1B2C3D4\nX1B2C3D4\nA1B2\n",
            expectedStdout:
              "COINCIDE | comparaciones: 8\nNO COINCIDE | comparaciones: 8\nNO COINCIDE | longitud distinta\n",
            visible: true,
            description: "Igual, distinto al inicio y más corto",
          },
          {
            stdin: "abc\n2\nabd\nabc\n",
            expectedStdout: "NO COINCIDE | comparaciones: 3\nCOINCIDE | comparaciones: 3\n",
            visible: false,
            description: "Diferencia al final",
          },
          {
            stdin: "Z\n2\nz\nZZ\n",
            expectedStdout: "NO COINCIDE | comparaciones: 1\nNO COINCIDE | longitud distinta\n",
            visible: false,
            description: "Mayúsculas importan; longitud distinta",
          },
        ],
      },
    },
  ],
});
