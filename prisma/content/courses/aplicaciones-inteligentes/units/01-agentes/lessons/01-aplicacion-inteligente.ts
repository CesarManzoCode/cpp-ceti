import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "aplicacion-inteligente",
  title: "¿Qué es una aplicación inteligente?",
  description:
    "Reconoce el ciclo percibir → decidir → actuar y prográmalo con reglas simples en C#.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# Percibir, decidir, actuar

Una **aplicación inteligente** no es "magia": es un programa que

1. **percibe** datos de su entorno (un sensor, un formulario, un texto),
2. **decide** con un criterio (reglas escritas por alguien o un modelo aprendido de datos),
3. **actúa** para acercarse a una meta.

Ejemplos cercanos: el filtro de spam de tu correo, el GPS que recalcula la ruta del camión, el termostato que enciende el clima del laboratorio.

En este curso vas a programar **desde cero** en C# cada técnica: búsqueda, reglas, lógica difusa, aprendizaje automático, algoritmos evolutivos y lenguaje natural. Empezamos con lo más simple: decidir con reglas.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    // Decide qué hacer con la temperatura leída por el sensor
    static string Decidir(int temperatura)
    {
        if (temperatura < 18) return "CALENTAR";
        if (temperatura > 26) return "ENFRIAR";
        return "MANTENER";
    }

    static void Main()
    {
        int[] lecturas = { 15, 22, 30 };
        foreach (int t in lecturas)
        {
            Console.WriteLine(t + " -> " + Decidir(t));
        }
    }
}`,
      explanation:
        "Cada lectura es una **percepción**; `Decidir` es el criterio; la cadena que devuelve es la **acción**. Toda la \"inteligencia\" de este termostato vive en dos comparaciones.",
      runnable: true,
      expectedOutput: `15 -> CALENTAR
22 -> MANTENER
30 -> ENFRIAR`,
    },
    {
      type: "quiz",
      question: "¿Cuál de estos programas es una aplicación inteligente en el sentido de este curso?",
      options: [
        "Un programa que imprime la tabla del 7.",
        "Un filtro que lee cada correo y decide si es spam según su contenido.",
        "Una calculadora que suma dos números.",
        "Un script que renombra archivos en orden alfabético.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Imprimir una tabla no percibe nada del entorno ni decide.",
        "",
        "La calculadora sigue una operación fija; no elige entre acciones.",
        "Ordenar es un algoritmo fijo, no una decisión basada en percepciones.",
      ],
      explanation:
        "El filtro percibe (el texto del correo), decide (spam o no) y actúa (mover a la bandeja correspondiente).",
    },
    {
      type: "matching",
      prompt: "Relaciona cada parte del ciclo con lo que hace el termostato del laboratorio.",
      pairs: [
        { left: "Percibir", right: "Leer 15 °C del sensor" },
        { left: "Decidir", right: "Comparar la lectura contra 18 y 26" },
        { left: "Actuar", right: "Encender la calefacción" },
        { left: "Meta", right: "Mantener el salón entre 18 y 26 °C" },
      ],
      explanation: "Las cuatro piezas aparecen en cualquier aplicación inteligente, por simple que sea.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la regla: si la temperatura es **menor** que 18 se calienta, y si es mayor que 26 la función **devuelve** \"ENFRIAR\".",
      template: `static string Decidir(int temperatura)
{
    if (temperatura {{0}} 18) return "CALENTAR";
    if (temperatura > 26) {{1}} "ENFRIAR";
    return "MANTENER";
}`,
      blanks: [
        { answer: "<", hint: "Menor que." },
        { answer: "return", hint: "La palabra que entrega el resultado de un método." },
      ],
      explanation: "Las reglas se evalúan en orden: la primera que se cumple decide.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Asistente de riego

El huerto del plantel tiene un sensor de humedad del suelo (0 a 100) y un detector de lluvia. Programa el asistente que decide el riego.

Reglas, **en este orden**:
1. Si está lloviendo (\`SI\`) → \`NO REGAR\`.
2. Si la humedad es menor que 30 → \`REGAR 20 MIN\`.
3. Si la humedad es menor que 60 → \`REGAR 10 MIN\`.
4. En otro caso → \`NO REGAR\`.

**Entrada**
- Línea 1: \`n\`, el número de lecturas.
- Siguientes \`n\` líneas: \`humedad lluvia\`, por ejemplo \`25 NO\`.

**Salida**
- Una línea por lectura con la acción exacta: \`REGAR 20 MIN\`, \`REGAR 10 MIN\` o \`NO REGAR\`.`,
        starterCode: `using System;

class Program
{
    static string Decidir(int humedad, string lluvia)
    {
        // TODO: aplica las cuatro reglas en orden
        return "";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            int humedad = int.Parse(partes[0]);
            string lluvia = partes[1];
            // TODO: imprime la decisión
        }
    }
}`,
        solutionCode: `using System;

class Program
{
    static string Decidir(int humedad, string lluvia)
    {
        if (lluvia == "SI") return "NO REGAR";
        if (humedad < 30) return "REGAR 20 MIN";
        if (humedad < 60) return "REGAR 10 MIN";
        return "NO REGAR";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            int humedad = int.Parse(partes[0]);
            string lluvia = partes[1];
            Console.WriteLine(Decidir(humedad, lluvia));
        }
    }
}`,
        hints: [
          "¿Qué regla debe revisarse antes que la humedad para no regar bajo la lluvia?",
          "Usa `if` con `return` en el orden del enunciado: la primera regla que se cumple decide.",
          "30 no es menor que 30: con humedad 30 el resultado es `REGAR 10 MIN`.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          {
            stdin: "3\n25 NO\n45 NO\n20 SI\n",
            expectedStdout: "REGAR 20 MIN\nREGAR 10 MIN\nNO REGAR\n",
            visible: true,
            description: "Las tres situaciones típicas",
          },
          {
            stdin: "2\n30 NO\n60 NO\n",
            expectedStdout: "REGAR 10 MIN\nNO REGAR\n",
            visible: false,
            description: "Fronteras 30 y 60",
          },
          {
            stdin: "1\n0 NO\n",
            expectedStdout: "REGAR 20 MIN\n",
            visible: false,
            description: "Suelo completamente seco",
          },
          {
            stdin: "2\n59 NO\n29 SI\n",
            expectedStdout: "REGAR 10 MIN\nNO REGAR\n",
            visible: false,
            description: "La lluvia manda sobre la humedad",
          },
        ],
      },
    },
  ],
});
