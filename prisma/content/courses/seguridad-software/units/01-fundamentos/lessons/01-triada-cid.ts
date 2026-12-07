import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "triada-cid",
  title: "Confidencialidad, integridad y disponibilidad",
  description:
    "Clasifica incidentes reales según el pilar de seguridad que rompen.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Los tres pilares: C, I, D

Toda decisión de seguridad protege al menos una de estas tres propiedades:

| Pilar | Pregunta | Ejemplo en control escolar |
| --- | --- | --- |
| **Confidencialidad** | ¿Sólo quien debe puede **leer** el dato? | Un alumno ve las calificaciones de todo su grupo. |
| **Integridad** | ¿El dato es **correcto** y nadie lo alteró sin permiso? | Alguien cambia un 6 por un 10 en el acta. |
| **Disponibilidad** | ¿El sistema **responde** cuando se necesita? | El portal se cae el día de inscripciones. |

En código cada pilar se vuelve un control concreto: permisos de lectura (C), validaciones y firmas (I), respaldos y límites de uso (D).`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static string Pilar(string incidente)
    {
        if (incidente == "FUGA") return "CONFIDENCIALIDAD";
        if (incidente == "ALTERACION") return "INTEGRIDAD";
        if (incidente == "CAIDA") return "DISPONIBILIDAD";
        return "DESCONOCIDO";
    }

    static void Main()
    {
        string[] incidentes = { "FUGA", "CAIDA", "ALTERACION", "SPAM" };
        foreach (string i in incidentes)
        {
            Console.WriteLine(i + " -> " + Pilar(i));
        }
    }
}`,
      explanation:
        "Cada tipo de incidente se asocia con el pilar que rompe. Lo que no reconocemos se marca como `DESCONOCIDO` en vez de adivinar: ante la duda, el sistema no inventa.",
      runnable: true,
      expectedOutput: `FUGA -> CONFIDENCIALIDAD
CAIDA -> DISPONIBILIDAD
ALTERACION -> INTEGRIDAD
SPAM -> DESCONOCIDO`,
    },
    {
      type: "matching",
      prompt: "Relaciona cada incidente con el pilar que rompe.",
      pairs: [
        {
          left: "Se publica en un grupo la lista de CURP de los alumnos",
          right: "Confidencialidad",
        },
        {
          left: "Un script cambia calificaciones directamente en la base",
          right: "Integridad",
        },
        {
          left: "El servidor de inscripciones se satura y no responde",
          right: "Disponibilidad",
        },
      ],
      explanation:
        "Leer lo que no debías es confidencialidad; cambiar lo que no debías es integridad; impedir el uso es disponibilidad.",
    },
    {
      type: "quiz",
      question:
        "Un alumno cambia el número en la URL y descarga la constancia de otro compañero, sin modificarla. ¿Qué pilar se rompió?",
      options: [
        "Confidencialidad",
        "Integridad",
        "Disponibilidad",
        "Ninguno, porque no cambió nada",
      ],
      correctIndex: 0,
      feedbackPerOption: [
        "",
        "La constancia no se alteró: el dato sigue siendo correcto.",
        "El sistema siguió respondiendo para todos.",
        "No hace falta cambiar nada: leer un dato ajeno ya es un incidente.",
      ],
      explanation:
        "Un tercero leyó información que no le correspondía: eso rompe la confidencialidad.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la función con el pilar que rompe cada incidente. Escríbelo en mayúsculas y sin acentos, como en el ejemplo.",
      template: `static string Pilar(string incidente)
{
    if (incidente == "FUGA") return "{{0}}";
    if (incidente == "ALTERACION") return "{{1}}";
    if (incidente == "CAIDA") return "{{2}}";
    return "DESCONOCIDO";
}`,
      blanks: [
        { answer: "CONFIDENCIALIDAD" },
        { answer: "INTEGRIDAD" },
        { answer: "DISPONIBILIDAD" },
      ],
      explanation: "Fuga → se lee de más; alteración → se cambia; caída → no se puede usar.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Clasificador de incidentes

Lee un entero \`n\` y después \`n\` líneas, cada una con un tipo de incidente. El tipo puede venir en minúsculas o con espacios alrededor: **normalízalo** con \`Trim()\` y \`ToUpperInvariant()\` antes de clasificarlo.

| Tipo | Pilar |
| --- | --- |
| \`FUGA\` | \`CONFIDENCIALIDAD\` |
| \`ALTERACION\` | \`INTEGRIDAD\` |
| \`CAIDA\` | \`DISPONIBILIDAD\` |
| cualquier otro | \`DESCONOCIDO\` |

**Salida:** por cada incidente imprime \`TIPO -> PILAR\` (con el tipo ya normalizado). Al final imprime el resumen exacto \`C=<c> I=<i> D=<d> X=<x>\`, donde \`X\` cuenta los desconocidos.`,
        starterCode: `using System;

class Program
{
    static string Pilar(string tipo)
    {
        // TODO: devuelve CONFIDENCIALIDAD, INTEGRIDAD, DISPONIBILIDAD o DESCONOCIDO
        return "DESCONOCIDO";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int c = 0, i = 0, d = 0, x = 0;
        for (int k = 0; k < n; k++)
        {
            string tipo = Console.ReadLine().Trim().ToUpperInvariant();
            // TODO: imprime "TIPO -> PILAR" y suma al contador que corresponda
        }
        Console.WriteLine("C=" + c + " I=" + i + " D=" + d + " X=" + x);
    }
}`,
        solutionCode: `using System;

class Program
{
    static string Pilar(string tipo)
    {
        if (tipo == "FUGA") return "CONFIDENCIALIDAD";
        if (tipo == "ALTERACION") return "INTEGRIDAD";
        if (tipo == "CAIDA") return "DISPONIBILIDAD";
        return "DESCONOCIDO";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int c = 0, i = 0, d = 0, x = 0;
        for (int k = 0; k < n; k++)
        {
            string tipo = Console.ReadLine().Trim().ToUpperInvariant();
            string pilar = Pilar(tipo);
            Console.WriteLine(tipo + " -> " + pilar);
            if (pilar == "CONFIDENCIALIDAD") c++;
            else if (pilar == "INTEGRIDAD") i++;
            else if (pilar == "DISPONIBILIDAD") d++;
            else x++;
        }
        Console.WriteLine("C=" + c + " I=" + i + " D=" + d + " X=" + x);
    }
}`,
        hints: [
          "¿Qué valor regresa `Pilar` para un tipo que no está en la tabla?",
          "Guarda el resultado de `Pilar(tipo)` en una variable: lo usas para imprimir y para contar.",
          "Con una cadena de `if / else if / else` sumas exactamente un contador por incidente.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "3\nFUGA\nCAIDA\nALTERACION\n",
            expectedStdout:
              "FUGA -> CONFIDENCIALIDAD\nCAIDA -> DISPONIBILIDAD\nALTERACION -> INTEGRIDAD\nC=1 I=1 D=1 X=0\n",
            visible: true,
            description: "Un incidente de cada pilar",
          },
          {
            stdin: "4\nalteracion\nALTERACION\nincendio\nfuga\n",
            expectedStdout:
              "ALTERACION -> INTEGRIDAD\nALTERACION -> INTEGRIDAD\nINCENDIO -> DESCONOCIDO\nFUGA -> CONFIDENCIALIDAD\nC=1 I=2 D=0 X=1\n",
            visible: false,
            description: "Minúsculas y un tipo desconocido",
          },
          {
            stdin: "0\n",
            expectedStdout: "C=0 I=0 D=0 X=0\n",
            visible: false,
            description: "Sin incidentes",
          },
        ],
      },
    },
  ],
});
