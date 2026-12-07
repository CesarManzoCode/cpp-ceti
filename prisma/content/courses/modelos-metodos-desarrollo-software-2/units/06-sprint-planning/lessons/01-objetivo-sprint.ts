import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "objetivo-sprint",
  title: "El objetivo del sprint",
  description:
    "Escribe un objetivo de sprint que explique el porqué y filtra las historias que lo apoyan.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `La **Sprint Planning** responde tres preguntas:

1. **¿Por qué** es valioso este sprint? → el **objetivo del sprint**.
2. **¿Qué** se puede terminar? → las historias seleccionadas.
3. **¿Cómo** se hará? → el plan de trabajo (tareas).

El PO propone cómo aumentar el valor del producto y el equipo colabora para definir el objetivo. Un buen objetivo es **una frase de valor**, no una lista:

- **Débil:** "Terminar H1, H2 y H3".
- **Bueno:** "Que los alumnos puedan pagar su pedido desde el celular".

Si en medio del sprint algo cambia, el objetivo ayuda a decidir qué sí y qué no.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string objetivo = "PAGOS";
        string[] ids = { "H1", "H2", "H3" };
        string[] etiquetas = { "PAGOS", "PERFIL", "PAGOS" };

        Console.Write("Apoyan el objetivo:");
        for (int i = 0; i < ids.Length; i++)
        {
            if (etiquetas[i] == objetivo)
            {
                Console.Write(" " + ids[i]);
            }
        }
        Console.WriteLine();
    }
}`,
      explanation: "Cada historia lleva una etiqueta del objetivo al que contribuye; el filtro deja ver cuáles empujan en la misma dirección.",
      runnable: true,
      expectedOutput: "Apoyan el objetivo: H1 H3",
    },
    {
      type: "matching",
      prompt: "Empareja cada propuesta de objetivo con su diagnóstico.",
      pairs: [
        { left: "Que los alumnos paguen su pedido desde el celular", right: "Objetivo claro: dice qué valor se logra" },
        { left: "Terminar H1, H2 y H3", right: "Lista de trabajo, no un objetivo" },
        { left: "Avanzar en el proyecto", right: "Demasiado vago para guiar decisiones" },
        { left: "Validar si los alumnos usan el pedido anticipado", right: "Objetivo de aprendizaje válido" },
      ],
      explanation: "El objetivo explica por qué importa el sprint y sirve para decidir cuando surge algo inesperado.",
    },
    {
      type: "quiz",
      question:
        "A mitad del sprint aparece una historia urgente que no tiene relación con el objetivo. ¿Qué ayuda a decidir?",
      options: [
        "Lo que diga el Developer con más experiencia",
        "El objetivo del sprint: si no lo apoya, se conversa con el PO para el siguiente sprint",
        "Meterla siempre: lo urgente gana",
        "Cancelar el sprint de inmediato",
      ],
      correctIndex: 1,
      explanation: "El objetivo da foco. El PO puede reordenar el backlog para el próximo sprint sin romper el actual.",
    },
    {
      type: "fill_blank",
      prompt: "Completa el filtro: compara la etiqueta con el objetivo y suma los puntos de la historia.",
      template: `if (etiqueta == {{0}})
{
    alineadas.Add(id);
    puntos += {{1}};
}`,
      blanks: [{ answer: "objetivo" }, { answer: "puntosHistoria" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿Qué historias apoyan el objetivo?

**Entrada:**
1. Una línea con la etiqueta del objetivo del sprint.
2. Una línea con \`n\`.
3. \`n\` líneas \`id|etiqueta|puntos\`.

**Salida:**
- Si al menos una historia tiene la etiqueta del objetivo:
\`\`\`
Alineadas: ids
Puntos: suma de sus puntos
\`\`\`
- Si ninguna: \`Ninguna historia apoya el objetivo\`.
- Después, si hay historias con otra etiqueta: \`Fuera del objetivo: ids\`.

Los ids van en orden de entrada, separados por espacio.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string objetivo = Console.ReadLine();
        int n = int.Parse(Console.ReadLine());
        List<string> alineadas = new List<string>();
        List<string> fuera = new List<string>();
        int puntos = 0;

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            // TODO: clasifica la historia
        }

        // TODO: imprime el resultado
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string objetivo = Console.ReadLine();
        int n = int.Parse(Console.ReadLine());
        List<string> alineadas = new List<string>();
        List<string> fuera = new List<string>();
        int puntos = 0;

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            string id = p[0];
            string etiqueta = p[1];
            int puntosHistoria = int.Parse(p[2]);

            if (etiqueta == objetivo)
            {
                alineadas.Add(id);
                puntos += puntosHistoria;
            }
            else
            {
                fuera.Add(id);
            }
        }

        if (alineadas.Count > 0)
        {
            Console.WriteLine("Alineadas: " + string.Join(" ", alineadas));
            Console.WriteLine("Puntos: " + puntos);
        }
        else
        {
            Console.WriteLine("Ninguna historia apoya el objetivo");
        }

        if (fuera.Count > 0)
        {
            Console.WriteLine("Fuera del objetivo: " + string.Join(" ", fuera));
        }
    }
}`,
        hints: [
          "¿Cuántas listas necesitas para separar las historias?",
          "Acumula puntos sólo de las alineadas.",
          "La línea \"Fuera del objetivo\" se imprime en ambos casos si esa lista no está vacía.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "PAGOS\n3\nH1|PAGOS|5\nH2|PERFIL|3\nH3|PAGOS|3\n",
            expectedStdout: "Alineadas: H1 H3\nPuntos: 8\nFuera del objetivo: H2\n",
            visible: true,
            description: "Dos alineadas y una fuera",
          },
          {
            stdin: "REPORTES\n2\nA|PAGOS|2\nB|LOGIN|1\n",
            expectedStdout: "Ninguna historia apoya el objetivo\nFuera del objetivo: A B\n",
            visible: false,
            description: "Nada apoya el objetivo",
          },
          {
            stdin: "LOGIN\n2\nX|LOGIN|1\nY|LOGIN|2\n",
            expectedStdout: "Alineadas: X Y\nPuntos: 3\n",
            visible: false,
            description: "Todas alineadas",
          },
        ],
      },
    },
  ],
});
