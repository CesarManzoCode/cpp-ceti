import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "mm2-vision-producto",
    title: "Plantilla de visión del producto",
    description: "Arma la visión de un producto con la plantilla clásica y detecta qué parte falta.",
    prompt: `## Visión del producto

**Entrada:** 7 líneas, en este orden: cliente, necesidad, producto, categoría, beneficio, alternativa y diferenciador.

**Salida:**
- Si alguna línea está vacía o sólo tiene espacios, imprime únicamente \`Visión incompleta: falta CAMPO\` con el **primer** campo vacío, usando estos nombres: \`cliente\`, \`necesidad\`, \`producto\`, \`categoría\`, \`beneficio\`, \`alternativa\`, \`diferenciador\`.
- Si todo está completo:
\`\`\`
Para CLIENTE que NECESIDAD, PRODUCTO es CATEGORIA que BENEFICIO.
A diferencia de ALTERNATIVA, nuestro producto DIFERENCIADOR.
\`\`\``,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        string[] nombres = { "cliente", "necesidad", "producto", "categoría", "beneficio", "alternativa", "diferenciador" };
        string[] valores = new string[7];
        for (int i = 0; i < 7; i++)
        {
            valores[i] = Console.ReadLine();
        }

        // TODO: busca el primer campo vacío

        // TODO: imprime la visión
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        string[] nombres = { "cliente", "necesidad", "producto", "categoría", "beneficio", "alternativa", "diferenciador" };
        string[] valores = new string[7];
        for (int i = 0; i < 7; i++)
        {
            valores[i] = Console.ReadLine();
        }

        for (int i = 0; i < 7; i++)
        {
            if (string.IsNullOrWhiteSpace(valores[i]))
            {
                Console.WriteLine("Visión incompleta: falta " + nombres[i]);
                return;
            }
        }

        Console.WriteLine("Para " + valores[0] + " que " + valores[1] + ", " + valores[2] + " es " + valores[3] + " que " + valores[4] + ".");
        Console.WriteLine("A diferencia de " + valores[5] + ", nuestro producto " + valores[6] + ".");
    }
}`,
    hints: [
      "¿Cómo sabes si una línea sólo tiene espacios?",
      "`string.IsNullOrWhiteSpace` cubre la línea vacía, la de espacios y la que no llegó.",
      "Al encontrar el primer campo vacío imprime el mensaje y termina con `return`.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin:
          "alumnos del CETI\npierden el receso haciendo fila\nCafeCETI\nuna app de pedidos\npermite pagar y recoger sin fila\nla fila de la cafeteria\nguarda tu pedido listo para recoger\n",
        expectedStdout:
          "Para alumnos del CETI que pierden el receso haciendo fila, CafeCETI es una app de pedidos que permite pagar y recoger sin fila.\nA diferencia de la fila de la cafeteria, nuestro producto guarda tu pedido listo para recoger.\n",
        visible: true,
        description: "Visión completa",
      },
      {
        stdin: "profesores\n\nTareaYa\nuna plataforma\norganiza entregas\nel correo\navisa a tiempo\n",
        expectedStdout: "Visión incompleta: falta necesidad\n",
        visible: false,
        description: "Falta la necesidad",
      },
      {
        stdin: "padres de familia\nno ven las calificaciones\nBoletaCETI\nun portal web\nmuestra avances\n   \nenvia alertas\n",
        expectedStdout: "Visión incompleta: falta alternativa\n",
        visible: false,
        description: "Campo con sólo espacios",
      },
      {
        stdin: "familias\nhacen fila\n\nuna app\n\nla caja\nsin efectivo\n",
        expectedStdout: "Visión incompleta: falta producto\n",
        visible: false,
        description: "Se reporta sólo el primer campo vacío",
      },
    ],
  },
  {
    slug: "mm2-simulacion-sprints",
    title: "Simulación de tres sprints",
    description: "Simula la planeación y el resultado de hasta tres sprints, devolviendo al frente del backlog lo que no se terminó.",
    prompt: `## Tres sprints de CafeCETI

