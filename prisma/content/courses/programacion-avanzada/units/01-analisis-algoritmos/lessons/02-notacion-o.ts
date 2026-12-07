import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "notacion-o",
  title: "Notación O grande",
  description:
    "Resume cuántas operaciones hace un algoritmo con O(1), O(log n), O(n) y O(n²): quédate con el término que domina.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Quédate con lo que crece más rápido

Si un algoritmo hace \`3n² + 5n + 20\` operaciones, para n grande el término \`n²\` se come a los demás. La notación O resume eso:

1. Quita las constantes que multiplican: \`3n²\` → \`n²\`.
2. Quédate con el término dominante: \`n² + 5n + 20\` → \`n²\`.

Resultado: **O(n²)**.

| Patrón de código | Orden |
| --- | --- |
| Una operación sin ciclo | O(1) |
| Un ciclo que divide \`n\` entre 2 | O(log n) |
| Un ciclo de 0 a n | O(n) |
| Dos ciclos anidados de 0 a n | O(n²) |`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int n = 4;

        int lineal = 0;
        for (int i = 0; i < n; i++)
        {
            lineal++;
        }

        int cuadratico = 0;
        for (int i = 0; i < n; i++)
        {
            for (int j = 0; j < n; j++)
            {
                cuadratico++;
            }
        }

        int logaritmico = 0;
        for (int k = n; k > 1; k /= 2)
        {
            logaritmico++;
        }

        Console.WriteLine("O(n): " + lineal);
        Console.WriteLine("O(n^2): " + cuadratico);
        Console.WriteLine("O(log n): " + logaritmico);
    }
}`,
      explanation:
        "Con n = 4: el ciclo simple da 4 vueltas, los anidados 4 × 4 = 16 y el que divide entre 2 sólo 2 (k = 4, k = 2; con k = 1 se detiene).",
      runnable: true,
      expectedOutput: `O(n): 4
O(n^2): 16
O(log n): 2`,
    },
    {
      type: "quiz",
      question: "Un algoritmo hace `2n² + 100n + 7` operaciones. ¿Cuál es su orden?",
      options: ["O(n)", "O(n²)", "O(2n²)", "O(100n)"],
      correctIndex: 1,
      feedbackPerOption: [
        "El término `100n` parece grande, pero `n²` lo supera cuando n crece.",
        "",
        "Las constantes multiplicativas se eliminan: `2n²` se escribe `n²`.",
        "Para n = 1000, `2n²` ya vale 2,000,000 contra 100,000.",
      ],
      explanation:
        "Se elimina la constante 2 y los términos menores: queda O(n²).",
    },
    {
      type: "matching",
      prompt: "Relaciona cada conteo de operaciones con su orden.",
      pairs: [
        { left: "5n + 3", right: "O(n)" },
        { left: "n² / 2 + n", right: "O(n²)" },
        { left: "42", right: "O(1)" },
        { left: "3 · log₂ n + 1", right: "O(log n)" },
      ],
      explanation: "En todos los casos se descartan constantes y términos menores.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el ciclo logarítmico: el hueco 0 es el operador de la condición (sigue mientras k sea mayor que 1) y el hueco 1 es el operador compuesto que divide k entre 2.",
      template: `int pasos = 0;
for (int k = n; k {{0}} 1; k {{1}} 2)
{
    pasos++;
}`,
      blanks: [{ answer: ">" }, { answer: "/=" }],
      explanation:
        "Cada vuelta parte el problema a la mitad; por eso son log₂ n vueltas.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tres formas de crecer

Lee un entero \`n\` (1 ≤ n ≤ 1000) y **simula con ciclos** tres algoritmos, contando cuántas veces se ejecuta el cuerpo de cada uno:

1. Un ciclo \`for (i = 0; i < n; i++)\`.
2. Dos ciclos anidados de 0 a n.
3. Un ciclo que empieza en \`k = n\`, sigue mientras \`k > 1\` y hace \`k /= 2\` (división entera).

**Entrada:** una línea con \`n\`.

**Salida** (tres líneas, exactamente así):
\`\`\`
O(n): <conteo 1>
O(n^2): <conteo 2>
O(log n): <conteo 3>
\`\`\`

**Ejemplo:** con \`8\` imprime \`O(n): 8\`, \`O(n^2): 64\` y \`O(log n): 3\`.`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int lineal = 0;
        int cuadratico = 0;
        int logaritmico = 0;

        // TODO: simula los tres ciclos y cuenta sus vueltas

        Console.WriteLine("O(n): " + lineal);
        Console.WriteLine("O(n^2): " + cuadratico);
        Console.WriteLine("O(log n): " + logaritmico);
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int lineal = 0;
        int cuadratico = 0;
        int logaritmico = 0;

        for (int i = 0; i < n; i++)
        {
            lineal++;
        }

        for (int i = 0; i < n; i++)
        {
            for (int j = 0; j < n; j++)
            {
                cuadratico++;
            }
        }

        for (int k = n; k > 1; k /= 2)
        {
            logaritmico++;
        }

        Console.WriteLine("O(n): " + lineal);
        Console.WriteLine("O(n^2): " + cuadratico);
        Console.WriteLine("O(log n): " + logaritmico);
    }
}`,
        hints: [
          "¿Cuántas vueltas da el ciclo interno por CADA vuelta del externo?",
          "El tercer ciclo no avanza de uno en uno: su actualización es `k /= 2`.",
          "Con n = 1 el ciclo logarítmico no da ninguna vuelta porque 1 no es mayor que 1.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            visible: true,
            stdin: "8\n",
            expectedStdout: "O(n): 8\nO(n^2): 64\nO(log n): 3\n",
            description: "Potencia de 2",
          },
          {
            visible: false,
            stdin: "1\n",
            expectedStdout: "O(n): 1\nO(n^2): 1\nO(log n): 0\n",
            description: "Mínimo",
          },
          {
            visible: false,
            stdin: "10\n",
            expectedStdout: "O(n): 10\nO(n^2): 100\nO(log n): 3\n",
            description: "No es potencia de 2",
          },
          {
            visible: false,
            stdin: "1000\n",
            expectedStdout: "O(n): 1000\nO(n^2): 1000000\nO(log n): 9\n",
            description: "Entrada grande",
          },
        ],
      },
    },
  ],
});
