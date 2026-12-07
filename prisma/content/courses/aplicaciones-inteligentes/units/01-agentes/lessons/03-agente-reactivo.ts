import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "agente-reactivo-simple",
  title: "Agente reactivo simple",
  description:
    "Programa reglas condición–acción y simula a la aspiradora en su mundo de dos celdas, actualizando el entorno paso a paso.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Reglas condición–acción

Un **agente reactivo simple** decide **sólo con la percepción actual**, mediante reglas *si condición → acción*:

- si la celda está **SUCIA** → \`ASPIRAR\`
- si estoy en **A** (y está limpia) → \`DERECHA\`
- si estoy en **B** (y está limpia) → \`IZQUIERDA\`

No recuerda nada: no sabe si ya limpió la otra celda. Funciona bien cuando el entorno es **totalmente observable**; si no lo es, puede quedarse dando vueltas para siempre.

Para **simularlo** necesitas dos cosas separadas: el **agente** (elige la acción) y el **entorno** (cambia cuando el agente actúa).`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    // El agente: sólo mira la percepción actual
    static string Reflejo(string ubicacion, string estado)
    {
        if (estado == "SUCIO") return "ASPIRAR";
        if (ubicacion == "A") return "DERECHA";
        return "IZQUIERDA";
    }

    static void Main()
    {
        Console.WriteLine(Reflejo("A", "SUCIO"));
        Console.WriteLine(Reflejo("A", "LIMPIO"));
        Console.WriteLine(Reflejo("B", "LIMPIO"));
        Console.WriteLine(Reflejo("B", "SUCIO"));
    }
}`,
      explanation:
        "Tres reglas, revisadas en orden. Observa que `Reflejo` no modifica nada: decidir y cambiar el mundo son responsabilidades distintas.",
      runnable: true,
      expectedOutput: `ASPIRAR
DERECHA
IZQUIERDA
ASPIRAR`,
    },
    {
      type: "quiz",
      question: "¿Qué información usa un agente reactivo simple para decidir?",
      options: [
        "Toda la historia de percepciones.",
        "Sólo la percepción actual.",
        "Un mapa completo del entorno que construye con el tiempo.",
        "Las acciones que tomarán otros agentes.",
      ],
      correctIndex: 1,
      explanation:
        "Por eso es simple y rápido, pero también frágil: si la percepción actual no basta para decidir bien, se equivoca.",
    },
    {
      type: "code_completion",
      prompt: "Ordena el agente reflejo: la regla de suciedad va primero.",
      lines: [
        "static string Reflejo(string ubicacion, string estado)",
        "{",
        "    if (estado == \"SUCIO\") return \"ASPIRAR\";",
        "    if (ubicacion == \"A\") return \"DERECHA\";",
        "    return \"IZQUIERDA\";",
        "}",
      ],
      explanation: "Si moverse se revisara antes que aspirar, la aspiradora nunca limpiaría.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la actualización del **entorno** después de la acción: al aspirar, la celda queda `\"LIMPIO\"`; al ir a la derecha, la ubicación pasa a `\"B\"`.",
      template: `if (accion == "ASPIRAR")
{
    if (ubicacion == "A") estadoA = {{0}};
    else estadoB = "LIMPIO";
}
else if (accion == "DERECHA") ubicacion = {{1}};
else ubicacion = "A";`,
      blanks: [
        { answer: "\"LIMPIO\"", hint: "Cadena entre comillas." },
        { answer: "\"B\"", hint: "La celda de la derecha." },
      ],
      explanation: "El entorno es el que cambia; el agente sólo propone la acción.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Simulador de la aspiradora

