import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "mm2-burndown-proyeccion",
    title: "Proyección del burndown",
    description: "A mitad del sprint, proyecta con el ritmo real si el equipo terminará a tiempo.",
    prompt: `## ¿Llegamos?

**Entrada:**
1. Una línea \`T S\`: puntos comprometidos y días totales del sprint.
2. Una línea con \`k\`, los días transcurridos.
3. Una línea con \`k\` enteros: lo que faltaba al final de cada día.

**Cálculo:** sea \`R\` lo que falta el último día registrado y \`H = T - R\` lo terminado.
- Si \`H <= 0\`: imprime sólo \`Sin avance: no se puede proyectar\`.
- Ritmo = \`H / k\` puntos por día (con decimales).
- Días adicionales = \`R\` ÷ ritmo, redondeado hacia arriba. Con enteros: \`(R * k + H - 1) / H\`.

**Salida:**
\`\`\`
Avance promedio: X.XX puntos por día
Días adicionales estimados: D
Se termina a tiempo
\`\`\`
La última línea es \`No se termina en el sprint\` si \`k + D > S\`.`,
    starterCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        string[] a = Console.ReadLine().Split(' ');
        int total = int.Parse(a[0]);
        int diasSprint = int.Parse(a[1]);
        int k = int.Parse(Console.ReadLine());
        string[] restantes = Console.ReadLine().Split(' ');

        int ultimo = int.Parse(restantes[k - 1]);
        // TODO
    }
}`,
    solutionCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        string[] a = Console.ReadLine().Split(' ');
        int total = int.Parse(a[0]);
        int diasSprint = int.Parse(a[1]);
        int k = int.Parse(Console.ReadLine());
        string[] restantes = Console.ReadLine().Split(' ');

        int ultimo = int.Parse(restantes[k - 1]);
        int hecho = total - ultimo;
        if (hecho <= 0)
        {
            Console.WriteLine("Sin avance: no se puede proyectar");
            return;
        }

        double ritmo = (double)hecho / k;
        int adicionales = (ultimo * k + hecho - 1) / hecho;

        Console.WriteLine("Avance promedio: " + ritmo.ToString("F2", CultureInfo.InvariantCulture) + " puntos por día");
        Console.WriteLine("Días adicionales estimados: " + adicionales);
        if (k + adicionales <= diasSprint)
        {
            Console.WriteLine("Se termina a tiempo");
        }
        else
        {
            Console.WriteLine("No se termina en el sprint");
        }
    }
}`,
    hints: [
      "¿Qué dato del arreglo de restantes te importa realmente?",
      "R ÷ (H ÷ k) es lo mismo que (R × k) ÷ H: así redondeas hacia arriba con enteros.",
    ],
    difficulty: "medium",
    xpReward: 30,
    testCases: [
      {
        stdin: "40 10\n4\n36 30 26 24\n",
        expectedStdout: "Avance promedio: 4.00 puntos por día\nDías adicionales estimados: 6\nSe termina a tiempo\n",
        visible: true,
        description: "Justo a tiempo",
      },
      {
        stdin: "30 10\n3\n30 30 30\n",
        expectedStdout: "Sin avance: no se puede proyectar\n",
        visible: false,
        description: "Burndown plano",
      },
      {
        stdin: "50 8\n3\n45 40 43\n",
        expectedStdout: "Avance promedio: 2.33 puntos por día\nDías adicionales estimados: 19\nNo se termina en el sprint\n",
        visible: false,
        description: "Ritmo lento y alcance que subió",
      },
      {
        stdin: "20 5\n2\n10 0\n",
        expectedStdout: "Avance promedio: 10.00 puntos por día\nDías adicionales estimados: 0\nSe termina a tiempo\n",
        visible: false,
        description: "Ya no falta nada",
      },
    ],
  },
  {
    slug: "mm2-deuda-tecnica",
    title: "Prioriza la deuda técnica",
    description: "Ordena la deuda técnica por cuántos sprints tarda en recuperarse lo invertido en pagarla.",
    prompt: `## ¿Qué deuda pagar primero?

Cada deuda cobra un **interés** (horas que se pierden cada sprint por no pagarla) y tiene un **costo** (horas para pagarla).

**Entrada:** una línea con \`n\`; después \`n\` líneas \`id|interes|costo\` (interés mayor que 0).

**Cálculo:** recuperación = costo ÷ interés (en sprints, con decimales). Conviene pagar primero la de **menor** recuperación; los empates conservan el orden de entrada.

**Salida:**
1. Por deuda, en ese orden: \`id: se recupera en X.XX sprints\` (\`F2\`, \`InvariantCulture\`).
2. \`Interés total: H h por sprint\` (suma de los intereses).`,
    starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] ids = new string[n];
        int[] interes = new int[n];
        int[] costo = new int[n];
        int interesTotal = 0;

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            // TODO: guarda los datos y acumula el interés
        }

        // TODO: ordena por recuperación e imprime
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] ids = new string[n];
        int[] interes = new int[n];
        int[] costo = new int[n];
        int interesTotal = 0;

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            ids[i] = p[0];
            interes[i] = int.Parse(p[1]);
            costo[i] = int.Parse(p[2]);
            interesTotal += interes[i];
        }

        IEnumerable<int> orden = Enumerable.Range(0, n).OrderBy(x => (double)costo[x] / interes[x]);
        foreach (int i in orden)
        {
            double recuperacion = (double)costo[i] / interes[i];
            Console.WriteLine(ids[i] + ": se recupera en " + recuperacion.ToString("F2", CultureInfo.InvariantCulture) + " sprints");
        }
        Console.WriteLine("Interés total: " + interesTotal + " h por sprint");
    }
}`,
    hints: [
      "¿Qué deuda conviene más: la que se paga en 1 sprint o en 5?",
      "Ordena los índices con `OrderBy`, que es estable en los empates.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: "3\nD1|4|8\nD2|2|10\nD3|5|5\n",
        expectedStdout:
          "D3: se recupera en 1.00 sprints\nD1: se recupera en 2.00 sprints\nD2: se recupera en 5.00 sprints\nInterés total: 11 h por sprint\n",
        visible: true,
        description: "Tres deudas",
      },
      {
        stdin: "2\nA|3|10\nB|6|20\n",
        expectedStdout: "A: se recupera en 3.33 sprints\nB: se recupera en 3.33 sprints\nInterés total: 9 h por sprint\n",
        visible: false,
        description: "Empate exacto",
      },
      {
        stdin: "1\nX|8|2\n",
        expectedStdout: "X: se recupera en 0.25 sprints\nInterés total: 8 h por sprint\n",
        visible: false,
        description: "Se recupera en menos de un sprint",
      },
    ],
  },
  {
    slug: "mm2-burnup-alcance",
    title: "¿El alcance está bajo control?",
    description: "Mide cuánto creció el alcance durante el sprint a partir de los datos del burnup.",
    prompt: `## Crecimiento del alcance

