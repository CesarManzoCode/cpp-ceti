import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "contar-operaciones",
  title: "Contar operaciones en lugar de segundos",
  description:
    "Mide el trabajo de un algoritmo contando sus operaciones básicas, sin depender de la computadora.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# ¿Cuánto trabaja tu programa?

Los segundos dependen de la computadora: la misma búsqueda tarda distinto en la laptop del taller que en un servidor. Por eso medimos **operaciones básicas**: comparaciones, asignaciones o vueltas de un ciclo.

Ejemplo: buscar un número en una lista de 6 elementos.

| Dónde está | Comparaciones |
| --- | --- |
| En la posición 0 | 1 |
| En la posición 3 | 4 |
| No está | 6 |

Contar es sencillo: agrega una variable \`comparaciones\` y súmale 1 cada vez que el algoritmo compara.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int[] datos = { 4, 8, 15, 16, 23, 42 };
        int buscado = 16;
        int comparaciones = 0;
        int posicion = -1;

        for (int i = 0; i < datos.Length; i++)
        {
            comparaciones++;
            if (datos[i] == buscado)
            {
                posicion = i;
                break;
            }
        }

        Console.WriteLine("Encontrado en: " + posicion);
        Console.WriteLine("Comparaciones: " + comparaciones);
    }
}`,
      explanation:
        "El contador sube una vez por cada comparación `datos[i] == buscado`. El 16 está en la posición 3, así que hacen falta 4 comparaciones (posiciones 0, 1, 2 y 3).",
      runnable: true,
      expectedOutput: `Encontrado en: 3
Comparaciones: 4`,
    },
    {
      type: "quiz",
      question:
        "Con el mismo programa y el arreglo `{ 4, 8, 15, 16, 23, 42 }`, ¿cuántas comparaciones hace si buscas el 99?",
      options: ["1", "5", "6", "7"],
      correctIndex: 2,
      feedbackPerOption: [
        "Una sola comparación sólo ocurre si el valor está en la posición 0.",
        "Falta revisar el último elemento: el ciclo no se detiene antes.",
        "",
        "El ciclo da exactamente una vuelta por elemento; no hay una séptima.",
      ],
      explanation:
        "Si el valor no está, el ciclo revisa los 6 elementos sin hacer `break`: 6 comparaciones.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el conteo: el hueco 0 incrementa el contador, el hueco 1 es el operador que compara igualdad y el hueco 2 detiene el ciclo al encontrar el valor.",
      template: `for (int i = 0; i < datos.Length; i++)
{
    comparaciones{{0}};
    if (datos[i] {{1}} buscado)
    {
        posicion = i;
        {{2}};
    }
}`,
      blanks: [{ answer: "++" }, { answer: "==" }, { answer: "break" }],
      explanation:
        "Contar va JUNTO a la operación que se mide; si el contador estuviera fuera del ciclo no mediría nada.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Búsqueda lineal con contador

En el control escolar quieren saber cuánto trabaja la búsqueda de una matrícula. Implementa una búsqueda lineal que cuente sus comparaciones.

**Entrada**
- Línea 1: \`n\` (cantidad de números, n ≥ 1).
- Línea 2: los \`n\` enteros separados por espacio.
- Línea 3: el entero a buscar.

**Salida** (dos líneas)
- \`Encontrado en: p\` con la posición (base 0) de la PRIMERA aparición, o \`No encontrado\`.
- \`Comparaciones: c\` con el número de comparaciones realizadas (detente al encontrarlo).

**Ejemplo**
\`\`\`
5
4 8 15 16 23
15
\`\`\`
imprime
\`\`\`
Encontrado en: 2
Comparaciones: 3
\`\`\``,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] datos = new int[n];
        for (int i = 0; i < n; i++)
        {
            datos[i] = int.Parse(partes[i]);
        }
        int buscado = int.Parse(Console.ReadLine());

        int comparaciones = 0;
        int posicion = -1;
        // TODO: recorre el arreglo, cuenta cada comparación y detente al encontrarlo

        // TODO: imprime el resultado con el formato pedido
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int[] datos = new int[n];
        for (int i = 0; i < n; i++)
        {
            datos[i] = int.Parse(partes[i]);
        }
        int buscado = int.Parse(Console.ReadLine());

        int comparaciones = 0;
        int posicion = -1;
        for (int i = 0; i < n; i++)
        {
            comparaciones++;
            if (datos[i] == buscado)
            {
                posicion = i;
                break;
            }
        }

        if (posicion >= 0)
        {
            Console.WriteLine("Encontrado en: " + posicion);
        }
        else
        {
            Console.WriteLine("No encontrado");
        }
        Console.WriteLine("Comparaciones: " + comparaciones);
    }
}`,
        hints: [
          "¿En qué momento exacto ocurre una comparación dentro del ciclo?",
          "Incrementa `comparaciones` justo antes del `if (datos[i] == buscado)`.",
          "Usa `posicion = -1` como señal de \"no encontrado\" y decide qué imprimir después del ciclo.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            visible: true,
            stdin: "5\n4 8 15 16 23\n15\n",
            expectedStdout: "Encontrado en: 2\nComparaciones: 3\n",
            description: "Valor en medio",
          },
          {
            visible: false,
            stdin: "4\n7 7 7 7\n9\n",
            expectedStdout: "No encontrado\nComparaciones: 4\n",
            description: "Peor caso: no está",
          },
          {
            visible: false,
            stdin: "1\n5\n5\n",
            expectedStdout: "Encontrado en: 0\nComparaciones: 1\n",
            description: "Un solo elemento",
          },
          {
            visible: false,
            stdin: "6\n3 9 3 9 3 9\n9\n",
            expectedStdout: "Encontrado en: 1\nComparaciones: 2\n",
            description: "Primera aparición",
          },
        ],
      },
    },
  ],
});
