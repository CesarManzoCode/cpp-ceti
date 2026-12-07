import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "vision-roadmap",
  title: "Visión, roadmap y plan de entrega",
  description:
    "Arranca el proyecto CafeCETI: escribe su visión y reparte el backlog en sprints con la velocidad del equipo.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `En esta unidad simulas un proyecto Scrum completo: **CafeCETI**, una app para pedir y pagar en la cafetería del plantel.

Todo empieza con la **visión del producto**, una frase que cualquiera del equipo puede repetir:

> **Para** alumnos del CETI **que** pierden el receso haciendo fila, **CafeCETI es** una app de pedidos **que** permite pagar y recoger sin fila.

De la visión salen el **objetivo del producto** y un **roadmap**: qué entregas se esperan y en qué orden. Con la velocidad del equipo se hace el **plan de entrega** (*release planning*): repartir el backlog ordenado en sprints para estimar cuándo estará lista la primera versión.

El roadmap es un **pronóstico**, no una promesa: se actualiza después de cada Sprint Review.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string cliente = "alumnos del CETI";
        string necesidad = "pierden el receso haciendo fila en la cafetería";
        string producto = "CafeCETI";
        string categoria = "una app de pedidos";
        string beneficio = "permite pagar y recoger sin fila";

        Console.WriteLine("Para " + cliente + " que " + necesidad + ",");
        Console.WriteLine(producto + " es " + categoria + " que " + beneficio + ".");
    }
}`,
      explanation: "La plantilla de visión obliga a decir para quién es, qué problema resuelve y qué lo hace valioso.",
      runnable: true,
      expectedOutput: `Para alumnos del CETI que pierden el receso haciendo fila en la cafetería,
CafeCETI es una app de pedidos que permite pagar y recoger sin fila.`,
    },
    {
      type: "code_completion",
      prompt: "Ordena del nivel más amplio al más concreto.",
      lines: [
        "Visión del producto",
        "Objetivo del producto",
        "Roadmap de entregas",
        "Plan de la siguiente entrega (release)",
        "Objetivo del sprint",
      ],
      explanation: "Cada nivel concreta al anterior; el objetivo del sprint es el paso más cercano a la visión que se puede lograr ahora.",
    },
    {
      type: "quiz",
      question: "El plan de entrega dice \"release en 4 sprints\". Tras el sprint 2 la velocidad bajó. ¿Qué se hace?",
      options: [
        "Se mantiene la fecha y el equipo trabaja fines de semana",
        "Se actualiza el pronóstico con la nueva velocidad y el PO decide alcance o fecha",
        "Se cambian los puntos de las historias para que cuadre",
        "Se cancela el proyecto",
      ],
      correctIndex: 1,
      explanation: "El roadmap es un pronóstico vivo: con datos nuevos se replanea de forma transparente.",
    },
    {
      type: "fill_blank",
      prompt: "Completa el reparto: si la historia ya no cabe en el sprint actual, se abre uno nuevo; luego se suman sus puntos.",
      template: `if (usado + puntos > {{0}})
{
    sprint++;
    usado = 0;
}
usado {{1}} puntos;`,
      blanks: [{ answer: "velocidad" }, { answer: "+=" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Plan de entrega de CafeCETI

**Entrada:**
1. Una línea con la velocidad \`v\` del equipo.
2. Una línea con \`n\`.
3. \`n\` líneas \`id puntos\` en el orden del backlog.

**Reglas, recorriendo en orden:**
- Si la historia tiene más puntos que \`v\`: imprime de inmediato \`id excede la velocidad: dividir\` y sáltala.
- Si no hay sprint abierto o la historia no cabe en lo que queda del último sprint, abre un sprint nuevo.
- Agrega la historia al último sprint.

**Después del recorrido:**
- Por sprint \`s\`: \`Sprint s: ids (P pts)\`.
- \`Release estimada en k sprints\`.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int velocidad = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        List<List<string>> sprints = new List<List<string>>();
        List<int> usados = new List<int>();

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            string id = d[0];
            int puntos = int.Parse(d[1]);
            // TODO: aplica las reglas
        }

        // TODO: imprime cada sprint y el total
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int velocidad = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        List<List<string>> sprints = new List<List<string>>();
        List<int> usados = new List<int>();

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            string id = d[0];
            int puntos = int.Parse(d[1]);

            if (puntos > velocidad)
            {
                Console.WriteLine(id + " excede la velocidad: dividir");
                continue;
            }

            if (sprints.Count == 0 || usados[usados.Count - 1] + puntos > velocidad)
            {
                sprints.Add(new List<string>());
                usados.Add(0);
            }

            int ultimo = sprints.Count - 1;
            sprints[ultimo].Add(id);
            usados[ultimo] += puntos;
        }

        for (int s = 0; s < sprints.Count; s++)
        {
            Console.WriteLine("Sprint " + (s + 1) + ": " + string.Join(" ", sprints[s]) + " (" + usados[s] + " pts)");
        }
        Console.WriteLine("Release estimada en " + sprints.Count + " sprints");
    }
}`,
        hints: [
          "¿Cómo representas varios sprints, cada uno con su lista de historias?",
          "Una `List<List<string>>` para los ids y una `List<int>` para los puntos usados en cada sprint.",
          "Una historia más grande que la velocidad nunca cabría: se reporta y se salta.",
        ],
        difficulty: "hard",
        xpReward: 35,
        testCases: [
          {
            stdin: "10\n5\nH1 5\nH2 3\nH3 4\nH4 13\nH5 6\n",
            expectedStdout:
              "H4 excede la velocidad: dividir\nSprint 1: H1 H2 (8 pts)\nSprint 2: H3 H5 (10 pts)\nRelease estimada en 2 sprints\n",
            visible: true,
            description: "Una historia demasiado grande",
          },
          {
            stdin: "5\n3\nA 5\nB 5\nC 1\n",
            expectedStdout: "Sprint 1: A (5 pts)\nSprint 2: B (5 pts)\nSprint 3: C (1 pts)\nRelease estimada en 3 sprints\n",
            visible: false,
            description: "Un sprint por historia",
          },
          {
            stdin: "8\n2\nX 9\nY 20\n",
            expectedStdout:
              "X excede la velocidad: dividir\nY excede la velocidad: dividir\nRelease estimada en 0 sprints\n",
            visible: false,
            description: "Nada se puede planear",
          },
        ],
      },
    },
  ],
});