**Entrada:** una línea con \`n\`; después \`n\` líneas \`hecho alcance\` (una por día).

**Cálculo:** crecimiento = \`(alcanceFinal - alcanceInicial) * 100 / alcanceInicial\` (división entera; puede ser negativo).

**Salida:**
\`\`\`
Crecimiento del alcance: P%
Completado: H de A
Alcance controlado
\`\`\`
donde H y A son los del último día. La última línea es \`Alcance en riesgo: renegocia con el Product Owner\` si \`P > 20\`.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int alcanceInicial = 0;
        int hecho = 0;
        int alcance = 0;

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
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
        int n = int.Parse(Console.ReadLine());
        int alcanceInicial = 0;
        int hecho = 0;
        int alcance = 0;

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            hecho = int.Parse(d[0]);
            alcance = int.Parse(d[1]);
            if (i == 0)
            {
                alcanceInicial = alcance;
            }
        }

        int crecimiento = (alcance - alcanceInicial) * 100 / alcanceInicial;
        Console.WriteLine("Crecimiento del alcance: " + crecimiento + "%");
        Console.WriteLine("Completado: " + hecho + " de " + alcance);
        if (crecimiento > 20)
        {
            Console.WriteLine("Alcance en riesgo: renegocia con el Product Owner");
        }
        else
        {
            Console.WriteLine("Alcance controlado");
        }
    }
}`,
    hints: [
      "¿Qué datos necesitas del primer día y cuáles del último?",
      "Guarda el alcance inicial cuando `i == 0`; las variables quedan con los valores del último día al salir del ciclo.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "3\n5 40\n12 46\n20 52\n",
        expectedStdout:
          "Crecimiento del alcance: 30%\nCompletado: 20 de 52\nAlcance en riesgo: renegocia con el Product Owner\n",
        visible: true,
        description: "El alcance creció 30 %",
      },
      {
        stdin: "2\n10 50\n25 55\n",
        expectedStdout: "Crecimiento del alcance: 10%\nCompletado: 25 de 55\nAlcance controlado\n",
        visible: false,
        description: "Crecimiento moderado",
      },
      {
        stdin: "2\n4 30\n9 27\n",
        expectedStdout: "Crecimiento del alcance: -10%\nCompletado: 9 de 27\nAlcance controlado\n",
        visible: false,
        description: "El alcance se redujo",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
