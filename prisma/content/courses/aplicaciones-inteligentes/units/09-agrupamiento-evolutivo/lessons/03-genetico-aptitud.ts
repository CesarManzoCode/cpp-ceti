import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "algoritmo-genetico-aptitud",
  title: "Algoritmos genéticos: cromosomas y aptitud",
  description:
    "Representa soluciones como cadenas de bits y evalúalas con una función de aptitud, incluido el problema de la mochila.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Evolucionar soluciones

Un **algoritmo genético** imita la selección natural para **optimizar**:

- Cada solución candidata es un **cromosoma**, aquí una cadena de bits como \`10110\`.
- Una **población** es un conjunto de cromosomas.
- La **función de aptitud** (*fitness*) dice qué tan buena es cada solución.
- Las mejores se **seleccionan**, se **cruzan** y se **mutan** para formar la siguiente generación.

Ejemplos de aptitud:

- **OneMax**: número de unos. El óptimo es \`11…1\`.
- **Mochila**: el bit \`i\` indica si llevas el objeto \`i\`. La aptitud es el valor total si el peso cabe en la capacidad; si se pasa, **0** (penalización).

Los algoritmos genéticos usan azar. En el curso el azar **llega en la entrada**, para que el resultado sea verificable.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Linq;

class Program
{
    static int Aptitud(string cromosoma)
    {
        return cromosoma.Count(ch => ch == '1');
    }

    static void Main()
    {
        string[] poblacion = { "10110", "11101", "00010" };
        string mejor = poblacion[0];
        foreach (string c in poblacion)
        {
            Console.WriteLine(c + " -> " + Aptitud(c));
            if (Aptitud(c) > Aptitud(mejor)) mejor = c;
        }
        Console.WriteLine("Mejor: " + mejor);
    }
}`,
      explanation:
        "En OneMax la aptitud es contar los '1'. `string` se puede recorrer como secuencia de `char`, así que `Count` de LINQ funciona directo.",
      runnable: true,
      expectedOutput: `10110 -> 3
11101 -> 4
00010 -> 1
Mejor: 11101`,
    },
    {
      type: "quiz",
      question: "Mochila con capacidad 10. El cromosoma lleva objetos que pesan 12 en total y valen 90. ¿Cuál es su aptitud?",
      options: ["90", "12", "0", "78"],
      correctIndex: 2,
      explanation: "Se pasa de la capacidad, así que la penalización deja su aptitud en 0.",
    },
    {
      type: "matching",
      prompt: "Relaciona el término biológico con su papel en el algoritmo.",
      pairs: [
        { left: "Cromosoma", right: "Una solución candidata" },
        { left: "Gen", right: "Un bit de la solución" },
        { left: "Población", right: "Conjunto de soluciones de una generación" },
        { left: "Aptitud", right: "Calificación de qué tan buena es una solución" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Completa: el objeto `i` se lleva si su bit es `'1'`; si el peso total supera la capacidad, la aptitud es 0.",
      template: `if (cromosoma[i] == {{0}}) { peso += pesos[i]; valor += valores[i]; }
...
int aptitud = peso <= capacidad ? valor : {{1}};`,
      blanks: [
        { answer: "'1'", hint: "Un char, entre comillas simples." },
        { answer: "0", hint: "Penalización." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Mochila para el viaje de prácticas

**Entrada**
- Línea 1: capacidad \`W\`.
- Línea 2: \`k\`, número de objetos.
- Siguientes \`k\` líneas: \`peso valor\` del objeto \`i\`.
- Línea siguiente: \`p\`.
- Siguientes \`p\` líneas: un cromosoma de \`k\` bits.

**Salida**
- Por cromosoma: \`cromosoma peso=P valor=V aptitud=A\` (aptitud = V si P ≤ W; si no, 0).
- \`Mejor: cromosoma\` con mayor aptitud; empate → el primero.`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        int capacidad = int.Parse(Console.ReadLine());
        int k = int.Parse(Console.ReadLine());
        int[] pesos = new int[k];
        int[] valores = new int[k];
        for (int i = 0; i < k; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            pesos[i] = int.Parse(p[0]);
            valores[i] = int.Parse(p[1]);
        }
        int pob = int.Parse(Console.ReadLine());
        for (int j = 0; j < pob; j++)
        {
            string cromosoma = Console.ReadLine().Trim();
            // TODO
        }
        // TODO
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        int capacidad = int.Parse(Console.ReadLine());
        int k = int.Parse(Console.ReadLine());
        int[] pesos = new int[k];
        int[] valores = new int[k];
        for (int i = 0; i < k; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            pesos[i] = int.Parse(p[0]);
            valores[i] = int.Parse(p[1]);
        }
        int pob = int.Parse(Console.ReadLine());
        string mejor = "";
        int mejorAptitud = -1;
        for (int j = 0; j < pob; j++)
        {
            string cromosoma = Console.ReadLine().Trim();
            int peso = 0, valor = 0;
            for (int i = 0; i < k; i++)
            {
                if (cromosoma[i] == '1')
                {
                    peso += pesos[i];
                    valor += valores[i];
                }
            }
            int aptitud = peso <= capacidad ? valor : 0;
            Console.WriteLine(cromosoma + " peso=" + peso + " valor=" + valor + " aptitud=" + aptitud);
            if (aptitud > mejorAptitud)
            {
                mejorAptitud = aptitud;
                mejor = cromosoma;
            }
        }
        Console.WriteLine("Mejor: " + mejor);
    }
}`,
        hints: [
          "¿Qué dos totales acumulas por cada cromosoma?",
          "Recorre los bits: si `cromosoma[i] == '1'`, suma el peso y el valor del objeto i.",
          "Inicia la mejor aptitud en −1 para que incluso una aptitud 0 pueda ser la mejor.",
        ],
        difficulty: "medium",
        xpReward: 25,
        testCases: [
          {
            stdin: "10\n4\n5 10\n4 40\n6 30\n3 50\n3\n0101\n1100\n1011\n",
            expectedStdout: "0101 peso=7 valor=90 aptitud=90\n1100 peso=9 valor=50 aptitud=50\n1011 peso=14 valor=90 aptitud=0\nMejor: 0101\n",
            visible: true,
            description: "Una solución se pasa de peso",
          },
          {
            stdin: "5\n2\n5 7\n1 1\n2\n10\n01\n",
            expectedStdout: "10 peso=5 valor=7 aptitud=7\n01 peso=1 valor=1 aptitud=1\nMejor: 10\n",
            visible: false,
            description: "Peso exacto en la capacidad",
          },
          {
            stdin: "1\n2\n2 5\n3 6\n2\n10\n11\n",
            expectedStdout: "10 peso=2 valor=5 aptitud=0\n11 peso=5 valor=11 aptitud=0\nMejor: 10\n",
            visible: false,
            description: "Todas penalizadas",
          },
          {
            stdin: "15\n3\n5 5\n5 5\n5 5\n3\n111\n110\n000\n",
            expectedStdout: "111 peso=15 valor=15 aptitud=15\n110 peso=10 valor=10 aptitud=10\n000 peso=0 valor=0 aptitud=0\nMejor: 111\n",
            visible: false,
            description: "Mochila llena",
          },
        ],
      },
    },
  ],
});
