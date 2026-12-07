import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "seg-stride-conteo",
    title: "Conteo STRIDE",
    description: "Resume un taller de modelado contando amenazas por categoría.",
    prompt: `## Resumen del taller

Lee \`n\` y después \`n\` líneas, cada una con **una** letra de STRIDE (puede venir en minúsculas). Ignora cualquier línea que no sea exactamente una letra de STRIDE.

**Salida:**

1. \`S=<a> T=<b> R=<c> I=<d> D=<e> E=<f>\` en ese orden.
2. \`Mas frecuente: <letra>\`, la de mayor conteo; en empate, la primera en el orden S, T, R, I, D, E. Si no hubo ninguna: \`Mas frecuente: NINGUNA\`.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string orden = "STRIDE";
        int[] cuenta = new int[6];
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string linea = Console.ReadLine().Trim().ToUpperInvariant();
            // TODO: si es una sola letra de STRIDE, suma en su posicion
        }
        // TODO: imprime conteos y la mas frecuente
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string orden = "STRIDE";
        int[] cuenta = new int[6];
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string linea = Console.ReadLine().Trim().ToUpperInvariant();
            if (linea.Length != 1) continue;
            int pos = orden.IndexOf(linea[0]);
            if (pos >= 0) cuenta[pos]++;
        }

        List<string> partes = new List<string>();
        for (int i = 0; i < 6; i++)
        {
            partes.Add(orden[i] + "=" + cuenta[i]);
        }
        Console.WriteLine(string.Join(" ", partes));

        int max = 0;
        string mejor = "NINGUNA";
        for (int i = 0; i < 6; i++)
        {
            if (cuenta[i] > max)
            {
                max = cuenta[i];
                mejor = orden[i].ToString();
            }
        }
        Console.WriteLine("Mas frecuente: " + mejor);
    }
}`,
    hints: [
      "¿Cómo conviertes una letra en una posición del arreglo `cuenta`?",
      "`orden.IndexOf(letra)` devuelve 0 para S, 1 para T… y -1 si no está.",
      "Para el desempate usa `>` estricto recorriendo en orden.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: "5\nS\nT\nS\nE\nI\n",
        expectedStdout: "S=2 T=1 R=0 I=1 D=0 E=1\nMas frecuente: S\n",
        visible: true,
        description: "Suplantación domina",
      },
      {
        stdin: "3\nd\nD\nr\n",
        expectedStdout: "S=0 T=0 R=1 I=0 D=2 E=0\nMas frecuente: D\n",
        visible: false,
        description: "Minúsculas",
      },
      {
        stdin: "2\nT\nI\n",
        expectedStdout: "S=0 T=1 R=0 I=1 D=0 E=0\nMas frecuente: T\n",
        visible: false,
        description: "Empate T e I",
      },
      {
        stdin: "2\nX\nSTRIDE\n",
        expectedStdout: "S=0 T=0 R=0 I=0 D=0 E=0\nMas frecuente: NINGUNA\n",
        visible: false,
        description: "Líneas inválidas se ignoran",
      },
    ],
  },
  {
    slug: "seg-riesgo-residual",
    title: "Riesgo residual",
    description: "Calcula cuánto riesgo queda después de aplicar una mitigación.",
    prompt: `## ¿Cuánto riesgo queda?

Lee una línea \`probabilidad impacto reduccion\`. La mitigación baja la probabilidad en \`reduccion\` puntos, pero **nunca por debajo de 1**. El impacto no cambia.

Niveles: BAJO 1–5, MEDIO 6–14, ALTO 15–25.

**Salida:**

\`\`\`
Inicial: <riesgo> <NIVEL>
Residual: <riesgo> <NIVEL>
\`\`\``,
    starterCode: `using System;

class Program
{
    static string Nivel(int r)
    {
        // TODO
        return "BAJO";
    }

    static void Main()
    {
        string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int prob = int.Parse(p[0]);
        int impacto = int.Parse(p[1]);
        int reduccion = int.Parse(p[2]);
        // TODO
    }
}`,
    solutionCode: `using System;

class Program
{
    static string Nivel(int r)
    {
        if (r >= 15) return "ALTO";
        if (r >= 6) return "MEDIO";
        return "BAJO";
    }

    static void Main()
    {
        string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int prob = int.Parse(p[0]);
        int impacto = int.Parse(p[1]);
        int reduccion = int.Parse(p[2]);

        int inicial = prob * impacto;
        int probResidual = Math.Max(1, prob - reduccion);
        int residual = probResidual * impacto;

        Console.WriteLine("Inicial: " + inicial + " " + Nivel(inicial));
        Console.WriteLine("Residual: " + residual + " " + Nivel(residual));
    }
}`,
    hints: [
      "¿Qué función evita que la probabilidad baje de 1?",
      "`Math.Max(1, prob - reduccion)`.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: "4 5 2\n",
        expectedStdout: "Inicial: 20 ALTO\nResidual: 10 MEDIO\n",
        visible: true,
        description: "Baja de ALTO a MEDIO",
      },
      {
        stdin: "3 2 5\n",
        expectedStdout: "Inicial: 6 MEDIO\nResidual: 2 BAJO\n",
        visible: false,
        description: "La probabilidad no baja de 1",
      },
      {
        stdin: "5 5 0\n",
        expectedStdout: "Inicial: 25 ALTO\nResidual: 25 ALTO\n",
        visible: false,
        description: "Sin mitigación",
      },
    ],
  },
  {
    slug: "seg-presupuesto-mitigaciones",
    title: "Mitigaciones con presupuesto",
    description: "Elige qué mitigaciones aplicar primero con un presupuesto limitado.",
    prompt: `## Presupuesto de seguridad

Primera línea: \`n presupuesto\`. Después \`n\` líneas \`nombre reduccion costo\`.

Recorre las mitigaciones **de mayor a menor reducción de riesgo** (en empate, en el orden de entrada). Aplica cada una si su costo cabe en el presupuesto restante; si no cabe, sáltala y sigue con la siguiente.

**Salida:** \`APLICAR: nombre\` por cada mitigación elegida, en el orden en que se eligieron, y al final \`Riesgo reducido: <suma>, Gasto: <suma>\`.`,
    starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Mitigacion
{
    public string Nombre;
    public int Reduccion;
    public int Costo;
}

class Program
{
    static void Main()
    {
        string[] cabecera = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int n = int.Parse(cabecera[0]);
        int restante = int.Parse(cabecera[1]);
        List<Mitigacion> lista = new List<Mitigacion>();
        // TODO: lee las mitigaciones, ordénalas y elige
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Mitigacion
{
    public string Nombre;
    public int Reduccion;
    public int Costo;
}

class Program
{
    static void Main()
    {
        string[] cabecera = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int n = int.Parse(cabecera[0]);
        int restante = int.Parse(cabecera[1]);
        List<Mitigacion> lista = new List<Mitigacion>();
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            Mitigacion m = new Mitigacion();
            m.Nombre = p[0];
            m.Reduccion = int.Parse(p[1]);
            m.Costo = int.Parse(p[2]);
            lista.Add(m);
        }

        int reducido = 0;
        int gasto = 0;
        foreach (Mitigacion m in lista.OrderByDescending(x => x.Reduccion))
        {
            if (m.Costo <= restante)
            {
                Console.WriteLine("APLICAR: " + m.Nombre);
                restante -= m.Costo;
                reducido += m.Reduccion;
                gasto += m.Costo;
            }
        }
        Console.WriteLine("Riesgo reducido: " + reducido + ", Gasto: " + gasto);
    }
}`,
    hints: [
      "¿Qué método ordena de mayor a menor sin alterar los empates?",
      "Después de aplicar una mitigación, descuenta su costo del presupuesto restante.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: "4 10\nmfa 12 4\nwaf 8 7\nparches 15 5\ncapacitacion 6 2\n",
        expectedStdout: "APLICAR: parches\nAPLICAR: mfa\nRiesgo reducido: 27, Gasto: 9\n",
        visible: true,
        description: "Dos mitigaciones caben",
      },
      {
        stdin: "3 3\na 5 4\nb 3 3\nc 3 1\n",
        expectedStdout: "APLICAR: b\nRiesgo reducido: 3, Gasto: 3\n",
        visible: false,
        description: "La más valiosa no cabe",
      },
      {
        stdin: "2 1\nx 9 2\ny 4 2\n",
        expectedStdout: "Riesgo reducido: 0, Gasto: 0\n",
        visible: false,
        description: "Nada cabe",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
