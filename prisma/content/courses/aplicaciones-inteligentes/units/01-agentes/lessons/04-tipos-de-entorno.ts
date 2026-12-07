import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "tipos-de-entorno",
  title: "Tipos de entorno",
  description:
    "Clasifica entornos en seis dimensiones y programa un medidor de complejidad que decide qué tan difícil es el problema para un agente.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Seis preguntas sobre el entorno

Antes de diseñar un agente, clasifica su entorno. En cada dimensión, el lado derecho es el **difícil**:

| Dimensión | Fácil | Difícil |
| --- | --- | --- |
| Observabilidad | \`TOTAL\` (ve todo) | \`PARCIAL\` |
| Resultado de acciones | \`DETERMINISTA\` | \`ESTOCASTICO\` (azar) |
| Decisiones | \`EPISODICO\` (independientes) | \`SECUENCIAL\` |
| Cambio | \`ESTATICO\` | \`DINAMICO\` (cambia mientras piensas) |
| Valores | \`DISCRETO\` | \`CONTINUO\` |
| Agentes | \`UNO\` | \`MULTIAGENTE\` |

Un sudoku es casi todo "fácil"; un taxi autónomo es "difícil" en las seis.`,
    },
    {
      type: "matching",
      prompt: "Relaciona cada entorno con la característica que mejor lo describe.",
      pairs: [
        { left: "Póker (no ves las cartas rivales)", right: "Parcialmente observable" },
        { left: "Revisar cada pieza de una banda: buena o defectuosa", right: "Episódico" },
        { left: "Conducir en Periférico a hora pico", right: "Dinámico y continuo" },
        { left: "Resolver un sudoku", right: "Determinista y estático" },
      ],
      explanation: "En la inspección de piezas, cada decisión no afecta a la siguiente: eso es episódico.",
    },
    {
      type: "quiz",
      question: "Un filtro de spam decide cada correo de manera independiente de los anteriores. ¿Cómo es su entorno en esa dimensión?",
      options: ["Episódico", "Secuencial", "Continuo", "Multiagente cooperativo"],
      correctIndex: 0,
      feedbackPerOption: [
        "",
        "Sería secuencial si la decisión de hoy cambiara las opciones de mañana.",
        "Continuo/discreto se refiere a los valores, no a la independencia de decisiones.",
        "No hay otros agentes cooperando en la decisión.",
      ],
      explanation: "Cada correo es un episodio: clasificar uno no cambia cómo llega el siguiente.",
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static string[] dificiles = { "PARCIAL", "ESTOCASTICO", "SECUENCIAL", "DINAMICO", "CONTINUO", "MULTIAGENTE" };

    static int ContarDificiles(string[] rasgos)
    {
        int cuenta = 0;
        foreach (string r in rasgos)
        {
            if (Array.IndexOf(dificiles, r) >= 0) cuenta++;
        }
        return cuenta;
    }

    static void Main()
    {
        string[] crucigrama = { "TOTAL", "DETERMINISTA", "SECUENCIAL", "ESTATICO", "DISCRETO", "UNO" };
        string[] taxi = { "PARCIAL", "ESTOCASTICO", "SECUENCIAL", "DINAMICO", "CONTINUO", "MULTIAGENTE" };

        Console.WriteLine("Crucigrama: " + ContarDificiles(crucigrama) + "/6");
        Console.WriteLine("Taxi autónomo: " + ContarDificiles(taxi) + "/6");
    }
}`,
      explanation:
        "`Array.IndexOf` devuelve -1 si el elemento no está en el arreglo. Contar los rasgos difíciles da una medida rápida de qué tan complicado será diseñar el agente.",
      runnable: true,
      expectedOutput: `Crucigrama: 1/6
