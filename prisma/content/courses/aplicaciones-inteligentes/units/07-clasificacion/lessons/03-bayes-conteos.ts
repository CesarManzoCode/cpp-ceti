import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "naive-bayes-conteos",
  title: "Naive Bayes: probabilidades con conteos",
  description:
    "Estima probabilidades a priori y verosimilitudes contando ejemplos y clasifica con el puntaje más alto.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Contar para predecir

**Naive Bayes** elige la clase \`c\` con mayor puntaje

\`P(c) · P(x₁ | c) · P(x₂ | c) · …\`

y todo se estima **contando** en los datos de entrenamiento:

- **Probabilidad a priori**: \`P(c) = (ejemplos de clase c) / (total)\`.
- **Verosimilitud**: \`P(x = v | c) = (ejemplos de clase c con x = v) / (ejemplos de clase c)\`.

Es "ingenuo" (*naive*) porque supone que las características son **independientes** dada la clase. Casi nunca es cierto, pero funciona sorprendentemente bien en texto, spam y diagnósticos simples.

En esta lección hay **una** característica; en la siguiente, varias.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Globalization;
using System.Linq;

class Program
{
    static string F(double v)
    {
        return v.ToString("F2", CultureInfo.InvariantCulture);
    }

    static void Main()
    {
        string[] clima = { "soleado", "soleado", "nublado", "lluvioso", "lluvioso", "soleado" };
        string[] juega = { "NO", "SI", "SI", "SI", "NO", "SI" };

        foreach (string c in new string[] { "SI", "NO" })
        {
            int conteoClase = juega.Count(j => j == c);
            int conteoValor = Enumerable.Range(0, clima.Length)
                .Count(i => juega[i] == c && clima[i] == "soleado");
            double prior = (double)conteoClase / juega.Length;
            double verosimilitud = (double)conteoValor / conteoClase;
            Console.WriteLine("P(" + c + ") = " + F(prior));
            Console.WriteLine("P(soleado|" + c + ") = " + F(verosimilitud));
        }
    }
}`,
      explanation:
        "4 de 6 días se jugó: P(SI) = 0.67. De esos 4, 2 eran soleados: P(soleado|SI) = 0.50. La verosimilitud se divide entre los ejemplos **de esa clase**, no entre el total.",
      runnable: true,
      expectedOutput: `P(SI) = 0.67
P(soleado|SI) = 0.50
P(NO) = 0.33
P(soleado|NO) = 0.50`,
    },
    {
      type: "quiz",
      question: "¿Qué supone Naive Bayes que lo hace \"ingenuo\"?",
      options: [
        "Que todas las clases tienen la misma probabilidad.",
        "Que las características son independientes entre sí dada la clase.",
        "Que los datos no tienen errores.",
        "Que sólo hay dos clases.",
      ],
      correctIndex: 1,
      explanation: "Por esa suposición la probabilidad conjunta se vuelve un simple producto de probabilidades individuales.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada término con su cálculo por conteo.",
      pairs: [
        { left: "P(c), a priori", right: "Ejemplos de la clase / total" },
        { left: "P(v | c), verosimilitud", right: "Ejemplos de la clase con valor v / ejemplos de la clase" },
        { left: "Puntaje de la clase", right: "A priori por verosimilitudes" },
        { left: "Predicción", right: "La clase con mayor puntaje" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Completa: la a priori se divide entre el **total** de ejemplos; la verosimilitud, entre los ejemplos **de la clase** (`conteoClase[c]`).",
      template: `double prior = (double)conteoClase[c] / {{0}};
double verosimilitud = (double)conteoValor / {{1}};`,
      blanks: [
        { answer: "total", hint: "Todos los ejemplos." },
        { answer: "conteoClase[c]", pattern: "\\s*conteoClase\\[\\s*c\\s*\\]\\s*", hint: "Sólo los de la clase c." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿Asistirá a la asesoría?

Con una sola característica (el turno), calcula el puntaje de Naive Bayes de cada clase para un valor nuevo.

**Entrada**
- Línea 1: \`n\`.
- Siguientes \`n\` líneas: \`valor clase\`.
- Última línea: el valor a clasificar.

**Salida**
- Por clase, en orden **ordinal**: \`clase: prior=p verosimilitud=v puntaje=s\` (\`p\` y \`v\` con 2 decimales, \`s = p·v\` con **4** decimales: \`"F4"\`).
- Al final: \`Predicción: clase\` con mayor puntaje; empate → la primera en orden ordinal.`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] valores = new string[n];
        string[] clases = new string[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            valores[i] = p[0];
            clases[i] = p[1];
        }
        string consulta = Console.ReadLine().Trim();

        // conteo[c] = ejemplos de la clase; conValor[c] = de esos, cuántos tienen el valor consultado
        SortedDictionary<string, int> conteo = new SortedDictionary<string, int>(StringComparer.Ordinal);
        Dictionary<string, int> conValor = new Dictionary<string, int>();
        // TODO
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Globalization;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] valores = new string[n];
        string[] clases = new string[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            valores[i] = p[0];
            clases[i] = p[1];
        }
        string consulta = Console.ReadLine().Trim();

        SortedDictionary<string, int> conteo = new SortedDictionary<string, int>(StringComparer.Ordinal);
        Dictionary<string, int> conValor = new Dictionary<string, int>();
        for (int i = 0; i < n; i++)
        {
            if (!conteo.ContainsKey(clases[i]))
            {
                conteo[clases[i]] = 0;
                conValor[clases[i]] = 0;
            }
            conteo[clases[i]]++;
            if (valores[i] == consulta) conValor[clases[i]]++;
        }

        string mejor = null;
        double mejorPuntaje = -1;
        foreach (KeyValuePair<string, int> par in conteo)
        {
            double prior = (double)par.Value / n;
            double verosimilitud = (double)conValor[par.Key] / par.Value;
            double puntaje = prior * verosimilitud;
            Console.WriteLine(par.Key + ": prior=" + prior.ToString("F2", CultureInfo.InvariantCulture)
                + " verosimilitud=" + verosimilitud.ToString("F2", CultureInfo.InvariantCulture)
                + " puntaje=" + puntaje.ToString("F4", CultureInfo.InvariantCulture));
            if (puntaje > mejorPuntaje)
            {
                mejorPuntaje = puntaje;
                mejor = par.Key;
            }
        }
        Console.WriteLine("Predicción: " + mejor);
    }
}`,
        hints: [
          "¿Qué dos conteos por clase necesitas?",
          "Un solo recorrido basta: suma 1 a `conteo[c]` siempre y a `conValor[c]` sólo si el valor coincide con la consulta.",
          "Al recorrer el `SortedDictionary` las clases salen en orden; usa `>` para respetar el empate.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: "8\nmanana SI\ntarde NO\nmanana SI\nnoche NO\ntarde SI\nmanana NO\nnoche NO\ntarde SI\nmanana\n",
            expectedStdout: "NO: prior=0.50 verosimilitud=0.25 puntaje=0.1250\nSI: prior=0.50 verosimilitud=0.50 puntaje=0.2500\nPredicción: SI\n",
            visible: true,
            description: "Turno matutino",
          },
          {
            stdin: "3\nrojo A\nazul B\nrojo A\nazul\n",
            expectedStdout: "A: prior=0.67 verosimilitud=0.00 puntaje=0.0000\nB: prior=0.33 verosimilitud=1.00 puntaje=0.3333\nPredicción: B\n",
            visible: false,
            description: "La verosimilitud cero anula a la clase mayoritaria",
          },
          {
            stdin: "2\nx P\ny Q\nz\n",
            expectedStdout: "P: prior=0.50 verosimilitud=0.00 puntaje=0.0000\nQ: prior=0.50 verosimilitud=0.00 puntaje=0.0000\nPredicción: P\n",
            visible: false,
            description: "Valor nunca visto: empate en cero",
          },
          {
            stdin: "5\nalto SI\nalto SI\nbajo NO\nalto NO\nbajo SI\nalto\n",
            expectedStdout: "NO: prior=0.40 verosimilitud=0.50 puntaje=0.2000\nSI: prior=0.60 verosimilitud=0.67 puntaje=0.4000\nPredicción: SI\n",
            visible: false,
            description: "Clases desbalanceadas",
          },
        ],
      },
    },
  ],
});
