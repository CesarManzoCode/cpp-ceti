import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "ci-xp-kanban",
  title: "Integración continua, pareja y refactor: XP junto a Scrum y Kanban",
  description:
    "Simula una integración continua que detecta commits rotos y compara Scrum, XP y Kanban.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `**XP** (*Extreme Programming*) es un método ágil centrado en prácticas técnicas que muchos equipos Scrum adoptan:

- **Integración continua (CI):** cada commit a la rama principal se compila y se prueba automáticamente. Si algo se rompe, arreglarlo es la prioridad del equipo.
- **Programación en pareja:** dos personas, un teclado; una escribe y la otra revisa y piensa en el siguiente paso. Menos errores y el conocimiento se reparte.
- **Refactorización:** mejorar el diseño en pasos pequeños, protegidos por pruebas (lo viste con SOLID en MM I).
- **TDD** y **entregas pequeñas**.

Comparación rápida: **Scrum** organiza el trabajo (sprints, responsabilidades, eventos); **XP** dice cómo programar con calidad; **Kanban** gestiona el flujo con límites WIP. Se combinan sin problema.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string[] commits = { "c1", "c2", "c3" };
        bool[] compila = { true, true, false };
        int[] fallas = { 0, 2, 0 };

        for (int i = 0; i < commits.Length; i++)
        {
            string estado;
            if (!compila[i])
            {
                estado = "ROJO (no compila)";
            }
            else if (fallas[i] > 0)
            {
                estado = "ROJO (" + fallas[i] + " pruebas fallan)";
            }
            else
            {
                estado = "VERDE";
            }
            Console.WriteLine(commits[i] + ": " + estado);
        }
    }
}`,
      explanation: "La CI primero compila y luego corre las pruebas; si no compila, ni siquiera se ejecutan.",
      runnable: true,
      expectedOutput: `c1: VERDE
c2: ROJO (2 pruebas fallan)
c3: ROJO (no compila)`,
    },
    {
      type: "matching",
      prompt: "Empareja cada enfoque o práctica con su foco principal.",
      pairs: [
        { left: "Scrum", right: "Sprints, responsabilidades y eventos para organizar el trabajo" },
        { left: "XP", right: "Prácticas técnicas: TDD, pareja, integración continua" },
        { left: "Kanban", right: "Flujo continuo con límites WIP" },
        { left: "Integración continua", right: "Compilar y probar automáticamente cada commit" },
      ],
      explanation: "No compiten: Scrum da el ritmo, XP la calidad técnica y Kanban la disciplina del flujo.",
    },
    {
      type: "quiz",
      question: "¿Cuál es un beneficio directo de la programación en pareja?",
      options: [
        "Se escribe el doble de código",
        "Los errores se detectan mientras se escribe y el conocimiento no queda en una sola persona",
        "Ya no se necesitan pruebas",
        "El Scrum Master puede supervisar mejor",
      ],
      correctIndex: 1,
      explanation: "Es una revisión de código continua y una forma natural de enseñar el sistema a más personas.",
    },
    {
      type: "fill_blank",
      prompt: "Completa: un commit es rojo si hay más de 0 pruebas fallidas, y la racha roja vuelve a 0 con un commit verde.",
      template: `if (!compila) estado = "ROJO: no compila";
else if (fallas > {{0}}) estado = "ROJO: pruebas fallidas = " + fallas;
else estado = "VERDE";

racha = esRojo ? racha + 1 : {{1}};`,
      blanks: [{ answer: "0" }, { answer: "0" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Pipeline de integración continua

**Entrada:** una línea con \`n\`; después \`n\` commits en orden: \`commit|autor|compila|fallas\` (compila es \`SI\` o \`NO\`).

**Estado de cada commit:**
- Si no compila: \`ROJO: no compila\` (no importa el número de fallas).
- Si compila y \`fallas > 0\`: \`ROJO: pruebas fallidas = F\`.
- Si no: \`VERDE\`.

**Salida:**
1. Por commit: \`commit (autor): ESTADO\`.
2. \`Racha roja más larga: r\` (máximo de commits rojos consecutivos).
3. \`Estado de main: VERDE\` o \`Estado de main: ROJO\`, según el último commit.`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int racha = 0;
        int peor = 0;
        bool ultimoRojo = false;

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            string commit = p[0];
            string autor = p[1];
            bool compila = p[2] == "SI";
            int fallas = int.Parse(p[3]);
            // TODO: decide el estado, imprímelo y actualiza la racha
        }

        // TODO: imprime la racha y el estado de main
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int racha = 0;
        int peor = 0;
        bool ultimoRojo = false;

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            string commit = p[0];
            string autor = p[1];
            bool compila = p[2] == "SI";
            int fallas = int.Parse(p[3]);

            string estado;
            bool esRojo = true;
            if (!compila)
            {
                estado = "ROJO: no compila";
            }
            else if (fallas > 0)
            {
                estado = "ROJO: pruebas fallidas = " + fallas;
            }
            else
            {
                estado = "VERDE";
                esRojo = false;
            }
            Console.WriteLine(commit + " (" + autor + "): " + estado);

            racha = esRojo ? racha + 1 : 0;
            if (racha > peor)
            {
                peor = racha;
            }
            ultimoRojo = esRojo;
        }

        Console.WriteLine("Racha roja más larga: " + peor);
        Console.WriteLine("Estado de main: " + (ultimoRojo ? "ROJO" : "VERDE"));
    }
}`,
        hints: [
          "¿Qué se revisa primero: si compila o si fallan pruebas?",
          "La racha suma 1 con cada commit rojo y vuelve a 0 con uno verde; guarda el máximo.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "4\na1|Ana|SI|0\nb2|Luis|SI|2\nc3|Mara|NO|0\nd4|Ana|SI|0\n",
            expectedStdout:
              "a1 (Ana): VERDE\nb2 (Luis): ROJO: pruebas fallidas = 2\nc3 (Mara): ROJO: no compila\nd4 (Ana): VERDE\nRacha roja más larga: 2\nEstado de main: VERDE\n",
            visible: true,
            description: "Dos rojos seguidos y se recupera",
          },
          {
            stdin: "2\nx1|Ivan|SI|0\nx2|Sofi|SI|0\n",
            expectedStdout: "x1 (Ivan): VERDE\nx2 (Sofi): VERDE\nRacha roja más larga: 0\nEstado de main: VERDE\n",
            visible: false,
            description: "Todo verde",
          },
          {
            stdin: "3\nq1|Teo|NO|3\nq2|Teo|SI|1\nq3|Uri|SI|1\n",
            expectedStdout:
              "q1 (Teo): ROJO: no compila\nq2 (Teo): ROJO: pruebas fallidas = 1\nq3 (Uri): ROJO: pruebas fallidas = 1\nRacha roja más larga: 3\nEstado de main: ROJO\n",
            visible: false,
            description: "Main roto al final",
          },
        ],
      },
    },
  ],
});
