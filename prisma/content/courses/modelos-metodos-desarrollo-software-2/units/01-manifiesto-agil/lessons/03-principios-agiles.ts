import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "principios-agiles",
  title: "Principios ágiles que se pueden medir",
  description:
    "Convierte tres de los doce principios en reglas verificables: entregas frecuentes, software funcionando y ritmo sostenible.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `Detrás de los cuatro valores hay **doce principios**. Tres de ellos se pueden revisar con datos:

- **Entregas frecuentes:** software funcionando cada pocas semanas, no cada semestre.
- **El software funcionando es la medida principal de progreso:** "80 % del código escrito" no cuenta; cuenta lo que ya funciona e integrado.
- **Ritmo sostenible:** el equipo debe poder mantener su paso indefinidamente. Semanas de 60 horas producen errores y cansancio.

Si un equipo dice ser ágil pero no puede mostrar estos datos, sólo usa la palabra.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string[] funciones = { "Inscribir alumno", "Consultar horario", "Imprimir boleta" };
        bool[] funcionando = { true, true, false };

        int listas = 0;
        for (int i = 0; i < funciones.Length; i++)
        {
            if (funcionando[i])
            {
                listas++;
            }
        }

        Console.WriteLine("Funciones terminadas: " + listas + " de " + funciones.Length);
        Console.WriteLine("Avance real: " + (listas * 100 / funciones.Length) + "%");
    }
}`,
      explanation:
        "El avance se mide por funciones que ya sirven, no por horas invertidas. `200 / 3` en enteros da 66.",
      runnable: true,
      expectedOutput: `Funciones terminadas: 2 de 3
Avance real: 66%`,
    },
    {
      type: "matching",
      prompt: "Empareja cada principio con una evidencia concreta.",
      pairs: [
        { left: "Entregas frecuentes", right: "Una versión usable cada 2 semanas" },
        { left: "Software funcionando como medida", right: "Contar sólo funciones probadas e integradas" },
        { left: "Ritmo sostenible", right: "Semanas de trabajo dentro de un límite acordado" },
        { left: "Colaboración diaria con negocio", right: "El cliente resuelve dudas durante el ciclo" },
      ],
      explanation: "Un principio útil se puede observar en el trabajo diario.",
    },
    {
      type: "quiz",
      question:
        "El equipo de la app de la cafetería trabajó 55 horas cada semana del último mes para llegar a la fecha. ¿Qué principio se rompe?",
      options: [
        "Entregas frecuentes",
        "Ritmo sostenible",
        "Simplicidad",
        "Ninguno: trabajar más siempre es ágil",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Las horas extra no dicen nada sobre la frecuencia de entrega.",
        "",
        "La simplicidad habla de maximizar el trabajo no hecho, no de las horas.",
        "El manifiesto pide un paso que se pueda mantener indefinidamente.",
      ],
      explanation:
        "Un ritmo que no se puede sostener termina en errores, rotación y deuda técnica.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el conteo de semanas que superan el límite: usa el operador de comparación correcto y la variable que acumula.",
      template: `int limite = 40;
int excedidas = 0;
for (int i = 0; i < horas.Length; i++)
{
    if (horas[i] {{0}} limite)
    {
        {{1}}++;
    }
}`,
      blanks: [{ answer: ">" }, { answer: "excedidas" }],
      explanation: "Trabajar exactamente el límite no lo excede: por eso es `>` y no `>=`.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Ritmo sostenible

Revisa las horas trabajadas por el equipo cada semana contra un límite acordado.

**Entrada:**
1. Una línea con el límite \`L\` de horas por semana.
2. Una línea con \`n\`, el número de semanas.
3. Una línea con \`n\` enteros separados por espacio: las horas de cada semana.

**Salida:**
- Por cada semana con horas **mayores** que \`L\`, en orden: \`Semana k: H h (sobre el límite)\` (k empieza en 1).
- Al final, si hubo al menos una: \`Semanas sobre el límite: c\`.
- Si no hubo ninguna, sólo la línea \`Ritmo sostenible\`.`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        int limite = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        string[] horas = Console.ReadLine().Split(' ');

        int excedidas = 0;
        for (int i = 0; i < n; i++)
        {
            int h = int.Parse(horas[i]);
            // TODO: reporta la semana si supera el límite
        }

        // TODO: imprime el resumen
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        int limite = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        string[] horas = Console.ReadLine().Split(' ');

        int excedidas = 0;
        for (int i = 0; i < n; i++)
        {
            int h = int.Parse(horas[i]);
            if (h > limite)
            {
                Console.WriteLine("Semana " + (i + 1) + ": " + h + " h (sobre el límite)");
                excedidas++;
            }
        }

        if (excedidas == 0)
        {
            Console.WriteLine("Ritmo sostenible");
        }
        else
        {
            Console.WriteLine("Semanas sobre el límite: " + excedidas);
        }
    }
}`,
        hints: [
          "¿Qué comparación decide si una semana se reporta?",
          "El número de semana es `i + 1` porque el arreglo empieza en 0.",
          "El resumen depende de si el contador quedó en 0.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "40\n4\n38 45 40 52\n",
            expectedStdout:
              "Semana 2: 45 h (sobre el límite)\nSemana 4: 52 h (sobre el límite)\nSemanas sobre el límite: 2\n",
            visible: true,
            description: "Dos semanas excedidas",
          },
          {
            stdin: "40\n3\n40 39 20\n",
            expectedStdout: "Ritmo sostenible\n",
            visible: false,
            description: "Igual al límite no excede",
          },
          {
            stdin: "35\n1\n36\n",
            expectedStdout: "Semana 1: 36 h (sobre el límite)\nSemanas sobre el límite: 1\n",
            visible: false,
            description: "Una sola semana",
          },
        ],
      },
    },
  ],
});
