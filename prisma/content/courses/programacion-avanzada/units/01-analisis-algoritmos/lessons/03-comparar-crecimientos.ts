import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "comparar-crecimientos",
  title: "O(log n) contra O(n) contra O(n²)",
  description:
    "Compara cuánto crece cada orden cuando los datos se multiplican y reconoce el costo de dos ciclos anidados.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# La diferencia aparece con datos grandes

| n | log₂ n | n | n² |
| --- | --- | --- | --- |
| 10 | ≈ 3 | 10 | 100 |
| 1,000 | ≈ 10 | 1,000 | 1,000,000 |
| 1,000,000 | ≈ 20 | 1,000,000 | 10¹² |

Con 10 alumnos cualquier algoritmo sirve. Con el padrón completo del estado, un O(n²) ya no termina a tiempo.

Regla práctica: si **duplicas n**, un O(n) tarda el doble y un O(n²) tarda **cuatro veces** más.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int[] precios = { 1, 2, 3, 4, 5 };
        int objetivo = 6;
        int pares = 0;
        int comparaciones = 0;

        for (int i = 0; i < precios.Length; i++)
        {
            for (int j = i + 1; j < precios.Length; j++)
            {
                comparaciones++;
                if (precios[i] + precios[j] == objetivo)
                {
                    pares++;
                }
            }
        }

        Console.WriteLine("Pares: " + pares);
        Console.WriteLine("Comparaciones: " + comparaciones);
    }
}`,
      explanation:
        "El ciclo interno empieza en `i + 1` para no repetir pares. Con 5 elementos se revisan 4 + 3 + 2 + 1 = 10 pares, es decir n(n−1)/2: sigue siendo O(n²). Suman 6 los pares (1, 5) y (2, 4).",
      runnable: true,
      expectedOutput: `Pares: 2
Comparaciones: 10`,
    },
    {
      type: "quiz",
      question:
        "Un reporte O(n²) tarda 2 segundos con 1,000 registros. ¿Cuánto tardará, aproximadamente, con 2,000?",
      options: ["2 segundos", "4 segundos", "8 segundos", "16 segundos"],
      correctIndex: 2,
      feedbackPerOption: [
        "Eso sería O(1): el tiempo no dependería de los datos.",
        "Duplicar el tiempo corresponde a O(n), no a O(n²).",
        "",
        "Eso pasaría con O(n⁴) o al cuadruplicar n.",
      ],
      explanation:
        "Al duplicar n, n² se multiplica por 4: 2 s × 4 = 8 s.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el ciclo interno para que revise cada par UNA sola vez (sin comparar un elemento consigo mismo): escribe dónde empieza `j`.",
      template: `for (int i = 0; i < n; i++)
{
    for (int j = {{0}}; j < n; j++)
    {
        comparaciones++;
    }
}`,
      blanks: [{ answer: "i + 1", pattern: "i\\s*\\+\\s*1" }],
      explanation: "Si j empezara en 0 contarías cada par dos veces y también (i, i).",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Pares que suman K

En la tienda escolar quieren saber cuántas combinaciones de **dos productos distintos** cuestan exactamente \`K\` pesos. Resuélvelo con dos ciclos anidados (\`j\` empieza en \`i + 1\`) y cuenta las comparaciones.

**Entrada**
- Línea 1: \`n\` (n ≥ 1).
- Línea 2: \`n\` precios enteros separados por espacio.
- Línea 3: \`K\`.

**Salida**
\`\`\`
Pares: <cantidad de pares i < j con precio[i] + precio[j] == K>
Comparaciones: <pares revisados>
\`\`\`

**Ejemplo:** \`5\`, \`1 2 3 4 5\`, \`6\` → \`Pares: 2\` y \`Comparaciones: 10\`.`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] precios = new int[n];
        for (int i = 0; i < n; i++)
        {
            precios[i] = int.Parse(partes[i]);
        }
        int k = int.Parse(Console.ReadLine());

        int pares = 0;
        int comparaciones = 0;
        // TODO: dos ciclos anidados, j desde i + 1

        Console.WriteLine("Pares: " + pares);
        Console.WriteLine("Comparaciones: " + comparaciones);
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] precios = new int[n];
        for (int i = 0; i < n; i++)
        {
            precios[i] = int.Parse(partes[i]);
        }
        int k = int.Parse(Console.ReadLine());

        int pares = 0;
        int comparaciones = 0;
        for (int i = 0; i < n; i++)
        {
            for (int j = i + 1; j < n; j++)
            {
                comparaciones++;
                if (precios[i] + precios[j] == k)
                {
                    pares++;
                }
            }
        }

        Console.WriteLine("Pares: " + pares);
        Console.WriteLine("Comparaciones: " + comparaciones);
    }
}`,
        hints: [
          "¿Cuántos pares distintos se pueden formar con n elementos?",
          "Cuenta una comparación cada vez que evalúas `precios[i] + precios[j] == k`.",
          "Con n = 1 no hay pares: ambos contadores quedan en 0.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            visible: true,
            stdin: "5\n1 2 3 4 5\n6\n",
            expectedStdout: "Pares: 2\nComparaciones: 10\n",
            description: "Ejemplo del enunciado",
          },
          {
            visible: false,
            stdin: "4\n2 2 2 2\n4\n",
            expectedStdout: "Pares: 6\nComparaciones: 6\n",
            description: "Todos los pares suman K",
          },
          {
            visible: false,
            stdin: "3\n1 5 9\n100\n",
            expectedStdout: "Pares: 0\nComparaciones: 3\n",
            description: "Ningún par",
          },
          {
            visible: false,
            stdin: "1\n5\n10\n",
            expectedStdout: "Pares: 0\nComparaciones: 0\n",
            description: "Un solo producto",
          },
        ],
      },
    },
  ],
});
