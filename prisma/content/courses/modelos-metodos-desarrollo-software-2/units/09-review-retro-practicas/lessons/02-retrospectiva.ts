import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "retrospectiva",
  title: "Retrospectiva: de las ideas a las acciones",
  description:
    "Conduce una retrospectiva con votación por puntos y conviértela en acciones de mejora concretas.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `La **Sprint Retrospective** cierra el sprint. El equipo inspecciona **cómo trabajó** (personas, interacciones, herramientas, la DoD) y decide qué mejorar.

Formatos comunes:
- **Empezar / Dejar / Continuar** (*Start / Stop / Continue*).
- **4L:** lo que nos gustó, aprendimos, faltó y anhelamos.
- **Velero:** viento (lo que impulsa), anclas (lo que frena), rocas (riesgos).

Como suelen salir muchas ideas, se usa **votación por puntos**: cada quien reparte unos votos y se eligen las **1 o 2 más votadas**. Una buena acción es concreta y tiene responsable: "Ana revisa los PR antes de las 2 pm", no "comunicarnos mejor".`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string[] ideas = { "Revisar PR antes de las 2 pm", "Pair programming en tareas difíciles", "Daily de pie" };
        int[] votosEmitidos = { 0, 1, 1, 2, 1 };

        int[] conteo = new int[ideas.Length];
        foreach (int indice in votosEmitidos)
        {
            conteo[indice]++;
        }

        for (int i = 0; i < ideas.Length; i++)
        {
            Console.WriteLine(ideas[i] + ": " + conteo[i]);
        }
    }
}`,
      explanation: "Cada voto es el índice de una idea; un arreglo de conteos acumula cuántos recibió cada una.",
      runnable: true,
      expectedOutput: `Revisar PR antes de las 2 pm: 1
Pair programming en tareas difíciles: 3
Daily de pie: 1`,
    },
    {
      type: "code_completion",
      prompt: "Ordena las fases de una retrospectiva.",
      lines: [
        "Preparar el ambiente",
        "Recopilar datos del sprint",
        "Generar ideas de mejora",
        "Decidir qué acciones tomar",
        "Cerrar la retrospectiva",
      ],
      explanation: "Primero se crea confianza y se miran los hechos; sólo después se proponen y eligen mejoras.",
    },
    {
      type: "quiz",
      question: "¿Cuál es una buena acción de mejora para el siguiente sprint?",
      options: [
        "Comunicarnos mejor",
        "Ser más responsables",
        "Luis prepara el ambiente de pruebas antes del día 2 del sprint",
        "Trabajar más horas",
      ],
      correctIndex: 2,
      explanation: "Es concreta, tiene responsable y fecha: en la próxima retro se puede revisar si se cumplió.",
    },
    {
      type: "fill_blank",
      prompt: "Los votos llegan numerados desde 1. Completa la conversión a índice de arreglo y el conteo.",
      template: `for (int j = 0; j < m; j++)
{
    int indice = int.Parse(v[j]) - {{0}};
    votos[{{1}}]++;
}`,
      blanks: [{ answer: "1" }, { answer: "indice" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Votación por puntos

**Entrada:**
1. Una línea con \`n\`; después \`n\` líneas, una idea por línea.
2. Una línea con \`m\`, el número de votos.
3. Una línea con \`m\` números de idea (desde 1) separados por espacio (vacía si \`m\` es 0).

**Salida:** las (hasta) 2 ideas con más votos, de mayor a menor; los empates conservan el orden de entrada. Las ideas con 0 votos no se eligen.
\`\`\`
Acción 1: idea [votos]
Acción 2: idea [votos]
\`\`\`
Si ninguna idea tiene votos: \`Sin votos: repitan la votación\`.`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] ideas = new string[n];
        for (int i = 0; i < n; i++)
        {
            ideas[i] = Console.ReadLine();
        }

        int m = int.Parse(Console.ReadLine());
        string linea = Console.ReadLine();
        int[] votos = new int[n];
        // TODO: cuenta los votos (si m > 0)

        // TODO: elige hasta 2 acciones con votos
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] ideas = new string[n];
        for (int i = 0; i < n; i++)
        {
            ideas[i] = Console.ReadLine();
        }

        int m = int.Parse(Console.ReadLine());
        string linea = Console.ReadLine();
        int[] votos = new int[n];
        if (m > 0)
        {
            string[] v = linea.Split(' ');
            for (int j = 0; j < m; j++)
            {
                int indice = int.Parse(v[j]) - 1;
                votos[indice]++;
            }
        }

        List<int> elegidas = Enumerable.Range(0, n)
            .OrderByDescending(x => votos[x])
            .Where(x => votos[x] > 0)
            .Take(2)
            .ToList();

        if (elegidas.Count == 0)
        {
            Console.WriteLine("Sin votos: repitan la votación");
            return;
        }

        for (int k = 0; k < elegidas.Count; k++)
        {
            int idea = elegidas[k];
            Console.WriteLine("Acción " + (k + 1) + ": " + ideas[idea] + " [" + votos[idea] + "]");
        }
    }
}`,
        hints: [
          "¿Qué índice del arreglo corresponde a la idea número 1?",
          "Ordena los índices por votos con `OrderByDescending`, filtra los que tienen 0 y toma 2.",
          "Si `m` es 0, la línea de votos viene vacía: no la separes.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "3\nRevisar PR el mismo dia\nDefinir mejor los criterios\nDaily a las 9\n5\n2 1 2 3 2\n",
            expectedStdout: "Acción 1: Definir mejor los criterios [3]\nAcción 2: Revisar PR el mismo dia [1]\n",
            visible: true,
            description: "Empate en el segundo lugar",
          },
          {
            stdin: "2\nMenos juntas\nMas pruebas\n0\n\n",
            expectedStdout: "Sin votos: repitan la votación\n",
            visible: false,
            description: "Nadie votó",
          },
          {
            stdin: "4\nA\nB\nC\nD\n3\n4 4 3\n",
            expectedStdout: "Acción 1: D [2]\nAcción 2: C [1]\n",
            visible: false,
            description: "Ganan las últimas ideas",
          },
          {
            stdin: "1\nPairing los viernes\n2\n1 1\n",
            expectedStdout: "Acción 1: Pairing los viernes [2]\n",
            visible: false,
            description: "Una sola idea",
          },
        ],
      },
    },
  ],
});