Simula \`k\` pasos de la aspiradora reactiva en el mundo de dos celdas.

En cada paso:
1. El agente percibe \`(ubicación, estado de esa celda)\`.
2. Elige la acción con las reglas: SUCIO → \`ASPIRAR\`; en A → \`DERECHA\`; en B → \`IZQUIERDA\`.
3. El entorno cambia: \`ASPIRAR\` deja la celda actual en \`LIMPIO\`; \`DERECHA\` mueve a B; \`IZQUIERDA\` mueve a A.

**Entrada**
- Línea 1: estado de A y estado de B (\`SUCIO\` o \`LIMPIO\`), separados por espacio.
- Línea 2: ubicación inicial (\`A\` o \`B\`).
- Línea 3: \`k\`, número de pasos.

**Salida**
- Una línea por paso: \`paso ubicacion accion\` (la ubicación es donde estaba al percibir), por ejemplo \`1 A ASPIRAR\`.
- Al final: \`Estado final: A=<estado> B=<estado>\`.`,
        starterCode: `using System;

class Program
{
    static string Reflejo(string ubicacion, string estado)
    {
        if (estado == "SUCIO") return "ASPIRAR";
        if (ubicacion == "A") return "DERECHA";
        return "IZQUIERDA";
    }

    static void Main()
    {
        string[] estados = Console.ReadLine().Split(' ');
        string estadoA = estados[0];
        string estadoB = estados[1];
        string ubicacion = Console.ReadLine().Trim();
        int k = int.Parse(Console.ReadLine());

        for (int paso = 1; paso <= k; paso++)
        {
            // TODO: percibe, decide, imprime y actualiza el entorno
        }

        // TODO: imprime el estado final
    }
}`,
        solutionCode: `using System;

class Program
{
    static string Reflejo(string ubicacion, string estado)
    {
        if (estado == "SUCIO") return "ASPIRAR";
        if (ubicacion == "A") return "DERECHA";
        return "IZQUIERDA";
    }

    static void Main()
    {
        string[] estados = Console.ReadLine().Split(' ');
        string estadoA = estados[0];
        string estadoB = estados[1];
        string ubicacion = Console.ReadLine().Trim();
        int k = int.Parse(Console.ReadLine());

        for (int paso = 1; paso <= k; paso++)
        {
            string estado = ubicacion == "A" ? estadoA : estadoB;
            string accion = Reflejo(ubicacion, estado);
            Console.WriteLine(paso + " " + ubicacion + " " + accion);

            if (accion == "ASPIRAR")
            {
                if (ubicacion == "A") estadoA = "LIMPIO";
                else estadoB = "LIMPIO";
            }
            else if (accion == "DERECHA") ubicacion = "B";
            else ubicacion = "A";
        }

        Console.WriteLine("Estado final: A=" + estadoA + " B=" + estadoB);
    }
}`,
        hints: [
          "¿De qué variable sale el estado que percibe el agente si está en A? ¿Y si está en B?",
          "Imprime la línea del paso ANTES de mover la aspiradora: la ubicación impresa es donde percibió.",
          "Después de imprimir, actualiza `estadoA`/`estadoB` o `ubicacion` según la acción.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: "SUCIO SUCIO\nA\n4\n",
            expectedStdout:
              "1 A ASPIRAR\n2 A DERECHA\n3 B ASPIRAR\n4 B IZQUIERDA\nEstado final: A=LIMPIO B=LIMPIO\n",
            visible: true,
            description: "Ambas celdas sucias",
          },
          {
            stdin: "LIMPIO SUCIO\nB\n3\n",
            expectedStdout: "1 B ASPIRAR\n2 B IZQUIERDA\n3 A DERECHA\nEstado final: A=LIMPIO B=LIMPIO\n",
            visible: false,
            description: "Empieza en B sucia",
          },
          {
            stdin: "SUCIO LIMPIO\nB\n1\n",
            expectedStdout: "1 B IZQUIERDA\nEstado final: A=SUCIO B=LIMPIO\n",
            visible: false,
            description: "Un solo paso: no alcanza a limpiar",
          },
          {
            stdin: "LIMPIO LIMPIO\nA\n2\n",
            expectedStdout: "1 A DERECHA\n2 B IZQUIERDA\nEstado final: A=LIMPIO B=LIMPIO\n",
            visible: false,
            description: "Todo limpio: sólo se mueve",
          },
        ],
      },
    },
  ],
});