Taxi autónomo: 6/6`,
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: busca el rasgo en el arreglo `dificiles` con el método estático de `Array` que devuelve su posición, e incrementa el contador en 1.",
      template: `foreach (string r in rasgos)
{
    if (Array.{{0}}(dificiles, r) >= 0) cuenta{{1}};
}`,
      blanks: [
        { answer: "IndexOf", hint: "Índice de un elemento." },
        { answer: "++", pattern: "\\+\\+|\\s*\\+=\\s*1", hint: "Operador de incremento." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Medidor de complejidad de entornos

Lee la descripción de un entorno y reporta cuántas dimensiones tiene del lado difícil.

**Entrada**
- Línea 1: el nombre del entorno (puede tener espacios).
- Líneas 2 a 7: un valor por dimensión, en este orden: observabilidad (\`TOTAL\`/\`PARCIAL\`), resultado (\`DETERMINISTA\`/\`ESTOCASTICO\`), decisiones (\`EPISODICO\`/\`SECUENCIAL\`), cambio (\`ESTATICO\`/\`DINAMICO\`), valores (\`DISCRETO\`/\`CONTINUO\`), agentes (\`UNO\`/\`MULTIAGENTE\`).

**Salida** (dos líneas)
\`\`\`
<nombre>: k/6
Complejidad: <categoria>
\`\`\`
donde \`k\` es el número de valores difíciles (\`PARCIAL\`, \`ESTOCASTICO\`, \`SECUENCIAL\`, \`DINAMICO\`, \`CONTINUO\`, \`MULTIAGENTE\`) y la categoría es \`SENCILLO\` si k ≤ 2, \`MODERADO\` si k es 3 o 4, y \`COMPLEJO\` si k ≥ 5.`,
        starterCode: `using System;

class Program
{
    static string[] dificiles = { "PARCIAL", "ESTOCASTICO", "SECUENCIAL", "DINAMICO", "CONTINUO", "MULTIAGENTE" };

    static void Main()
    {
        string nombre = Console.ReadLine();
        int k = 0;
        for (int i = 0; i < 6; i++)
        {
            string valor = Console.ReadLine().Trim();
            // TODO: cuenta si es un valor difícil
        }
        // TODO: imprime las dos líneas
    }
}`,
        solutionCode: `using System;

class Program
{
    static string[] dificiles = { "PARCIAL", "ESTOCASTICO", "SECUENCIAL", "DINAMICO", "CONTINUO", "MULTIAGENTE" };

    static void Main()
    {
        string nombre = Console.ReadLine();
        int k = 0;
        for (int i = 0; i < 6; i++)
        {
            string valor = Console.ReadLine().Trim();
            if (Array.IndexOf(dificiles, valor) >= 0) k++;
        }

        string categoria;
        if (k <= 2) categoria = "SENCILLO";
        else if (k <= 4) categoria = "MODERADO";
        else categoria = "COMPLEJO";

        Console.WriteLine(nombre + ": " + k + "/6");
        Console.WriteLine("Complejidad: " + categoria);
    }
}`,
        hints: [
          "¿Cómo sabes si un valor pertenece a la lista de difíciles?",
          "Usa `Array.IndexOf(dificiles, valor) >= 0` y un contador.",
          "Las fronteras son 2 y 4: `if (k <= 2) ... else if (k <= 4) ... else ...`.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: "Sudoku\nTOTAL\nDETERMINISTA\nSECUENCIAL\nESTATICO\nDISCRETO\nUNO\n",
            expectedStdout: "Sudoku: 1/6\nComplejidad: SENCILLO\n",
            visible: true,
            description: "Entorno casi trivial",
          },
          {
            stdin: "Taxi autonomo\nPARCIAL\nESTOCASTICO\nSECUENCIAL\nDINAMICO\nCONTINUO\nMULTIAGENTE\n",
            expectedStdout: "Taxi autonomo: 6/6\nComplejidad: COMPLEJO\n",
            visible: false,
            description: "Todo difícil",
          },
          {
            stdin: "Poker en linea\nPARCIAL\nESTOCASTICO\nSECUENCIAL\nESTATICO\nDISCRETO\nMULTIAGENTE\n",
            expectedStdout: "Poker en linea: 4/6\nComplejidad: MODERADO\n",
            visible: false,
            description: "Frontera superior de MODERADO",
          },
          {
            stdin: "Inspeccion de piezas\nTOTAL\nDETERMINISTA\nEPISODICO\nESTATICO\nDISCRETO\nUNO\n",
            expectedStdout: "Inspeccion de piezas: 0/6\nComplejidad: SENCILLO\n",
            visible: false,
            description: "Nada difícil",
          },
          {
            stdin: "Robot de almacen\nTOTAL\nDETERMINISTA\nSECUENCIAL\nDINAMICO\nCONTINUO\nUNO\n",
            expectedStdout: "Robot de almacen: 3/6\nComplejidad: MODERADO\n",
            visible: false,
            description: "Frontera inferior de MODERADO",
          },
          {
            stdin: "Dron de entrega\nPARCIAL\nESTOCASTICO\nSECUENCIAL\nDINAMICO\nCONTINUO\nUNO\n",
            expectedStdout: "Dron de entrega: 5/6\nComplejidad: COMPLEJO\n",
            visible: false,
            description: "Frontera de COMPLEJO",
          },
        ],
      },
    },
  ],
});
