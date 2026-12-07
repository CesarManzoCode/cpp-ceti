import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "resolucion-de-conflictos",
  title: "Conjunto de conflicto y estrategias",
  description:
    "Cuando varias reglas se pueden disparar a la vez, elige una con prioridad, orden o especificidad.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Varias reglas, una acción

Si varias reglas se cumplen al mismo tiempo forman el **conjunto de conflicto**. Cuando las conclusiones son **acciones** (encender, alarmar, recomendar) hay que elegir **una**. Estrategias comunes:

| Estrategia | Elige… |
| --- | --- |
| **Orden** | la primera regla de la lista |
| **Prioridad** | la de mayor prioridad numérica |
| **Especificidad** | la que tiene **más condiciones** (es más específica) |

La especificidad es útil para excepciones: \`alumno => credencial\` es general; \`alumno promedio_alto sin_adeudos => beca_completa\` es específica y debe ganar cuando aplica.`,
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
        HashSet<string> hechos = new HashSet<string> { "temperatura_alta", "humo" };
        string[][] condiciones = {
            new string[] { "temperatura_alta" },
            new string[] { "temperatura_alta", "humo" },
            new string[] { "humo" }
        };
        string[] conclusiones = { "encender_ventilador", "activar_alarma", "abrir_ventanas" };
        int[] prioridad = { 1, 5, 3 };

        List<int> candidatas = new List<int>();
        for (int i = 0; i < conclusiones.Length; i++)
        {
            if (condiciones[i].All(c => hechos.Contains(c))) candidatas.Add(i);
        }
        Console.WriteLine("Conjunto de conflicto: " + string.Join(" ", candidatas.Select(i => "R" + (i + 1))));

        int elegida = candidatas[0];
        foreach (int i in candidatas)
        {
            if (prioridad[i] > prioridad[elegida]) elegida = i;
        }
        Console.WriteLine("Elegida: R" + (elegida + 1) + " -> " + conclusiones[elegida]);
    }
}`,
      explanation:
        "Las tres reglas se cumplen. Por prioridad gana R2 (5). Con estrategia de orden habría ganado R1, y con especificidad también R2 (tiene dos condiciones).",
      runnable: true,
      expectedOutput: `Conjunto de conflicto: R1 R2 R3
Elegida: R2 -> activar_alarma`,
    },
    {
      type: "quiz",
      question: "Con la estrategia de **especificidad**, ¿qué regla gana?",
      options: [
        "La que aparece primero.",
        "La que tiene más condiciones.",
        "La que tiene la conclusión más larga.",
        "La que se disparó menos veces.",
      ],
      correctIndex: 1,
      explanation:
        "Más condiciones = situación más particular. Así una excepción gana sobre la regla general.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada situación con la estrategia que la resuelve.",
      pairs: [
        { left: "La alarma de humo debe ganar siempre", right: "Prioridad" },
        { left: "La beca completa gana a la credencial", right: "Especificidad" },
        { left: "Se respeta el orden en que el experto dictó las reglas", right: "Orden" },
        { left: "Todas las reglas que se cumplen ahora", right: "Conjunto de conflicto" },
      ],
    },
    {
      type: "fill_blank",
      prompt:
        "Elige la regla más específica. Para que en un empate se conserve la **primera**, la comparación debe ser estricta.",
      template: `Regla mejor = null;
foreach (Regla r in {{0}})
{
    if (mejor == null || r.Condiciones.Length {{1}} mejor.Condiciones.Length)
        mejor = r;
}`,
      blanks: [
        { answer: "candidatas", hint: "Sólo se elige entre las que se cumplen." },
        { answer: ">", hint: "Estrictamente mayor." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Becas por especificidad

Control escolar tiene reglas de apoyos. Determina el conjunto de conflicto y elige por **especificidad**.

Las reglas se numeran \`R1\`, \`R2\`, … en el orden de entrada. Elegida: la candidata con **más condiciones**; empate → la de menor número.

**Entrada**
- Línea 1: hechos del alumno.
- Línea 2: \`n\`.
- Siguientes \`n\` líneas: \`c1 c2 ... => conclusion\`.

**Salida**
\`\`\`
Candidatas: R1 R3
Elegida: R3 -> conclusion
\`\`\`
Si ninguna se cumple: \`Candidatas: ninguna\` y \`Elegida: ninguna\`.`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        HashSet<string> hechos = new HashSet<string>(
            Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
        int n = int.Parse(Console.ReadLine());
        List<string[]> condiciones = new List<string[]>();
        List<string> conclusiones = new List<string>();
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(new string[] { "=>" }, StringSplitOptions.None);
            condiciones.Add(partes[0].Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
            conclusiones.Add(partes[1].Trim());
        }
        // TODO: candidatas y elección por especificidad
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        HashSet<string> hechos = new HashSet<string>(
            Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
        int n = int.Parse(Console.ReadLine());
        List<string[]> condiciones = new List<string[]>();
        List<string> conclusiones = new List<string>();
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(new string[] { "=>" }, StringSplitOptions.None);
            condiciones.Add(partes[0].Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
            conclusiones.Add(partes[1].Trim());
        }

        List<int> candidatas = new List<int>();
        for (int i = 0; i < n; i++)
        {
            if (condiciones[i].All(c => hechos.Contains(c))) candidatas.Add(i);
        }
        if (candidatas.Count == 0)
        {
            Console.WriteLine("Candidatas: ninguna");
            Console.WriteLine("Elegida: ninguna");
            return;
        }
        Console.WriteLine("Candidatas: " + string.Join(" ", candidatas.Select(i => "R" + (i + 1))));
        int elegida = candidatas[0];
        foreach (int i in candidatas)
        {
            if (condiciones[i].Length > condiciones[elegida].Length) elegida = i;
        }
        Console.WriteLine("Elegida: R" + (elegida + 1) + " -> " + conclusiones[elegida]);
    }
}`,
        hints: [
          "¿Qué lista necesitas antes de poder elegir?",
          "Guarda los índices de las reglas que se cumplen y muéstralos como `R` + (índice + 1).",
          "Para conservar la primera en un empate usa `>` y no `>=`.",
        ],
        difficulty: "medium",
        xpReward: 26,
        testCases: [
          {
            stdin: "alumno promedio_alto sin_adeudos\n4\nalumno => credencial\nalumno promedio_alto => beca_parcial\nalumno promedio_alto sin_adeudos => beca_completa\negresado => titulo\n",
            expectedStdout: "Candidatas: R1 R2 R3\nElegida: R3 -> beca_completa\n",
            visible: true,
            description: "Gana la más específica",
          },
          {
            stdin: "a b\n3\na => x\nb => y\nc => z\n",
            expectedStdout: "Candidatas: R1 R2\nElegida: R1 -> x\n",
            visible: false,
            description: "Empate: gana la primera",
          },
          {
            stdin: "a\n2\nb => x\nc => y\n",
            expectedStdout: "Candidatas: ninguna\nElegida: ninguna\n",
            visible: false,
            description: "Conjunto de conflicto vacío",
          },
          {
            stdin: "a b c\n3\na => x\nb c => y\na b => z\n",
            expectedStdout: "Candidatas: R1 R2 R3\nElegida: R2 -> y\n",
            visible: false,
            description: "Empate entre dos de dos condiciones",
          },
        ],
      },
    },
  ],
});
