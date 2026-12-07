import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "entrenar-perceptron",
  title: "Entrenar un perceptrón",
  description:
    "Aplica la regla de aprendizaje del perceptrón con tasa η y épocas fijas hasta que aprenda AND u OR.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Aprender de los errores

El perceptrón empieza con pesos en **cero** y recorre los ejemplos **en orden**. Para cada uno:

1. Predice \`ŷ\` con el escalón (\`z ≥ 0 → 1\`).
2. Calcula el error \`e = y − ŷ\` (vale −1, 0 o 1).
3. Ajusta:
   - \`w1 = w1 + η·e·x1\`
   - \`w2 = w2 + η·e·x2\`
   - \`b = b + η·e\`

\`η\` (eta) es la **tasa de aprendizaje**: el tamaño de cada corrección. Si \`e = 0\`, nada cambia.

Una pasada completa por los datos es una **época**. Si en una época no hay errores, el perceptrón **convergió**. Si los datos no son linealmente separables (como XOR), nunca converge: por eso se fija un número máximo de épocas.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int[,] datos = { { 0, 0, 0 }, { 0, 1, 0 }, { 1, 0, 0 }, { 1, 1, 1 } }; // AND
        int w1 = 0, w2 = 0, b = 0, eta = 1;

        for (int epoca = 1; epoca <= 2; epoca++)
        {
            for (int i = 0; i < 4; i++)
            {
                int x1 = datos[i, 0], x2 = datos[i, 1], y = datos[i, 2];
                int pred = w1 * x1 + w2 * x2 + b >= 0 ? 1 : 0;
                int e = y - pred;
                w1 += eta * e * x1;
                w2 += eta * e * x2;
                b += eta * e;
            }
            Console.WriteLine("Época " + epoca + ": w1=" + w1 + " w2=" + w2 + " b=" + b);
        }
    }
}`,
      explanation:
        "En la época 1, (0,0) se activa por error (z = 0) y baja el sesgo; (1,1) no se activa y sube los pesos. En la época 2 siguen las correcciones. Si continúas, AND converge en la época 6 con w = (2, 1) y b = −3.",
      runnable: true,
      expectedOutput: `Época 1: w1=1 w2=1 b=0
Época 2: w1=2 w2=1 b=-1`,
    },
    {
      type: "quiz",
      question: "El perceptrón predijo 1 pero la respuesta era 0, con x = (1, 0) y η = 0.5. ¿Qué pasa con w1?",
      options: ["Sube 0.5", "Baja 0.5", "No cambia", "Baja 1"],
      correctIndex: 1,
      explanation: "e = 0 − 1 = −1, así que w1 cambia en η·e·x1 = 0.5·(−1)·1 = −0.5.",
    },
    {
      type: "code_completion",
      prompt: "Ordena los pasos de una época de entrenamiento.",
      lines: [
        "// 1. Tomar el siguiente ejemplo (x1, x2, y)",
        "// 2. Calcular z = w1·x1 + w2·x2 + b",
        "// 3. Predecir con el escalón",
        "// 4. Calcular e = y − predicción",
        "// 5. Actualizar w1, w2 y b con η·e",
      ],
    },
    {
      type: "fill_blank",
      prompt: "Completa la regla de actualización: el error es **real menos predicho** y el sesgo se mueve con `eta * e`.",
      template: `int e = y - {{0}};
w1 += eta * e * x1;
w2 += eta * e * x2;
b += {{1}};`,
      blanks: [
        { answer: "pred", hint: "La predicción." },
        { answer: "eta * e", pattern: "\\s*(eta\\s*\\*\\s*e|e\\s*\\*\\s*eta)\\s*", hint: "Como los pesos, pero sin x." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Entrena una compuerta lógica

**Entrada**
- Línea 1: \`η épocas\` (η puede tener decimales).
- Línea 2: \`n\`.
- Siguientes \`n\` líneas: \`x1 x2 y\` (enteros, \`y\` es 0 o 1).

**Reglas**
- Pesos y sesgo empiezan en 0. Recorre los ejemplos en orden durante exactamente \`épocas\` épocas, aplicando la regla de la lección.
- Escalón: \`z ≥ 0 → 1\`.

**Salida**
- \`w1=… w2=… b=…\` con dos decimales.
- Por ejemplo, con los pesos finales: \`x1 x2 -> predicción\`.
- \`Errores: k\`, cuántos ejemplos clasifica mal el modelo final.`,
        starterCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        string[] cfg = Console.ReadLine().Split(' ');
        double eta = double.Parse(cfg[0], CultureInfo.InvariantCulture);
        int epocas = int.Parse(cfg[1]);
        int n = int.Parse(Console.ReadLine());
        int[] x1 = new int[n];
        int[] x2 = new int[n];
        int[] y = new int[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            x1[i] = int.Parse(p[0]);
            x2[i] = int.Parse(p[1]);
            y[i] = int.Parse(p[2]);
        }
        double w1 = 0, w2 = 0, b = 0;
        // TODO: entrena y reporta
    }
}`,
        solutionCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        string[] cfg = Console.ReadLine().Split(' ');
        double eta = double.Parse(cfg[0], CultureInfo.InvariantCulture);
        int epocas = int.Parse(cfg[1]);
        int n = int.Parse(Console.ReadLine());
        int[] x1 = new int[n];
        int[] x2 = new int[n];
        int[] y = new int[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            x1[i] = int.Parse(p[0]);
            x2[i] = int.Parse(p[1]);
            y[i] = int.Parse(p[2]);
        }
        double w1 = 0, w2 = 0, b = 0;

        for (int ep = 0; ep < epocas; ep++)
        {
            for (int i = 0; i < n; i++)
            {
                int pred = w1 * x1[i] + w2 * x2[i] + b >= 0 ? 1 : 0;
                int e = y[i] - pred;
                w1 += eta * e * x1[i];
                w2 += eta * e * x2[i];
                b += eta * e;
            }
        }

        Console.WriteLine("w1=" + w1.ToString("F2", CultureInfo.InvariantCulture)
            + " w2=" + w2.ToString("F2", CultureInfo.InvariantCulture)
            + " b=" + b.ToString("F2", CultureInfo.InvariantCulture));
        int errores = 0;
        for (int i = 0; i < n; i++)
        {
            int pred = w1 * x1[i] + w2 * x2[i] + b >= 0 ? 1 : 0;
            Console.WriteLine(x1[i] + " " + x2[i] + " -> " + pred);
            if (pred != y[i]) errores++;
        }
        Console.WriteLine("Errores: " + errores);
    }
}`,
        hints: [
          "¿Cuántos ciclos anidados necesitas para recorrer épocas y ejemplos?",
          "Dentro: predice, calcula `e = y - pred` y actualiza los tres parámetros con `eta * e`.",
          "Después de entrenar, vuelve a recorrer los ejemplos sólo para predecir y contar errores.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "0.5 6\n4\n0 0 0\n0 1 0\n1 0 0\n1 1 1\n",
            expectedStdout: "w1=1.00 w2=0.50 b=-1.50\n0 0 -> 0\n0 1 -> 0\n1 0 -> 0\n1 1 -> 1\nErrores: 0\n",
            visible: true,
            description: "AND aprendido",
          },
          {
            stdin: "1 2\n4\n0 0 0\n0 1 0\n1 0 0\n1 1 1\n",
            expectedStdout: "w1=2.00 w2=1.00 b=-1.00\n0 0 -> 0\n0 1 -> 1\n1 0 -> 1\n1 1 -> 1\nErrores: 2\n",
            visible: false,
            description: "AND con pocas épocas",
          },
          {
            stdin: "0.25 4\n4\n0 0 0\n0 1 1\n1 0 1\n1 1 1\n",
            expectedStdout: "w1=0.25 w2=0.25 b=-0.25\n0 0 -> 0\n0 1 -> 1\n1 0 -> 1\n1 1 -> 1\nErrores: 0\n",
            visible: false,
            description: "OR aprendido",
          },
          {
            stdin: "1 0\n2\n0 0 0\n1 1 1\n",
            expectedStdout: "w1=0.00 w2=0.00 b=0.00\n0 0 -> 1\n1 1 -> 1\nErrores: 1\n",
            visible: false,
            description: "Cero épocas",
          },
          {
            stdin: "1 1\n4\n0 0 0\n0 1 1\n1 0 1\n1 1 1\n",
            expectedStdout: "w1=0.00 w2=1.00 b=0.00\n0 0 -> 1\n0 1 -> 1\n1 0 -> 1\n1 1 -> 1\nErrores: 1\n",
            visible: false,
            description: "OR tras una época",
          },
        ],
      },
    },
  ],
});
