import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "mejor-peor-caso",
  title: "Mejor caso, peor caso",
  description:
    "Un mismo algoritmo trabaja distinto según los datos: identifica qué entrada lo hace volar y cuál lo hace sufrir.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Los datos también cuentan

Para la búsqueda lineal en n elementos:

- **Mejor caso:** el valor está en la posición 0 → 1 comparación, O(1).
- **Peor caso:** el valor no está o está al final → n comparaciones, O(n).
- **Caso promedio:** cerca de n/2 comparaciones → sigue siendo O(n).

Cuando alguien dice "este algoritmo es O(n)" casi siempre habla del **peor caso**: es la garantía que puedes prometer.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static int ContarActualizaciones(int[] datos)
    {
        int mayor = datos[0];
        int actualizaciones = 0;
        for (int i = 1; i < datos.Length; i++)
        {
            if (datos[i] > mayor)
            {
                mayor = datos[i];
                actualizaciones++;
            }
        }
        return actualizaciones;
    }

    static void Main()
    {
        int[] ascendente = { 1, 2, 3, 4 };
        int[] descendente = { 4, 3, 2, 1 };
        Console.WriteLine("Ascendente: " + ContarActualizaciones(ascendente));
        Console.WriteLine("Descendente: " + ContarActualizaciones(descendente));
    }
}`,
      explanation:
        "Buscar el mayor siempre hace n − 1 comparaciones, pero las ASIGNACIONES dependen del orden: en un arreglo ascendente cada elemento nuevo es mayor (3 actualizaciones); en uno descendente ninguno lo es.",
      runnable: true,
      expectedOutput: `Ascendente: 3
Descendente: 0`,
    },
    {
      type: "quiz",
      question:
        "En una búsqueda lineal sobre 500 alumnos, ¿qué entrada produce el PEOR caso?",
      options: [
        "La matrícula buscada es la primera de la lista",
        "La matrícula buscada está a la mitad",
        "La matrícula buscada no está en la lista",
        "La lista está ordenada",
      ],
      correctIndex: 2,
      feedbackPerOption: [
        "Ese es el mejor caso: una sola comparación.",
        "Eso se parece al caso promedio, unas 250 comparaciones.",
        "",
        "La búsqueda lineal no aprovecha el orden: sigue revisando uno por uno.",
      ],
      explanation:
        "Si no está, hay que revisar los 500 elementos para poder afirmarlo.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada situación de \"buscar el mayor\" con lo que ocurre.",
      pairs: [
        { left: "Arreglo descendente", right: "Mejor caso: 0 actualizaciones" },
        { left: "Arreglo ascendente", right: "Peor caso: n − 1 actualizaciones" },
        { left: "Arreglo revuelto", right: "Caso intermedio" },
      ],
      explanation:
        "Las comparaciones son siempre n − 1; lo que cambia con los datos son las actualizaciones.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: el hueco 0 es el operador que detecta un valor ESTRICTAMENTE mayor y el hueco 1 incrementa el contador.",
      template: `if (datos[i] {{0}} mayor)
{
    mayor = datos[i];
    actualizaciones{{1}};
}`,
      blanks: [{ answer: ">" }, { answer: "++" }],
      explanation: "Con `>=` los valores repetidos también contarían como actualización.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿Qué caso le tocó?

Lee las ventas de \`n\` días y encuentra la mayor recorriendo de izquierda a derecha. Empieza con \`mayor = ventas[0]\` y cuenta una **actualización** cada vez que encuentres un valor **estrictamente mayor**.

Clasifica la entrada:
- \`MEJOR\` si hubo 0 actualizaciones.
- \`PEOR\` si hubo exactamente \`n - 1\` actualizaciones (y no aplica lo anterior).
- \`INTERMEDIO\` en cualquier otro caso.

**Entrada:** línea 1 \`n\` (n ≥ 1); línea 2 los \`n\` enteros.

**Salida**
\`\`\`
Mayor: <valor>
Actualizaciones: <conteo>
Caso: <MEJOR|PEOR|INTERMEDIO>
\`\`\``,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] ventas = new int[n];
        for (int i = 0; i < n; i++)
        {
            ventas[i] = int.Parse(partes[i]);
        }

        int mayor = ventas[0];
        int actualizaciones = 0;
        // TODO: recorre desde i = 1 y cuenta las actualizaciones

        string caso = "INTERMEDIO";
        // TODO: decide el caso

        Console.WriteLine("Mayor: " + mayor);
        Console.WriteLine("Actualizaciones: " + actualizaciones);
        Console.WriteLine("Caso: " + caso);
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] ventas = new int[n];
        for (int i = 0; i < n; i++)
        {
            ventas[i] = int.Parse(partes[i]);
        }

        int mayor = ventas[0];
        int actualizaciones = 0;
        for (int i = 1; i < n; i++)
        {
            if (ventas[i] > mayor)
            {
                mayor = ventas[i];
                actualizaciones++;
            }
        }

        string caso = "INTERMEDIO";
        if (actualizaciones == 0)
        {
            caso = "MEJOR";
        }
        else if (actualizaciones == n - 1)
        {
            caso = "PEOR";
        }

        Console.WriteLine("Mayor: " + mayor);
        Console.WriteLine("Actualizaciones: " + actualizaciones);
        Console.WriteLine("Caso: " + caso);
    }
}`,
        hints: [
          "¿Desde qué índice empieza el recorrido si `mayor` ya vale `ventas[0]`?",
          "Un valor igual al mayor NO es actualización: usa `>`.",
          "Revisa primero si hubo 0 actualizaciones; con n = 1 eso es MEJOR.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            visible: true,
            stdin: "5\n1 3 5 7 9\n",
            expectedStdout: "Mayor: 9\nActualizaciones: 4\nCaso: PEOR\n",
            description: "Ascendente",
          },
          {
            visible: false,
            stdin: "4\n9 1 2 3\n",
            expectedStdout: "Mayor: 9\nActualizaciones: 0\nCaso: MEJOR\n",
            description: "El mayor va primero",
          },
          {
            visible: false,
            stdin: "5\n3 1 4 1 5\n",
            expectedStdout: "Mayor: 5\nActualizaciones: 2\nCaso: INTERMEDIO\n",
            description: "Revuelto",
          },
          {
            visible: false,
            stdin: "3\n5 5 5\n",
            expectedStdout: "Mayor: 5\nActualizaciones: 0\nCaso: MEJOR\n",
            description: "Valores iguales",
          },
          {
            visible: false,
            stdin: "2\n-4 -1\n",
            expectedStdout: "Mayor: -1\nActualizaciones: 1\nCaso: PEOR\n",
            description: "Negativos",
          },
        ],
      },
    },
  ],
});
