import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "distancia-euclidiana",
  title: "Distancia euclidiana y el vecino más cercano",
  description:
    "Mide qué tan parecidos son dos ejemplos con la distancia euclidiana y clasifica copiando la etiqueta del más cercano.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Parecido = cerca

Si cada ejemplo es un punto (sus características son coordenadas), "parecido" se puede medir como **distancia**. La **euclidiana** es la línea recta:

\`d(a, b) = √( Σ (aᵢ - bᵢ)² )\`

Con dos características: \`d = √((x1 - x2)² + (y1 - y2)²)\`.

El clasificador más simple, **1‑NN** (un vecino más cercano), predice para un ejemplo nuevo la etiqueta del ejemplo de entrenamiento más cercano. No "entrena" nada: guarda los datos y compara. Por eso se le llama **aprendizaje perezoso**.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Globalization;

class Program
{
    static double Distancia(double[] a, double[] b)
    {
        double suma = 0;
        for (int i = 0; i < a.Length; i++)
        {
            suma += (a[i] - b[i]) * (a[i] - b[i]);
        }
        return Math.Sqrt(suma);
    }

    static void Main()
    {
        double d1 = Distancia(new double[] { 1, 2 }, new double[] { 4, 6 });
        double d2 = Distancia(new double[] { 0, 0 }, new double[] { 1, 1 });
        Console.WriteLine("d1 = " + d1.ToString("F2", CultureInfo.InvariantCulture));
        Console.WriteLine("d2 = " + d2.ToString("F2", CultureInfo.InvariantCulture));
    }
}`,
      explanation:
        "La primera es el triángulo 3‑4‑5: √(9 + 16) = 5. La segunda es la diagonal de un cuadrado de lado 1: √2 ≈ 1.41. La función sirve para cualquier número de características.",
      runnable: true,
      expectedOutput: `d1 = 5.00
d2 = 1.41`,
    },
    {
      type: "quiz",
      question: "Ejemplo nuevo en (2, 2). ¿Cuál de estos ejemplos de entrenamiento está más cerca?",
      options: ["(5, 2)", "(2, 6)", "(3, 3)", "(0, 5)"],
      correctIndex: 2,
      explanation: "(3,3) está a √2 ≈ 1.41; (5,2) a 3; (2,6) a 4; (0,5) a √13 ≈ 3.61.",
    },
    {
      type: "fill_blank",
      prompt: "Completa: el término de cada coordenada es la diferencia **multiplicada por sí misma**, y al final se saca raíz cuadrada.",
      template: `suma += (a[i] - b[i]) {{0}} (a[i] - b[i]);
...
return Math.{{1}}(suma);`,
      blanks: [
        { answer: "*", hint: "Elevar al cuadrado." },
        { answer: "Sqrt", hint: "Raíz cuadrada." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Clasificador 1‑NN de frutas

**Entrada**
- Línea 1: \`x y\`, las características del ejemplo nuevo.
- Línea 2: \`n\`.
- Siguientes \`n\` líneas: \`x y etiqueta\`.

**Salida**
- Por ejemplo de entrenamiento, en orden: \`d etiqueta\` con la distancia a dos decimales.
- Al final: \`Predicción: etiqueta\` del más cercano; si hay empate, el que aparece **primero**.`,
        starterCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        string[] q = Console.ReadLine().Split(' ');
        double qx = double.Parse(q[0], CultureInfo.InvariantCulture);
        double qy = double.Parse(q[1], CultureInfo.InvariantCulture);
        int n = int.Parse(Console.ReadLine());
        string prediccion = "";
        double mejor = double.MaxValue;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            // TODO
        }
        // TODO
    }
}`,
        solutionCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        string[] q = Console.ReadLine().Split(' ');
        double qx = double.Parse(q[0], CultureInfo.InvariantCulture);
        double qy = double.Parse(q[1], CultureInfo.InvariantCulture);
        int n = int.Parse(Console.ReadLine());
        string prediccion = "";
        double mejor = double.MaxValue;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            double x = double.Parse(p[0], CultureInfo.InvariantCulture);
            double y = double.Parse(p[1], CultureInfo.InvariantCulture);
            string etiqueta = p[2];
            double d = Math.Sqrt((x - qx) * (x - qx) + (y - qy) * (y - qy));
            Console.WriteLine(d.ToString("F2", CultureInfo.InvariantCulture) + " " + etiqueta);
            if (d < mejor)
            {
                mejor = d;
                prediccion = etiqueta;
            }
        }
        Console.WriteLine("Predicción: " + prediccion);
    }
}`,
        hints: [
          "¿Qué comparación conserva al primero cuando dos distancias son iguales?",
          "Calcula `Math.Sqrt(dx * dx + dy * dy)` para cada ejemplo.",
          "Actualiza la predicción sólo si `d < mejor`.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: "3 4\n3\n0 0 NARANJA\n6 8 LIMON\n3 5 NARANJA\n",
            expectedStdout: "5.00 NARANJA\n5.00 LIMON\n1.00 NARANJA\nPredicción: NARANJA\n",
            visible: true,
            description: "Gana el último",
          },
          {
            stdin: "0 0\n2\n1 1 A\n-1 -1 B\n",
            expectedStdout: "1.41 A\n1.41 B\nPredicción: A\n",
            visible: false,
            description: "Empate: gana el primero",
          },
          {
            stdin: "2 2\n1\n2 2 X\n",
            expectedStdout: "0.00 X\nPredicción: X\n",
            visible: false,
            description: "Ejemplo idéntico",
          },
          {
            stdin: "1 1\n3\n4 5 P\n1 3 Q\n0 0 R\n",
            expectedStdout: "5.00 P\n2.00 Q\n1.41 R\nPredicción: R\n",
            visible: false,
            description: "Diagonal más corta",
          },
        ],
      },
    },
  ],
});
