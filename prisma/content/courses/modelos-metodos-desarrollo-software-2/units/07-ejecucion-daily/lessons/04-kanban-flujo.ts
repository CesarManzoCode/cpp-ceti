import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "kanban-flujo",
  title: "Kanban como complemento: medir el flujo",
  description:
    "Calcula el tiempo de ciclo de cada tarjeta y su promedio para descubrir dónde se atora el trabajo.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `**Kanban** es un método para gestionar el flujo de trabajo. Sus prácticas centrales:

1. **Visualizar** el flujo en un tablero.
2. **Limitar el WIP** de cada columna.
3. **Gestionar el flujo**: medirlo y mejorarlo.

Muchos equipos Scrum lo usan **como complemento** dentro del sprint. Su métrica estrella es el **tiempo de ciclo**: cuántos días pasa una tarjeta desde que se empieza hasta que se termina.

En este curso: **ciclo = día de fin − día de inicio + 1** (una tarjeta empezada y terminada el mismo día tiene ciclo 1).

Más WIP casi siempre significa ciclos más largos: todo avanza un poco y nada termina.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string[] ids = { "H1", "H2", "H3" };
        int[] inicio = { 1, 2, 2 };
        int[] fin = { 4, 3, 7 };

        for (int i = 0; i < ids.Length; i++)
        {
            int ciclo = fin[i] - inicio[i] + 1;
            Console.WriteLine(ids[i] + ": ciclo " + ciclo);
        }
    }
}`,
      explanation: "H3 tardó 6 días: es la candidata para preguntar en la Daily qué la frenó.",
      runnable: true,
      expectedOutput: `H1: ciclo 4
H2: ciclo 2
H3: ciclo 6`,
    },
    {
      type: "matching",
      prompt: "Empareja cada concepto con su descripción.",
      pairs: [
        { left: "Sprint de duración fija", right: "Cadencia propia de Scrum" },
        { left: "Límite WIP por columna", right: "Práctica central de Kanban" },
        { left: "Tiempo de ciclo", right: "Días desde que se empieza una tarjeta hasta que se termina" },
        { left: "Throughput", right: "Tarjetas terminadas por unidad de tiempo" },
      ],
      explanation: "Scrum aporta la cadencia y las responsabilidades; Kanban aporta la disciplina del flujo.",
    },
    {
      type: "quiz",
      question: "El equipo sube su límite WIP de 3 a 8. ¿Qué es lo más probable?",
      options: [
        "El tiempo de ciclo baja",
        "El tiempo de ciclo sube porque hay más trabajo a medias compitiendo por atención",
        "Nada cambia",
        "Se eliminan los impedimentos",
      ],
      correctIndex: 1,
      explanation: "Con más trabajo simultáneo, cada tarjeta espera más: los ciclos se alargan.",
    },
    {
      type: "fill_blank",
      prompt: "Completa el ciclo (incluye el día de inicio) y el promedio con decimales.",
      template: `int ciclo = fin - inicio + {{0}};
suma += ciclo;
...
double promedio = (double)suma / {{1}};`,
      blanks: [{ answer: "1" }, { answer: "n" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tiempo de ciclo

**Entrada:** una línea con \`n\`; después \`n\` líneas \`id inicio fin\` (días, con \`fin >= inicio\`).

**Salida:**
1. Por tarjeta: \`id: ciclo c\`, con \`c = fin - inicio + 1\`.
2. \`Ciclo promedio: X.XX días\` (dos decimales, \`InvariantCulture\`).
3. \`Más lenta: id (ciclo c)\` con la tarjeta de mayor ciclo; si empatan, la primera.`,
        starterCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int suma = 0;
        int mayor = -1;
        string masLenta = "";

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            // TODO: calcula el ciclo, imprímelo y actualiza suma y mayor
        }

        // TODO: imprime el promedio y la más lenta
    }
}`,
        solutionCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int suma = 0;
        int mayor = -1;
        string masLenta = "";

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            string id = d[0];
            int ciclo = int.Parse(d[2]) - int.Parse(d[1]) + 1;
            Console.WriteLine(id + ": ciclo " + ciclo);

            suma += ciclo;
            if (ciclo > mayor)
            {
                mayor = ciclo;
                masLenta = id;
            }
        }

        double promedio = (double)suma / n;
        Console.WriteLine("Ciclo promedio: " + promedio.ToString("F2", CultureInfo.InvariantCulture) + " días");
        Console.WriteLine("Más lenta: " + masLenta + " (ciclo " + mayor + ")");
    }
}`,
        hints: [
          "¿Por qué se suma 1 al restar los días?",
          "Usa `>` (no `>=`) para quedarte con la primera en caso de empate.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "3\nH1 1 4\nH2 2 3\nH3 2 7\n",
            expectedStdout:
              "H1: ciclo 4\nH2: ciclo 2\nH3: ciclo 6\nCiclo promedio: 4.00 días\nMás lenta: H3 (ciclo 6)\n",
            visible: true,
            description: "Tres tarjetas",
          },
          {
            stdin: "2\nA 5 5\nB 1 10\n",
            expectedStdout: "A: ciclo 1\nB: ciclo 10\nCiclo promedio: 5.50 días\nMás lenta: B (ciclo 10)\n",
            visible: false,
            description: "Ciclo de un día",
          },
          {
            stdin: "3\nX 1 3\nY 2 4\nZ 3 4\n",
            expectedStdout:
              "X: ciclo 3\nY: ciclo 3\nZ: ciclo 2\nCiclo promedio: 2.67 días\nMás lenta: X (ciclo 3)\n",
            visible: false,
            description: "Empate en el máximo",
          },
        ],
      },
    },
  ],
});
