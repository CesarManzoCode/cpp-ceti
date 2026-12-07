import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "wsjf",
  title: "WSJF: lo más valioso por unidad de tamaño",
  description:
    "Calcula el costo de retraso y el WSJF de cada historia y ordena el backlog con él.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `**WSJF** (*Weighted Shortest Job First*) prioriza lo que más valor entrega por unidad de tamaño.

1. **Costo de retraso** = valor para el usuario + urgencia + reducción de riesgo (cada uno de 1 a 10).
2. **WSJF** = costo de retraso ÷ tamaño.

Ejemplo: "pagar en caja con QR" tiene valor 8, urgencia 5, riesgo 2 y tamaño 5 → costo 15, WSJF 3.00. "Ver menú del día" tiene 5, 3, 1 y tamaño 2 → costo 9, WSJF 4.50. Aunque vale menos, conviene hacer primero el menú: es **más barato esperar** por el QR que por el menú.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Globalization;

class Program
{
    static double Wsjf(int valor, int urgencia, int riesgo, int tamano)
    {
        return (double)(valor + urgencia + riesgo) / tamano;
    }

    static void Main()
    {
        double h1 = Wsjf(8, 5, 2, 5);
        double h2 = Wsjf(5, 3, 1, 2);

        Console.WriteLine("H1: " + h1.ToString("F2", CultureInfo.InvariantCulture));
        Console.WriteLine("H2: " + h2.ToString("F2", CultureInfo.InvariantCulture));
        Console.WriteLine("Primero: " + (h2 > h1 ? "H2" : "H1"));
    }
}`,
      explanation:
        "El cast a `double` evita la división entera; `F2` con `InvariantCulture` fija dos decimales con punto.",
      runnable: true,
      expectedOutput: `H1: 3.00
H2: 4.50
Primero: H2`,
    },
    {
      type: "quiz",
      question: "¿Por qué WSJF divide el costo de retraso entre el tamaño?",
      options: [
        "Para que las historias grandes siempre vayan primero",
        "Para favorecer lo que entrega más valor por cada unidad de trabajo",
        "Porque el tamaño no importa",
        "Para calcular las horas del sprint",
      ],
      correctIndex: 1,
      explanation:
        "Dos historias con el mismo costo de retraso: la más pequeña libera ese valor antes, así que va primero.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el cálculo: el costo de retraso suma valor, urgencia y riesgo; el WSJF lo divide entre el tamaño.",
      template: `int costoRetraso = valor + {{0}} + riesgo;
double wsjf = (double)costoRetraso / {{1}};`,
      blanks: [{ answer: "urgencia" }, { answer: "tamano" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Ordena el backlog por WSJF

**Entrada:** una línea con \`n\`; después \`n\` líneas \`id valor urgencia riesgo tamano\` (enteros; tamaño mayor que 0).

**Cálculo:** WSJF = (valor + urgencia + riesgo) / tamaño, como \`double\`.

**Salida:** las historias de mayor a menor WSJF; si dos empatan, conserva el orden de entrada. Una línea por historia:
\`k. id WSJF\` con el WSJF a dos decimales (\`ToString("F2", CultureInfo.InvariantCulture)\`).`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Elemento
{
    public string Id { get; set; }
    public double Wsjf { get; set; }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Elemento> backlog = new List<Elemento>();
        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            // TODO: crea el elemento con su WSJF
        }

        // TODO: ordena de mayor a menor e imprime
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Elemento
{
    public string Id { get; set; }
    public double Wsjf { get; set; }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Elemento> backlog = new List<Elemento>();
        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            int costo = int.Parse(d[1]) + int.Parse(d[2]) + int.Parse(d[3]);
            int tamano = int.Parse(d[4]);

            Elemento e = new Elemento();
            e.Id = d[0];
            e.Wsjf = (double)costo / tamano;
            backlog.Add(e);
        }

        List<Elemento> ordenado = backlog.OrderByDescending(x => x.Wsjf).ToList();
        for (int i = 0; i < ordenado.Count; i++)
        {
            Console.WriteLine((i + 1) + ". " + ordenado[i].Id + " " + ordenado[i].Wsjf.ToString("F2", CultureInfo.InvariantCulture));
        }
    }
}`,
        hints: [
          "¿Qué pasa con `9 / 2` si los dos son `int`?",
          "Convierte el costo a `double` antes de dividir.",
          "`OrderByDescending` de LINQ es estable: respeta el orden de entrada en los empates (`List.Sort` no lo garantiza).",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "3\nH1 8 5 2 5\nH2 5 3 1 2\nH3 3 3 3 3\n",
            expectedStdout: "1. H2 4.50\n2. H1 3.00\n3. H3 3.00\n",
            visible: true,
            description: "Empate resuelto por orden de entrada",
          },
          {
            stdin: "2\nA 10 10 10 8\nB 1 1 1 1\n",
            expectedStdout: "1. A 3.75\n2. B 3.00\n",
            visible: false,
            description: "Historia grande pero muy valiosa",
          },
          {
            stdin: "3\nX 2 2 3 3\nY 6 6 8 13\nZ 1 0 0 2\n",
            expectedStdout: "1. X 2.33\n2. Y 1.54\n3. Z 0.50\n",
            visible: false,
            description: "Decimales periódicos",
          },
        ],
      },
    },
  ],
});
