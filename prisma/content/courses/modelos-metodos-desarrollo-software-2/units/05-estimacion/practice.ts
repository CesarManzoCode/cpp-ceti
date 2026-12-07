import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "mm2-velocidad-movil",
    title: "Velocidad promedio móvil",
    description: "Calcula el promedio de los últimos tres sprints para ver la tendencia del equipo.",
    prompt: `## Promedio móvil de 3 sprints

**Entrada:** una línea con \`n\` y otra con \`n\` velocidades separadas por espacio.

**Salida:**
- Si \`n < 3\`: \`Se necesitan al menos 3 sprints\`.
- Si no, por cada sprint \`k\` desde el 3 hasta el \`n\`: \`Sprint k: X.XX\`, donde X.XX es el promedio de los sprints \`k-2\`, \`k-1\` y \`k\`, con dos decimales (\`F2\`, \`InvariantCulture\`).`,
    starterCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] datos = Console.ReadLine().Split(' ');
        int[] v = new int[n];
        for (int i = 0; i < n; i++)
        {
            v[i] = int.Parse(datos[i]);
        }

        // TODO: valida n y calcula los promedios móviles
    }
}`,
    solutionCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] datos = Console.ReadLine().Split(' ');
        int[] v = new int[n];
        for (int i = 0; i < n; i++)
        {
            v[i] = int.Parse(datos[i]);
        }

        if (n < 3)
        {
            Console.WriteLine("Se necesitan al menos 3 sprints");
            return;
        }

        for (int i = 2; i < n; i++)
        {
            int suma = v[i - 2] + v[i - 1] + v[i];
            double promedio = suma / 3.0;
            Console.WriteLine("Sprint " + (i + 1) + ": " + promedio.ToString("F2", CultureInfo.InvariantCulture));
        }
    }
}`,
    hints: [
      "¿Desde qué índice del arreglo tienes tres sprints hacia atrás?",
      "Divide entre `3.0` (no entre `3`) para obtener decimales.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "5\n10 14 12 18 20\n",
        expectedStdout: "Sprint 3: 12.00\nSprint 4: 14.67\nSprint 5: 16.67\n",
        visible: true,
        description: "Tendencia al alza",
      },
      {
        stdin: "2\n8 9\n",
        expectedStdout: "Se necesitan al menos 3 sprints\n",
        visible: false,
        description: "Muy pocos sprints",
      },
      {
        stdin: "3\n5 5 6\n",
        expectedStdout: "Sprint 3: 5.33\n",
        visible: false,
        description: "Exactamente tres sprints",
      },
    ],
  },
  {
    slug: "mm2-pronostico-fecha",
    title: "¿Qué día terminamos?",
    description: "Convierte un pronóstico en sprints a un día de calendario.",
    prompt: `## Pronóstico en días

**Entrada:** cuatro líneas, cada una con un entero:
1. \`R\`: puntos restantes.
2. \`v\`: velocidad del equipo (mayor que 0).
3. \`L\`: duración del sprint en días.
4. \`d\`: día en que empieza el siguiente sprint.

**Salida:**
- Si \`R\` es 0: \`Nada pendiente\`.
- Si no:
\`\`\`
Sprints necesarios: k
Último día: X
\`\`\`
donde \`k\` = R ÷ v redondeado hacia arriba y \`X = d + k * L - 1\`.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int restante = int.Parse(Console.ReadLine());
        int velocidad = int.Parse(Console.ReadLine());
        int duracion = int.Parse(Console.ReadLine());
        int inicio = int.Parse(Console.ReadLine());

        // TODO
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        int restante = int.Parse(Console.ReadLine());
        int velocidad = int.Parse(Console.ReadLine());
        int duracion = int.Parse(Console.ReadLine());
        int inicio = int.Parse(Console.ReadLine());

        if (restante == 0)
        {
            Console.WriteLine("Nada pendiente");
            return;
        }

        int sprints = (restante + velocidad - 1) / velocidad;
        int ultimoDia = inicio + sprints * duracion - 1;
        Console.WriteLine("Sprints necesarios: " + sprints);
        Console.WriteLine("Último día: " + ultimoDia);
    }
}`,
    hints: [
      "¿Cómo redondeas hacia arriba una división de enteros?",
      "`(R + v - 1) / v` da el número de sprints completos que necesitas.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: "45\n12\n14\n1\n",
        expectedStdout: "Sprints necesarios: 4\nÚltimo día: 56\n",
        visible: true,
        description: "Cuatro sprints de dos semanas",
      },
      {
        stdin: "24\n12\n10\n30\n",
        expectedStdout: "Sprints necesarios: 2\nÚltimo día: 49\n",
        visible: false,
        description: "División exacta",
      },
      {
        stdin: "0\n10\n14\n5\n",
        expectedStdout: "Nada pendiente\n",
        visible: false,
        description: "Sin puntos restantes",
      },
      {
        stdin: "1\n20\n7\n100\n",
        expectedStdout: "Sprints necesarios: 1\nÚltimo día: 106\n",
        visible: false,
        description: "Un solo sprint",
      },
    ],
  },
  {
    slug: "mm2-poker-moda",
    title: "La carta más votada",
    description: "Encuentra la moda de una ronda de planning poker y detecta empates que hay que discutir.",
    prompt: `## Moda de la votación

**Entrada:** una línea con \`n\` y otra con \`n\` votos.

**Salida (una línea):**
- Si todos votaron lo mismo: \`Consenso: v\`
- Si un único valor es el más repetido: \`Moda: v (c votos)\`
- Si varios valores empatan como los más repetidos: \`Empate: a b ... (discutir)\`, con los valores empatados de menor a mayor.`,
    starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] datos = Console.ReadLine().Split(' ');
        Dictionary<int, int> frecuencia = new Dictionary<int, int>();

        // TODO: cuenta los votos

        // TODO: decide consenso, moda o empate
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
        string[] datos = Console.ReadLine().Split(' ');
        Dictionary<int, int> frecuencia = new Dictionary<int, int>();

        for (int i = 0; i < n; i++)
        {
            int voto = int.Parse(datos[i]);
            if (frecuencia.ContainsKey(voto))
            {
                frecuencia[voto]++;
            }
            else
            {
                frecuencia[voto] = 1;
            }
        }

        if (frecuencia.Count == 1)
        {
            Console.WriteLine("Consenso: " + frecuencia.Keys.First());
            return;
        }

        int maximo = frecuencia.Values.Max();
        List<int> modas = frecuencia.Where(p => p.Value == maximo).Select(p => p.Key).ToList();
        modas.Sort();

        if (modas.Count == 1)
        {
            Console.WriteLine("Moda: " + modas[0] + " (" + maximo + " votos)");
        }
        else
        {
            Console.WriteLine("Empate: " + string.Join(" ", modas) + " (discutir)");
        }
    }
}`,
    hints: [
      "¿Qué estructura cuenta cuántas veces aparece cada valor?",
      "Con `frecuencia.Values.Max()` obtienes la frecuencia más alta.",
      "Ordena los valores empatados: el orden de un `Dictionary` no está garantizado.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: "5\n3 5 5 8 5\n",
        expectedStdout: "Moda: 5 (3 votos)\n",
        visible: true,
        description: "Una moda clara",
      },
      {
        stdin: "4\n3 3 8 8\n",
        expectedStdout: "Empate: 3 8 (discutir)\n",
        visible: false,
        description: "Empate entre dos valores",
      },
      {
        stdin: "3\n13 13 13\n",
        expectedStdout: "Consenso: 13\n",
        visible: false,
        description: "Todos iguales",
      },
      {
        stdin: "6\n1 2 3 1 2 3\n",
        expectedStdout: "Empate: 1 2 3 (discutir)\n",
        visible: false,
        description: "Empate triple",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
