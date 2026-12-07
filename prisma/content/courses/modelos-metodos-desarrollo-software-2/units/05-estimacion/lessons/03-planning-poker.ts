import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "planning-poker",
  title: "Planning poker y consenso",
  description:
    "Simula rondas de planning poker: quién explica, cuándo hay consenso y qué hacer si no llega.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `**Planning poker** es una técnica para estimar en equipo:

1. El PO lee la historia y responde dudas.
2. Cada Developer elige una carta en secreto (1, 2, 3, 5, 8, 13, 21).
3. Todos las voltean **al mismo tiempo**, para que nadie se ancle a la opinión del más experimentado.
4. Si no coinciden, **explican quien votó más bajo y quien votó más alto**: suelen saber algo que los demás no.
5. Se vuelve a votar hasta llegar a consenso.

El valor está en la conversación: dos personas que votan 2 y 13 descubren que entendían historias distintas.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string[] nombres = { "Ana", "Beto", "Caro" };
        int[] votos = { 5, 5, 8 };

        int iMin = 0;
        int iMax = 0;
        for (int i = 1; i < votos.Length; i++)
        {
            if (votos[i] < votos[iMin]) iMin = i;
            if (votos[i] > votos[iMax]) iMax = i;
        }

        if (votos[iMin] == votos[iMax])
        {
            Console.WriteLine("Consenso en " + votos[iMin]);
        }
        else
        {
            Console.WriteLine("Sin consenso: explican " + nombres[iMin] + " (" + votos[iMin] + ") y " + nombres[iMax] + " (" + votos[iMax] + ")");
        }
    }
}`,
      explanation:
        "Se buscan los índices del voto menor y del mayor; con `<` y `>` estrictos, en un empate gana el primero de la lista.",
      runnable: true,
      expectedOutput: "Sin consenso: explican Ana (5) y Caro (8)",
    },
    {
      type: "code_completion",
      prompt: "Ordena los pasos de una ronda de planning poker.",
      lines: [
        "El Product Owner lee la historia",
        "El equipo aclara dudas con el PO",
        "Cada Developer elige su carta en secreto",
        "Todos voltean sus cartas al mismo tiempo",
        "Explican quien votó más bajo y quien votó más alto",
        "Se vuelve a votar",
      ],
      explanation: "Votar en secreto y al mismo tiempo evita el anclaje; explicar los extremos saca a la luz supuestos distintos.",
    },
    {
      type: "quiz",
      question: "¿Por qué todos voltean su carta al mismo tiempo?",
      options: [
        "Para terminar más rápido",
        "Para que nadie cambie su estimación al ver la de otro (anclaje)",
        "Porque el Scrum Master lo exige",
        "Para que el voto más alto gane",
      ],
      correctIndex: 1,
      explanation: "Si una persona con autoridad dice \"son 3\" primero, los demás tienden a acercarse a ese número.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la búsqueda del voto más alto y la condición de consenso (el menor y el mayor son iguales).",
      template: `for (int i = 1; i < votos.Length; i++)
{
    if (votos[i] < votos[iMin]) iMin = i;
    if (votos[i] {{0}} votos[iMax]) iMax = i;
}
bool consenso = votos[iMin] == votos[{{1}}];`,
      blanks: [{ answer: ">" }, { answer: "iMax" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Rondas de planning poker

**Entrada:**
1. Una línea con los nombres de los Developers separados por espacio.
2. Una línea con \`r\`, el máximo de rondas.
3. \`r\` líneas, cada una con un voto por Developer (mismo orden que los nombres).

**Por cada ronda k (desde 1):**
- Si todos los votos son iguales: imprime \`Ronda k: consenso en v\` y **termina** (no proceses más rondas).
- Si no: \`Ronda k: explican A (x) y B (y)\`, donde A es el **primero** con el voto más bajo y B el **primero** con el voto más alto.

Si se acaban las rondas sin consenso, imprime al final \`Sin consenso: se usa v\`, con el voto más alto de la última ronda.`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        string[] nombres = Console.ReadLine().Split(' ');
        int rondas = int.Parse(Console.ReadLine());
        int ultimoMaximo = 0;

        for (int ronda = 1; ronda <= rondas; ronda++)
        {
            string[] datos = Console.ReadLine().Split(' ');
            int[] votos = new int[nombres.Length];
            for (int i = 0; i < votos.Length; i++)
            {
                votos[i] = int.Parse(datos[i]);
            }

            // TODO: busca el menor y el mayor; decide consenso o explicación
        }

        Console.WriteLine("Sin consenso: se usa " + ultimoMaximo);
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        string[] nombres = Console.ReadLine().Split(' ');
        int rondas = int.Parse(Console.ReadLine());
        int ultimoMaximo = 0;

        for (int ronda = 1; ronda <= rondas; ronda++)
        {
            string[] datos = Console.ReadLine().Split(' ');
            int[] votos = new int[nombres.Length];
            for (int i = 0; i < votos.Length; i++)
            {
                votos[i] = int.Parse(datos[i]);
            }

            int iMin = 0;
            int iMax = 0;
            for (int i = 1; i < votos.Length; i++)
            {
                if (votos[i] < votos[iMin]) iMin = i;
                if (votos[i] > votos[iMax]) iMax = i;
            }

            if (votos[iMin] == votos[iMax])
            {
                Console.WriteLine("Ronda " + ronda + ": consenso en " + votos[iMin]);
                return;
            }

            Console.WriteLine("Ronda " + ronda + ": explican " + nombres[iMin] + " (" + votos[iMin] + ") y " + nombres[iMax] + " (" + votos[iMax] + ")");
            ultimoMaximo = votos[iMax];
        }

        Console.WriteLine("Sin consenso: se usa " + ultimoMaximo);
    }
}`,
        hints: [
          "¿Cómo sales del programa en cuanto hay consenso?",
          "Un `return` dentro de `Main` termina el programa sin imprimir la línea final.",
          "Guarda el voto más alto de cada ronda: si no hay consenso, el de la última es el que se usa.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "Ana Beto Caro\n3\n3 5 8\n5 5 8\n5 5 5\n",
            expectedStdout:
              "Ronda 1: explican Ana (3) y Caro (8)\nRonda 2: explican Ana (5) y Caro (8)\nRonda 3: consenso en 5\n",
            visible: true,
            description: "Consenso en la tercera ronda",
          },
          {
            stdin: "Luis Mara\n2\n13 13\n8 8\n",
            expectedStdout: "Ronda 1: consenso en 13\n",
            visible: false,
            description: "Consenso inmediato: no se procesan más rondas",
          },
          {
            stdin: "Ivan Sofi Teo Uri\n2\n2 8 8 3\n3 5 5 3\n",
            expectedStdout:
              "Ronda 1: explican Ivan (2) y Sofi (8)\nRonda 2: explican Ivan (3) y Sofi (5)\nSin consenso: se usa 5\n",
            visible: false,
            description: "Empates en los extremos y sin consenso",
          },
        ],
      },
    },
  ],
});
