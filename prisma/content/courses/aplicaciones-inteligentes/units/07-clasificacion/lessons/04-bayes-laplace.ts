import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "naive-bayes-laplace",
  title: "Naive Bayes con suavizado de Laplace",
  description:
    "Evita que un valor nunca visto anule una clase sumando 1 a cada conteo, y clasifica con varias características.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# El problema del cero

Si un valor nunca apareció con una clase, su verosimilitud es 0 y **todo el producto se vuelve 0**, sin importar las demás características. Un solo dato faltante borra la evidencia.

**Suavizado de Laplace**: suma 1 a cada conteo y compensa en el denominador:

\`P(x = v | c) = (conteo(x = v, c) + 1) / (conteo(c) + K)\`

donde \`K\` es el número de **valores distintos** que esa característica tiene en el entrenamiento. Así ninguna probabilidad es 0 y las de cada característica siguen sumando 1.

Con varias características el puntaje es \`P(c) · Π P(xᵢ = vᵢ | c)\`. La a priori **no** se suaviza.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Globalization;

class Program
{
    static string F(double v)
    {
        return v.ToString("F2", CultureInfo.InvariantCulture);
    }

    static void Main()
    {
        int conteoClase = 2;
        int valoresDistintos = 2;

        int visto = 2;     // el valor apareció 2 veces con la clase
        int noVisto = 0;   // el valor nunca apareció con la clase

        Console.WriteLine("Valor visto: " + F((double)visto / conteoClase)
            + " -> " + F((visto + 1) / (double)(conteoClase + valoresDistintos)));
        Console.WriteLine("Valor no visto: " + F((double)noVisto / conteoClase)
            + " -> " + F((noVisto + 1) / (double)(conteoClase + valoresDistintos)));
    }
}`,
      explanation:
        "Sin suavizado las probabilidades eran 1 y 0; con Laplace pasan a 0.75 y 0.25. Siguen sumando 1, pero ya ninguna anula el producto.",
      runnable: true,
      expectedOutput: `Valor visto: 1.00 -> 0.75
Valor no visto: 0.00 -> 0.25`,
    },
    {
      type: "quiz",
      question: "La característica \"color\" toma en el entrenamiento los valores rojo, verde y azul. ¿Cuánto vale K para el suavizado?",
      options: ["1", "2", "3", "El número de ejemplos"],
      correctIndex: 2,
      explanation: "K es el número de valores distintos de esa característica: 3.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la fórmula de Laplace: suma **1** al conteo y el número de valores distintos (`valoresDistintos`) al denominador.",
      template: `double p = (conteo + {{0}}) / (double)(conteoClase + {{1}});`,
      blanks: [
        { answer: "1", hint: "Lo que se suma a cada conteo." },
        { answer: "valoresDistintos", hint: "K." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Naive Bayes con dos características

**Entrada**
- Línea 1: \`n\`.
- Siguientes \`n\` líneas: \`v1 v2 clase\`.
- Última línea: \`v1 v2\` del ejemplo a clasificar.

Para cada clase \`c\`:
\`puntaje = P(c) · (conteo(x1 = v1, c) + 1) / (conteo(c) + K1) · (conteo(x2 = v2, c) + 1) / (conteo(c) + K2)\`
con \`P(c) = conteo(c) / n\` y \`K1\`, \`K2\` = valores distintos de cada característica **en el entrenamiento**.

**Salida**
- Por clase en orden **ordinal**: \`clase: puntaje\` con 4 decimales.
- \`Predicción: clase\` (mayor puntaje; empate → la primera en orden ordinal).`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<string[]> filas = new List<string[]>();
        for (int i = 0; i < n; i++) filas.Add(Console.ReadLine().Split(' '));
        string[] consulta = Console.ReadLine().Split(' ');

        List<string> clases = filas.Select(f => f[2]).Distinct().OrderBy(c => c, StringComparer.Ordinal).ToList();
        int k1 = filas.Select(f => f[0]).Distinct().Count();
        int k2 = filas.Select(f => f[1]).Distinct().Count();
        // TODO: puntaje por clase y predicción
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
        List<string[]> filas = new List<string[]>();
        for (int i = 0; i < n; i++) filas.Add(Console.ReadLine().Split(' '));
        string[] consulta = Console.ReadLine().Split(' ');

        List<string> clases = filas.Select(f => f[2]).Distinct().OrderBy(c => c, StringComparer.Ordinal).ToList();
        int k1 = filas.Select(f => f[0]).Distinct().Count();
        int k2 = filas.Select(f => f[1]).Distinct().Count();

        string mejor = null;
        double mejorPuntaje = -1;
        foreach (string clase in clases)
        {
            List<string[]> deClase = filas.Where(f => f[2] == clase).ToList();
            int nc = deClase.Count;
            int c1 = deClase.Count(f => f[0] == consulta[0]);
            int c2 = deClase.Count(f => f[1] == consulta[1]);

            double puntaje = (double)nc / n;
            puntaje *= (c1 + 1) / (double)(nc + k1);
            puntaje *= (c2 + 1) / (double)(nc + k2);

            Console.WriteLine(clase + ": " + puntaje.ToString("F4", CultureInfo.InvariantCulture));
            if (puntaje > mejorPuntaje)
            {
                mejorPuntaje = puntaje;
                mejor = clase;
            }
        }
        Console.WriteLine("Predicción: " + mejor);
    }
}`,
        hints: [
          "¿Qué conteos necesitas por clase? Tres: ejemplos de la clase y coincidencias en cada característica.",
          "Filtra con `filas.Where(f => f[2] == clase)` y cuenta coincidencias con `Count(...)`.",
          "Cuidado con la división entera: convierte a `double` antes de dividir.",
        ],
        difficulty: "hard",
        xpReward: 32,
        testCases: [
          {
            stdin: "6\nsoleado fuerte NO\nsoleado debil SI\nnublado debil SI\nlluvioso fuerte NO\nlluvioso debil SI\nnublado fuerte SI\nlluvioso fuerte\n",
            expectedStdout: "NO: 0.1000\nSI: 0.0635\nPredicción: NO\n",
            visible: true,
            description: "Lluvia y viento fuerte",
          },
          {
            stdin: "6\nsoleado fuerte NO\nsoleado debil SI\nnublado debil SI\nlluvioso fuerte NO\nlluvioso debil SI\nnublado fuerte SI\nnublado debil\n",
            expectedStdout: "NO: 0.0167\nSI: 0.1905\nPredicción: SI\n",
            visible: false,
            description: "Valores nunca vistos con NO",
          },
          {
            stdin: "4\nrojo chico A\nrojo grande A\nazul chico B\nazul grande B\nverde chico\n",
            expectedStdout: "A: 0.0625\nB: 0.0625\nPredicción: A\n",
            visible: false,
            description: "Valor fuera del entrenamiento y empate",
          },
          {
            stdin: "5\nsi si OK\nsi no OK\nno no FALLA\nno si OK\nno no FALLA\nno no\n",
            expectedStdout: "FALLA: 0.2250\nOK: 0.0960\nPredicción: FALLA\n",
            visible: false,
            description: "La clase minoritaria gana",
          },
        ],
      },
    },
  ],
});
