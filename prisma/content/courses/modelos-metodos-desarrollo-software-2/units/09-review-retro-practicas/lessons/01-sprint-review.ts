import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "sprint-review",
  title: "Sprint Review: del feedback al backlog",
  description:
    "Convierte la retroalimentación de la Sprint Review en cambios concretos al Product Backlog.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `La **Sprint Review** es una sesión de trabajo con los **stakeholders** (cliente, usuarios, la encargada de la cafetería…) para inspeccionar el **incremento** y adaptar el Product Backlog.

- Se muestra software **funcionando**, no diapositivas.
- Sólo se presenta lo que cumple la DoD.
- El resultado no es una "aprobación": es un **backlog actualizado**. Lo que se aprende se convierte en historias nuevas, cambios de orden o historias que se descartan.

Ejemplo: al ver la lista de asistencia, el prefecto dice "me serviría exportarla a PDF" → nueva historia en el backlog, que el PO ordenará.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string[] tipos = { "ACEPTADA", "CAMBIO", "ACEPTADA" };
        int aceptadas = 0;
        int cambios = 0;

        foreach (string tipo in tipos)
        {
            if (tipo == "ACEPTADA")
            {
                aceptadas++;
            }
            else if (tipo == "CAMBIO")
            {
                cambios++;
            }
        }

        Console.WriteLine("Aceptadas: " + aceptadas);
        Console.WriteLine("Cambios propuestos: " + cambios);
    }
}`,
      explanation: "Cada comentario de la review se clasifica: lo que se acepta y lo que alimenta al backlog.",
      runnable: true,
      expectedOutput: `Aceptadas: 2
Cambios propuestos: 1`,
    },
    {
      type: "matching",
      prompt: "Empareja cada situación de la review con lo que pasa en el Product Backlog.",
      pairs: [
        { left: "El prefecto pide exportar la lista a PDF", right: "Se agrega una historia nueva" },
        { left: "Una historia no cumplió la DoD", right: "No se presenta y regresa al backlog" },
        { left: "Una función dejó de tener sentido para el negocio", right: "El PO la baja o la elimina" },
        { left: "A los usuarios les encantó el pedido anticipado", right: "El PO puede subir historias relacionadas" },
      ],
      explanation: "La review existe para adaptar el backlog con información real.",
    },
    {
      type: "quiz",
      question: "¿Cuál es el resultado principal de una Sprint Review?",
      options: [
        "Una calificación para el equipo",
        "Un Product Backlog revisado a partir de lo que se aprendió",
        "La lista de culpables de los errores",
        "La estimación de todas las historias del siguiente semestre",
      ],
      correctIndex: 1,
      explanation: "Inspeccionar el incremento sirve para decidir qué hacer después; eso queda en el backlog.",
    },
    {
      type: "fill_blank",
      prompt: "Completa: cada CAMBIO incrementa el contador de nuevas y se imprime con ese número.",
      template: `if (tipo == "CAMBIO")
{
    nuevas++;
    Console.WriteLine("NUEVA-" + {{0}} + ": " + {{1}});
}`,
      blanks: [{ answer: "nuevas" }, { answer: "texto" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Minuta de la Sprint Review

**Entrada:** una línea con \`n\`; después \`n\` líneas \`TIPO|texto\`, con TIPO \`ACEPTADA\`, \`RECHAZADA\` o \`CAMBIO\`.

**Salida, en orden de entrada:**
- Por cada \`CAMBIO\`: \`NUEVA-k: texto\` (k cuenta los cambios desde 1).
- Por cada \`RECHAZADA\`: \`REGRESA: texto\`.
- Las \`ACEPTADA\` no imprimen nada en este punto.

**Al final:**
\`\`\`
Aceptadas: a
Regresan al backlog: r
Historias nuevas: c
\`\`\``,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int aceptadas = 0;
        int regresan = 0;
        int nuevas = 0;

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            string tipo = p[0];
            string texto = p[1];
            // TODO: clasifica e imprime
        }

        // TODO: imprime el resumen
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int aceptadas = 0;
        int regresan = 0;
        int nuevas = 0;

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            string tipo = p[0];
            string texto = p[1];

            if (tipo == "ACEPTADA")
            {
                aceptadas++;
            }
            else if (tipo == "RECHAZADA")
            {
                regresan++;
                Console.WriteLine("REGRESA: " + texto);
            }
            else if (tipo == "CAMBIO")
            {
                nuevas++;
                Console.WriteLine("NUEVA-" + nuevas + ": " + texto);
            }
        }

        Console.WriteLine("Aceptadas: " + aceptadas);
        Console.WriteLine("Regresan al backlog: " + regresan);
        Console.WriteLine("Historias nuevas: " + nuevas);
    }
}`,
        hints: [
          "¿Cuándo incrementas el contador de nuevas: antes o después de imprimir?",
          "Incrementa primero para que la primera sea NUEVA-1.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "4\nACEPTADA|Registro de alumnos\nCAMBIO|Exportar la lista a PDF\nRECHAZADA|Reporte de asistencia\nCAMBIO|Filtrar por grupo\n",
            expectedStdout:
              "NUEVA-1: Exportar la lista a PDF\nREGRESA: Reporte de asistencia\nNUEVA-2: Filtrar por grupo\nAceptadas: 1\nRegresan al backlog: 1\nHistorias nuevas: 2\n",
            visible: true,
            description: "Review con los tres tipos",
          },
          {
            stdin: "2\nACEPTADA|Login\nACEPTADA|Perfil\n",
            expectedStdout: "Aceptadas: 2\nRegresan al backlog: 0\nHistorias nuevas: 0\n",
            visible: false,
            description: "Todo aceptado",
          },
          {
            stdin: "1\nRECHAZADA|Pago con tarjeta\n",
            expectedStdout: "REGRESA: Pago con tarjeta\nAceptadas: 0\nRegresan al backlog: 1\nHistorias nuevas: 0\n",
            visible: false,
            description: "Sólo un rechazo",
          },
        ],
      },
    },
  ],
});