**Entrada:**
1. Una línea con la capacidad \`C\` por sprint.
2. Una línea con \`n\`; después \`n\` líneas \`id puntos\` en orden del backlog (todas con puntos ≤ \`C\`).
3. Siempre 3 líneas de resultados, una por sprint: los ids del plan que **no** se terminaron, separados por espacio, o \`-\` si se terminó todo. Si el backlog se vacía antes, las líneas restantes se ignoran.

**Simulación (a lo más 3 sprints, y se detiene si el backlog queda vacío):**
- **Plan:** desde el frente del backlog, toma historias en orden mientras quepan en \`C\`; la primera que no cabe detiene el plan.
- **Resultado:** las terminadas salen del backlog; las no terminadas se quedan al frente, en el mismo orden.

**Salida:**
- Por sprint: \`Sprint s: plan ids | terminadas ids | velocidad v\` (si no hay terminadas, \`terminadas (ninguna)\`).
- \`Pendientes: ids\` (lo que queda en el backlog, en orden) o \`Pendientes: (ninguna)\`.
- \`Velocidad promedio: X.XX\` sobre los sprints simulados (\`F2\`, cultura invariante).`,
    starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;

class Program
{
    static void Main()
    {
        int capacidad = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        List<string> backlog = new List<string>();
        Dictionary<string, int> puntos = new Dictionary<string, int>();
        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            backlog.Add(d[0]);
            puntos[d[0]] = int.Parse(d[1]);
        }

        int sprints = 0;
        int sumaVelocidad = 0;
        while (sprints < 3 && backlog.Count > 0)
        {
            sprints++;
            // TODO: arma el plan, lee el resultado y actualiza el backlog
        }

        // TODO: imprime pendientes y velocidad promedio
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Globalization;

class Program
{
    static void Main()
    {
        int capacidad = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        List<string> backlog = new List<string>();
        Dictionary<string, int> puntos = new Dictionary<string, int>();
        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            backlog.Add(d[0]);
            puntos[d[0]] = int.Parse(d[1]);
        }

        int sprints = 0;
        int sumaVelocidad = 0;
        while (sprints < 3 && backlog.Count > 0)
        {
            sprints++;

            List<string> plan = new List<string>();
            int usado = 0;
            foreach (string id in backlog)
            {
                if (usado + puntos[id] > capacidad)
                {
                    break;
                }
                plan.Add(id);
                usado += puntos[id];
            }

            string linea = Console.ReadLine();
            List<string> noTerminadas = new List<string>();
            if (linea != "-")
            {
                noTerminadas.AddRange(linea.Split(' '));
            }

            List<string> terminadas = new List<string>();
            int velocidad = 0;
            foreach (string id in plan)
            {
                if (!noTerminadas.Contains(id))
                {
                    terminadas.Add(id);
                    velocidad += puntos[id];
                    backlog.Remove(id);
                }
            }
            sumaVelocidad += velocidad;

            string textoTerminadas = terminadas.Count == 0 ? "(ninguna)" : string.Join(" ", terminadas);
            Console.WriteLine("Sprint " + sprints + ": plan " + string.Join(" ", plan) + " | terminadas " + textoTerminadas + " | velocidad " + velocidad);
        }

        Console.WriteLine("Pendientes: " + (backlog.Count == 0 ? "(ninguna)" : string.Join(" ", backlog)));
        double promedio = (double)sumaVelocidad / sprints;
        Console.WriteLine("Velocidad promedio: " + promedio.ToString("F2", CultureInfo.InvariantCulture));
    }
}`,
    hints: [
      "¿Por qué las no terminadas quedan solas al frente si sólo quitas del backlog las terminadas?",
      "El plan siempre sale del frente del backlog; quitar las terminadas deja las demás en su lugar.",
      "Lee la línea de resultados sólo cuando simulas un sprint: si el backlog se vacía, ya no la leas.",
    ],
    difficulty: "hard",
    xpReward: 35,
    testCases: [
      {
        stdin: "10\n5\nH1 5\nH2 3\nH3 4\nH4 2\nH5 6\nH2\n-\n-\n",
        expectedStdout:
          "Sprint 1: plan H1 H2 | terminadas H1 | velocidad 5\nSprint 2: plan H2 H3 H4 | terminadas H2 H3 H4 | velocidad 9\nSprint 3: plan H5 | terminadas H5 | velocidad 6\nPendientes: (ninguna)\nVelocidad promedio: 6.67\n",
        visible: true,
        description: "Una historia se arrastra al sprint 2",
      },
      {
        stdin: "8\n4\nA 5\nB 5\nC 3\nD 3\nA\n-\nC\n",
        expectedStdout:
          "Sprint 1: plan A | terminadas (ninguna) | velocidad 0\nSprint 2: plan A | terminadas A | velocidad 5\nSprint 3: plan B C | terminadas B | velocidad 5\nPendientes: C D\nVelocidad promedio: 3.33\n",
        visible: false,
        description: "Sprint sin nada terminado y quedan pendientes",
      },
      {
        stdin: "20\n2\nX 4\nY 6\n-\n-\n-\n",
        expectedStdout:
          "Sprint 1: plan X Y | terminadas X Y | velocidad 10\nPendientes: (ninguna)\nVelocidad promedio: 10.00\n",
        visible: false,
        description: "El backlog se vacía en el primer sprint",
      },
    ],
  },
  {
    slug: "mm2-informe-release",
    title: "Informe de la release",
    description: "Resume varios sprints en un informe para los interesados: puntos, velocidad, mejor sprint y calidad.",
    prompt: `## Informe de release

