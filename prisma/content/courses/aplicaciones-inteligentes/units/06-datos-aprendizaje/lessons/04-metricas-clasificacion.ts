import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "metricas-de-clasificacion",
  title: "Exactitud, matriz de confusión, precisión y exhaustividad",
  description:
    "Mide un clasificador binario más allá de la exactitud con la matriz de confusión, la precisión y la exhaustividad.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# ¿Qué tan bueno es el clasificador?

Compara la etiqueta **real** con la **predicha**. Con una clase positiva (\`SI\`) hay cuatro casos, la **matriz de confusión**:

| | predijo SI | predijo NO |
| --- | --- | --- |
| **real SI** | VP (verdadero positivo) | FN (falso negativo) |
| **real NO** | FP (falso positivo) | VN (verdadero negativo) |

- **Exactitud** = (VP + VN) / total — ¿cuántas acertó?
- **Precisión** = VP / (VP + FP) — de lo que dijo SI, ¿cuánto era SI?
- **Exhaustividad** (*recall*) = VP / (VP + FN) — de los SI reales, ¿cuántos encontró?

Si un denominador es 0, el curso define la métrica como 0.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        string[] real = { "SI", "SI", "NO", "NO", "SI", "NO" };
        string[] pred = { "SI", "NO", "NO", "SI", "SI", "SI" };

        int vp = 0, fp = 0, fn = 0, vn = 0;
        for (int i = 0; i < real.Length; i++)
        {
            if (real[i] == "SI" && pred[i] == "SI") vp++;
            else if (real[i] == "NO" && pred[i] == "SI") fp++;
            else if (real[i] == "SI" && pred[i] == "NO") fn++;
            else vn++;
        }
        double exactitud = (double)(vp + vn) / real.Length;

        Console.WriteLine("VP=" + vp + " FP=" + fp);
        Console.WriteLine("FN=" + fn + " VN=" + vn);
        Console.WriteLine("Exactitud: " + exactitud.ToString("F2", CultureInfo.InvariantCulture));
    }
}`,
      explanation:
        "El cast `(double)` es indispensable: `3 / 6` entre enteros da 0. Con la matriz se ve que este modelo dispara muchos falsos positivos (2 de 4 SI predichos eran NO).",
      runnable: true,
      expectedOutput: `VP=2 FP=2
FN=1 VN=1
Exactitud: 0.50`,
    },
    {
      type: "quiz",
      question:
        "Un detector de enfermedades no debe dejar ir a casa a ningún paciente enfermo. ¿Qué métrica priorizas?",
      options: ["Precisión", "Exhaustividad", "Exactitud", "Número de verdaderos negativos"],
      correctIndex: 1,
      feedbackPerOption: [
        "La precisión castiga las falsas alarmas, no los enfermos que se escapan.",
        "",
        "Con pocos enfermos, la exactitud puede ser alta aunque se escapen casi todos.",
        "Los VN son los sanos bien identificados; no miden a los enfermos perdidos.",
      ],
      explanation: "Exhaustividad = de los enfermos reales, cuántos detectó. Los FN son lo que se quiere evitar.",
    },
    {
      type: "matching",
      prompt: "Un filtro de spam (positivo = SPAM). Relaciona cada caso.",
      pairs: [
        { left: "Era spam y lo mandó a spam", right: "VP" },
        { left: "Era de tu profe y lo mandó a spam", right: "FP" },
        { left: "Era spam y llegó a tu bandeja", right: "FN" },
        { left: "Era de tu profe y llegó a tu bandeja", right: "VN" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Completa los denominadores (con protección contra cero).",
      template: `double precision = (vp + fp) == 0 ? 0 : (double)vp / ({{0}});
double exhaustividad = (vp + fn) == 0 ? 0 : (double)vp / ({{1}});`,
      blanks: [
        { answer: "vp + fp", pattern: "\\s*vp\\s*\\+\\s*fp\\s*|\\s*fp\\s*\\+\\s*vp\\s*", hint: "Todo lo que predijo SI." },
        { answer: "vp + fn", pattern: "\\s*vp\\s*\\+\\s*fn\\s*|\\s*fn\\s*\\+\\s*vp\\s*", hint: "Todo lo que realmente era SI." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Reporte de evaluación

La clase positiva es \`SI\`.

**Entrada**
- Línea 1: \`n\`.
- Siguientes \`n\` líneas: \`real predicho\`.

**Salida**
\`\`\`
VP=a FP=b FN=c VN=d
Exactitud: x
Precisión: y
Exhaustividad: z
\`\`\`
con dos decimales; una métrica con denominador 0 vale \`0.00\`.`,
        starterCode: `using System;
using System.Globalization;

class Program
{
    static string F(double v)
    {
        return v.ToString("F2", CultureInfo.InvariantCulture);
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int vp = 0, fp = 0, fn = 0, vn = 0;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            string real = p[0];
            string pred = p[1];
            // TODO: clasifica en VP, FP, FN o VN
        }
        // TODO: calcula e imprime las métricas
    }
}`,
        solutionCode: `using System;
using System.Globalization;

class Program
{
    static string F(double v)
    {
        return v.ToString("F2", CultureInfo.InvariantCulture);
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int vp = 0, fp = 0, fn = 0, vn = 0;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            string real = p[0];
            string pred = p[1];
            if (real == "SI" && pred == "SI") vp++;
            else if (real == "NO" && pred == "SI") fp++;
            else if (real == "SI" && pred == "NO") fn++;
            else vn++;
        }
        double exactitud = n == 0 ? 0 : (double)(vp + vn) / n;
        double precision = (vp + fp) == 0 ? 0 : (double)vp / (vp + fp);
        double exhaustividad = (vp + fn) == 0 ? 0 : (double)vp / (vp + fn);

        Console.WriteLine("VP=" + vp + " FP=" + fp + " FN=" + fn + " VN=" + vn);
        Console.WriteLine("Exactitud: " + F(exactitud));
        Console.WriteLine("Precisión: " + F(precision));
        Console.WriteLine("Exhaustividad: " + F(exhaustividad));
    }
}`,
        hints: [
          "¿Qué combinación de real y predicho corresponde a un falso positivo?",
          "Convierte a `double` antes de dividir.",
          "Si nunca predijo SI, `vp + fp` es 0: la precisión vale 0.",
        ],
        difficulty: "medium",
        xpReward: 26,
        testCases: [
          {
            stdin: "10\nSI SI\nNO NO\nSI NO\nNO SI\nSI SI\nNO NO\nNO SI\nSI SI\nNO NO\nNO NO\n",
            expectedStdout: "VP=3 FP=2 FN=1 VN=4\nExactitud: 0.70\nPrecisión: 0.60\nExhaustividad: 0.75\n",
            visible: true,
            description: "Diez predicciones",
          },
          {
            stdin: "3\nSI NO\nNO NO\nNO NO\n",
            expectedStdout: "VP=0 FP=0 FN=1 VN=2\nExactitud: 0.67\nPrecisión: 0.00\nExhaustividad: 0.00\n",
            visible: false,
            description: "Nunca predice SI",
          },
          {
            stdin: "2\nSI SI\nNO NO\n",
            expectedStdout: "VP=1 FP=0 FN=0 VN=1\nExactitud: 1.00\nPrecisión: 1.00\nExhaustividad: 1.00\n",
            visible: false,
            description: "Perfecto",
          },
          {
            stdin: "4\nNO SI\nNO SI\nNO NO\nNO SI\n",
            expectedStdout: "VP=0 FP=3 FN=0 VN=1\nExactitud: 0.25\nPrecisión: 0.00\nExhaustividad: 0.00\n",
            visible: false,
            description: "Sin positivos reales",
          },
        ],
      },
    },
  ],
});
