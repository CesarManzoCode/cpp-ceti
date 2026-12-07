import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "control-empirico",
  title: "Control empírico: transparencia, inspección y adaptación",
  description:
    "Decide con datos cuándo seguir y cuándo cambiar el proceso, y cuándo conviene un enfoque ágil.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `Scrum se apoya en el **empirismo**: se decide con lo que se observa, no con lo que se supuso. Tiene tres pilares:

1. **Transparencia:** el trabajo y sus resultados están a la vista de todos (tablero, incremento, métricas).
2. **Inspección:** se compara con frecuencia el resultado contra el objetivo.
3. **Adaptación:** si algo se desvía, se ajusta lo antes posible.

Sin transparencia la inspección engaña; sin adaptación la inspección es sólo un reporte.

¿Cuándo conviene? Si los requisitos y la tecnología son **claros** (una nómina conocida), un plan predictivo basta. Si hay **mucha incertidumbre** (una app nueva para la cafetería), el control empírico reduce el riesgo.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int[] defectos = { 2, 5, 4 };
        int maximo = 3;

        for (int i = 0; i < defectos.Length; i++)
        {
            string decision = defectos[i] > maximo ? "ADAPTAR" : "CONTINUAR";
            Console.WriteLine("Sprint " + (i + 1) + ": " + defectos[i] + " defectos -> " + decision);
        }
    }
}`,
      explanation:
        "La meta (máximo 3 defectos) es transparente; cada sprint se inspecciona contra ella y la decisión es una adaptación.",
      runnable: true,
      expectedOutput: `Sprint 1: 2 defectos -> CONTINUAR
Sprint 2: 5 defectos -> ADAPTAR
Sprint 3: 4 defectos -> ADAPTAR`,
    },
    {
      type: "matching",
      prompt: "Empareja cada pilar con un ejemplo del día a día.",
      pairs: [
        { left: "Transparencia", right: "El tablero muestra qué está bloqueado" },
        { left: "Inspección", right: "Comparar los defectos del sprint con la meta" },
        { left: "Adaptación", right: "Agregar revisión en pareja tras muchos errores" },
      ],
      explanation: "Los tres pilares funcionan en cadena: ver, revisar, ajustar.",
    },
    {
      type: "code_completion",
      prompt: "Ordena el ciclo empírico.",
      lines: [
        "Hacer visible el trabajo y sus resultados",
        "Comparar el resultado contra el objetivo",
        "Decidir y aplicar un ajuste",
        "Hacer visible el nuevo estado para la siguiente inspección",
      ],
      explanation: "El ciclo se repite: cada ajuste vuelve a quedar a la vista.",
    },
    {
      type: "quiz",
      question:
        "El equipo inspecciona su tablero cada día, pero varias tareas avanzan sin registrarse. ¿Qué pilar falla primero?",
      options: ["Adaptación", "Inspección", "Transparencia", "Ninguno"],
      correctIndex: 2,
      explanation:
        "Si el tablero no refleja la realidad, la inspección revisa una ficción y cualquier adaptación será a ciegas.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la decisión: si los defectos superan el máximo se adapta; si no, se continúa.",
      template: `string decision = defectos > maximo ? "{{0}}" : "{{1}}";`,
      blanks: [{ answer: "ADAPTAR" }, { answer: "CONTINUAR" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Inspeccionar y adaptar

Un equipo acordó un máximo de defectos por sprint. Decide qué hacer en cada sprint.

**Entrada:**
1. Una línea con el máximo \`M\`.
2. Una línea con \`n\`, el número de sprints.
3. Una línea con \`n\` enteros: los defectos de cada sprint.

**Reglas (en este orden):**
- Si los defectos **no** superan \`M\` → \`CONTINUAR\`.
- Si los superan y el sprint anterior también los superó → \`ESCALAR\` (el ajuste anterior no funcionó).
- Si los superan y el anterior no (o es el primero) → \`ADAPTAR\`.

**Salida:** una línea \`Sprint k: DECISION\` por sprint y al final \`Sprints con ajuste: c\`, donde \`c\` cuenta los ADAPTAR y ESCALAR.`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        int maximo = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        string[] datos = Console.ReadLine().Split(' ');

        bool anteriorExcedio = false;
        int ajustes = 0;
        for (int i = 0; i < n; i++)
        {
            int defectos = int.Parse(datos[i]);
            string decision = "CONTINUAR";
            // TODO: aplica las reglas y recuerda si este sprint excedió

            Console.WriteLine("Sprint " + (i + 1) + ": " + decision);
        }

        Console.WriteLine("Sprints con ajuste: " + ajustes);
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        int maximo = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        string[] datos = Console.ReadLine().Split(' ');

        bool anteriorExcedio = false;
        int ajustes = 0;
        for (int i = 0; i < n; i++)
        {
            int defectos = int.Parse(datos[i]);
            bool excede = defectos > maximo;
            string decision;

            if (!excede)
            {
                decision = "CONTINUAR";
            }
            else if (anteriorExcedio)
            {
                decision = "ESCALAR";
                ajustes++;
            }
            else
            {
                decision = "ADAPTAR";
                ajustes++;
            }

            anteriorExcedio = excede;
            Console.WriteLine("Sprint " + (i + 1) + ": " + decision);
        }

        Console.WriteLine("Sprints con ajuste: " + ajustes);
    }
}`,
        hints: [
          "¿Qué necesitas recordar del sprint anterior para decidir ESCALAR?",
          "Guarda en un `bool` si el sprint actual excedió, después de decidir.",
          "Cuenta un ajuste tanto en ADAPTAR como en ESCALAR.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "3\n5\n2 5 6 1 4\n",
            expectedStdout:
              "Sprint 1: CONTINUAR\nSprint 2: ADAPTAR\nSprint 3: ESCALAR\nSprint 4: CONTINUAR\nSprint 5: ADAPTAR\nSprints con ajuste: 3\n",
            visible: true,
            description: "Mezcla de decisiones",
          },
          {
            stdin: "4\n3\n4 4 4\n",
            expectedStdout: "Sprint 1: CONTINUAR\nSprint 2: CONTINUAR\nSprint 3: CONTINUAR\nSprints con ajuste: 0\n",
            visible: false,
            description: "Justo en el máximo",
          },
          {
            stdin: "0\n3\n1 1 0\n",
            expectedStdout: "Sprint 1: ADAPTAR\nSprint 2: ESCALAR\nSprint 3: CONTINUAR\nSprints con ajuste: 2\n",
            visible: false,
            description: "Máximo cero, el primero excede",
          },
        ],
      },
    },
  ],
});