**Entrada:** una línea con \`n\`; después \`n\` líneas \`comprometido terminado defectos\` (comprometido siempre es mayor que 0).

**Salida:**
1. \`Puntos terminados: T\` (suma de terminados).
2. \`Velocidad promedio: X.XX\` (\`T / n\` con \`F2\` y cultura invariante).
3. \`Mejor cumplimiento: Sprint k (P%)\`, con \`P = terminado * 100 / comprometido\` (división entera); en empate gana el primero.
4. \`Defectos por punto: D.DD\` (total de defectos entre \`T\`, \`F2\`), o \`Defectos por punto: N/A\` si \`T\` es 0.`,
    starterCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int totalTerminado = 0;
        int totalDefectos = 0;
        int mejorSprint = 0;
        int mejorPorcentaje = -1;

        for (int k = 1; k <= n; k++)
        {
            string[] d = Console.ReadLine().Split(' ');
            int comprometido = int.Parse(d[0]);
            int terminado = int.Parse(d[1]);
            int defectos = int.Parse(d[2]);
            // TODO: acumula y busca el mejor cumplimiento
        }

        // TODO: imprime el informe
    }
}`,
    solutionCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int totalTerminado = 0;
        int totalDefectos = 0;
        int mejorSprint = 0;
        int mejorPorcentaje = -1;

        for (int k = 1; k <= n; k++)
        {
            string[] d = Console.ReadLine().Split(' ');
            int comprometido = int.Parse(d[0]);
            int terminado = int.Parse(d[1]);
            int defectos = int.Parse(d[2]);

            totalTerminado += terminado;
            totalDefectos += defectos;
            int porcentaje = terminado * 100 / comprometido;
            if (porcentaje > mejorPorcentaje)
            {
                mejorPorcentaje = porcentaje;
                mejorSprint = k;
            }
        }

        double promedio = (double)totalTerminado / n;
        Console.WriteLine("Puntos terminados: " + totalTerminado);
        Console.WriteLine("Velocidad promedio: " + promedio.ToString("F2", CultureInfo.InvariantCulture));
        Console.WriteLine("Mejor cumplimiento: Sprint " + mejorSprint + " (" + mejorPorcentaje + "%)");
        if (totalTerminado == 0)
        {
            Console.WriteLine("Defectos por punto: N/A");
        }
        else
        {
            double tasa = (double)totalDefectos / totalTerminado;
            Console.WriteLine("Defectos por punto: " + tasa.ToString("F2", CultureInfo.InvariantCulture));
        }
    }
}`,
    hints: [
      "¿Con qué valor inicial te aseguras de que el primer sprint cuente como mejor aunque tenga 0%?",
      "Usa `>` (no `>=`) para que en empate se quede el primero.",
      "Revisa que `T` no sea 0 antes de dividir los defectos.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: "3\n20 16 2\n18 18 1\n22 20 5\n",
        expectedStdout:
          "Puntos terminados: 54\nVelocidad promedio: 18.00\nMejor cumplimiento: Sprint 2 (100%)\nDefectos por punto: 0.15\n",
        visible: true,
        description: "Tres sprints",
      },
      {
        stdin: "2\n10 5 0\n10 5 3\n",
        expectedStdout:
          "Puntos terminados: 10\nVelocidad promedio: 5.00\nMejor cumplimiento: Sprint 1 (50%)\nDefectos por punto: 0.30\n",
        visible: false,
        description: "Empate en cumplimiento",
      },
      {
        stdin: "1\n8 0 2\n",
        expectedStdout:
          "Puntos terminados: 0\nVelocidad promedio: 0.00\nMejor cumplimiento: Sprint 1 (0%)\nDefectos por punto: N/A\n",
        visible: false,
        description: "Nada terminado",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
