import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "entrenamiento-y-prueba",
  title: "Conjuntos de entrenamiento y prueba",
  description:
    "Separa los datos para evaluar con ejemplos que el modelo nunca vio y detecta desbalances entre ambos conjuntos.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# No te califiques con el examen que ya viste

Si evalúas un modelo con los mismos ejemplos que usó para aprender, la nota sale inflada: puede haberlos **memorizado** (sobreajuste). Por eso los datos se dividen:

- **Entrenamiento** (p. ej. 70–80 %): con estos aprende el modelo.
- **Prueba** (el resto): se guardan y sólo se usan al final para medir.

En proyectos reales primero se **barajan** las filas (con una semilla fija para poder repetir el experimento). En este curso la división es determinista: las primeras \`⌊n · p / 100⌋\` filas son de entrenamiento y el resto de prueba.

Revisa siempre que la proporción de clases sea parecida en ambos: si la prueba sólo tiene una clase, la medición no dice mucho.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<int> ids = Enumerable.Range(1, 10).ToList();
        int porcentaje = 70;
        int nEntrenamiento = ids.Count * porcentaje / 100;

        List<int> entrenamiento = ids.Take(nEntrenamiento).ToList();
        List<int> prueba = ids.Skip(nEntrenamiento).ToList();

        Console.WriteLine("Entrenamiento: " + string.Join(" ", entrenamiento));
        Console.WriteLine("Prueba: " + string.Join(" ", prueba));
    }
}`,
      explanation:
        "La división entera `10 * 70 / 100` da 7. `Take` toma las primeras 7 filas y `Skip` se salta esas 7 y devuelve el resto.",
      runnable: true,
      expectedOutput: `Entrenamiento: 1 2 3 4 5 6 7
Prueba: 8 9 10`,
    },
    {
      type: "quiz",
      question: "Un modelo tiene 99 % de exactitud en entrenamiento y 60 % en prueba. ¿Qué indica?",
      options: [
        "Que el conjunto de prueba está mal capturado.",
        "Sobreajuste: memorizó el entrenamiento y no generaliza.",
        "Que hay que evaluar sólo con entrenamiento.",
        "Que el modelo es excelente.",
      ],
      correctIndex: 1,
      explanation: "Una brecha grande entre entrenamiento y prueba es la señal clásica de sobreajuste.",
    },
    {
      type: "fill_blank",
      prompt: "Calcula el tamaño del entrenamiento con división entera y obtén la prueba **saltándote** esas filas.",
      template: `int nEntrenamiento = n * porcentaje {{0}} 100;
List<string> prueba = datos.{{1}}(nEntrenamiento).ToList();`,
      blanks: [
        { answer: "/", hint: "División." },
        { answer: "Skip", hint: "Método de LINQ que se salta elementos." },
      ],
    },
    {
      type: "matching",
      prompt: "Relaciona cada concepto.",
      pairs: [
        { left: "Sobreajuste", right: "Memorizar el entrenamiento y fallar con datos nuevos" },
        { left: "Fuga de datos", right: "Que información de prueba se cuele al entrenamiento" },
        { left: "Conjunto de entrenamiento", right: "Ejemplos con los que el modelo aprende" },
        { left: "Conjunto de prueba", right: "Ejemplos reservados para medir al final" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## División y balance de clases

**Entrada**
- Línea 1: \`n p\` (número de filas y porcentaje de entrenamiento).
- Siguientes \`n\` líneas: \`id etiqueta\`, con etiqueta \`SI\` o \`NO\`.

Las primeras \`n * p / 100\` filas (división entera) son de entrenamiento; el resto, de prueba.

**Salida**
\`\`\`
Entrenamiento: k | SI=a NO=b
Prueba: m | SI=c NO=d
\`\`\``,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        string[] np = Console.ReadLine().Split(' ');
        int n = int.Parse(np[0]);
        int p = int.Parse(np[1]);
        int nEntrenamiento = n * p / 100;
        int siE = 0, noE = 0, siP = 0, noP = 0;
        for (int i = 0; i < n; i++)
        {
            string[] fila = Console.ReadLine().Split(' ');
            string etiqueta = fila[1];
            // TODO: cuenta en el conjunto que corresponde
        }
        // TODO: imprime las dos líneas
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        string[] np = Console.ReadLine().Split(' ');
        int n = int.Parse(np[0]);
        int p = int.Parse(np[1]);
        int nEntrenamiento = n * p / 100;
        int siE = 0, noE = 0, siP = 0, noP = 0;
        for (int i = 0; i < n; i++)
        {
            string[] fila = Console.ReadLine().Split(' ');
            string etiqueta = fila[1];
            bool esSi = etiqueta == "SI";
            if (i < nEntrenamiento)
            {
                if (esSi) siE++; else noE++;
            }
            else
            {
                if (esSi) siP++; else noP++;
            }
        }
        Console.WriteLine("Entrenamiento: " + nEntrenamiento + " | SI=" + siE + " NO=" + noE);
        Console.WriteLine("Prueba: " + (n - nEntrenamiento) + " | SI=" + siP + " NO=" + noP);
    }
}`,
        hints: [
          "¿Cómo sabes, sólo con el índice `i`, a qué conjunto pertenece una fila?",
          "Si `i < nEntrenamiento` es de entrenamiento.",
          "Ojo con la división entera: `3 * 50 / 100` es 1.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: "6 70\nA1 SI\nA2 SI\nA3 NO\nA4 SI\nA5 NO\nA6 NO\n",
            expectedStdout: "Entrenamiento: 4 | SI=3 NO=1\nPrueba: 2 | SI=0 NO=2\n",
            visible: true,
            description: "La prueba quedó sin positivos",
          },
          {
            stdin: "5 80\nB1 NO\nB2 SI\nB3 NO\nB4 SI\nB5 SI\n",
            expectedStdout: "Entrenamiento: 4 | SI=2 NO=2\nPrueba: 1 | SI=1 NO=0\n",
            visible: false,
            description: "80 %",
          },
          {
            stdin: "3 50\nC1 SI\nC2 SI\nC3 NO\n",
            expectedStdout: "Entrenamiento: 1 | SI=1 NO=0\nPrueba: 2 | SI=1 NO=1\n",
            visible: false,
            description: "División entera hacia abajo",
          },
          {
            stdin: "4 100\nD1 NO\nD2 NO\nD3 SI\nD4 NO\n",
            expectedStdout: "Entrenamiento: 4 | SI=1 NO=3\nPrueba: 0 | SI=0 NO=0\n",
            visible: false,
            description: "Todo para entrenamiento",
          },
        ],
      },
    },
  ],
});
