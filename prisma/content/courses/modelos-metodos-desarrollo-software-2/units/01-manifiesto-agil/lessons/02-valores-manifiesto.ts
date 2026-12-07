import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "valores-manifiesto",
  title: "Los cuatro valores del Manifiesto Ágil",
  description:
    "Reconoce qué valora más el Manifiesto Ágil y por qué lo de la derecha no desaparece.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `En 2001, diecisiete desarrolladores firmaron el **Manifiesto Ágil**. Su núcleo son cuatro comparaciones:

| Valoramos más… | …que |
| --- | --- |
| Individuos e interacciones | procesos y herramientas |
| Software funcionando | documentación extensiva |
| Colaboración con el cliente | negociación contractual |
| Respuesta ante el cambio | seguir un plan |

La palabra clave es **sobre**: lo de la derecha **sí tiene valor** (en MM I hiciste planes y documentos útiles), pero cuando chocan, gana lo de la izquierda.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string[] izquierda = {
            "Individuos e interacciones",
            "Software funcionando",
            "Colaboración con el cliente",
            "Respuesta ante el cambio"
        };
        string[] derecha = {
            "procesos y herramientas",
            "documentación extensiva",
            "negociación contractual",
            "seguir un plan"
        };

        for (int i = 0; i < izquierda.Length; i++)
        {
            Console.WriteLine((i + 1) + ". " + izquierda[i] + " sobre " + derecha[i]);
        }
    }
}`,
      explanation:
        "Dos arreglos paralelos guardan cada lado de la comparación; el índice los mantiene emparejados.",
      runnable: true,
      expectedOutput: `1. Individuos e interacciones sobre procesos y herramientas
2. Software funcionando sobre documentación extensiva
3. Colaboración con el cliente sobre negociación contractual
4. Respuesta ante el cambio sobre seguir un plan`,
    },
    {
      type: "matching",
      prompt: "Empareja cada valor con lo que el manifiesto pone en segundo lugar.",
      pairs: [
        { left: "Individuos e interacciones", right: "Procesos y herramientas" },
        { left: "Software funcionando", right: "Documentación extensiva" },
        { left: "Colaboración con el cliente", right: "Negociación contractual" },
        { left: "Respuesta ante el cambio", right: "Seguir un plan" },
      ],
      explanation: "Cada par compara dos cosas valiosas; el manifiesto dice cuál pesa más.",
    },
    {
      type: "quiz",
      question: "Según el manifiesto, ¿qué pasa con la documentación en un equipo ágil?",
      options: [
        "Se elimina por completo",
        "Se conserva la que sirve, pero el software funcionando pesa más",
        "Es más importante que el código",
        "Sólo la escribe el Scrum Master",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "El manifiesto dice \"sobre\", no \"en lugar de\": la documentación útil se queda.",
        "",
        "Es al revés: el software funcionando es la medida principal.",
        "El manifiesto no asigna documentos a un rol.",
      ],
      explanation:
        "Lo de la derecha tiene valor; sólo pierde cuando compite con lo de la izquierda.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el diccionario: la clave es lo que se valora menos y el valor es lo que el manifiesto prefiere. Usa los tokens `SOFTWARE`, `COLABORACION` y `CAMBIO`.",
      template: `Dictionary<string, string> preferido = new Dictionary<string, string>();
preferido["PROCESOS"] = "INTERACCIONES";
preferido["DOCUMENTACION"] = "{{0}}";
preferido["CONTRATO"] = "{{1}}";
preferido["PLAN"] = "{{2}}";`,
      blanks: [
        { answer: "SOFTWARE" },
        { answer: "COLABORACION" },
        { answer: "CAMBIO" },
      ],
      explanation: "Cada clave apunta al valor que el manifiesto pone primero.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿Qué se valora más?

Recibes pares de conceptos y debes decir cuál prefiere el manifiesto. Los tokens válidos son:

| Se valora más | Se valora menos |
| --- | --- |
| \`INTERACCIONES\` | \`PROCESOS\` |
| \`SOFTWARE\` | \`DOCUMENTACION\` |
| \`COLABORACION\` | \`CONTRATO\` |
| \`CAMBIO\` | \`PLAN\` |

**Entrada:** una línea con \`n\`; después \`n\` líneas con dos tokens separados por espacio, en cualquier orden.

**Salida:** una línea por par:
- \`Se valora más: X\` si los dos tokens forman uno de los cuatro pares (X es el que se valora más);
- \`No es un par del manifiesto\` en cualquier otro caso.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, string> menosValorado = new Dictionary<string, string>();
        menosValorado["INTERACCIONES"] = "PROCESOS";
        // TODO: agrega los otros tres pares

        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] par = Console.ReadLine().Split(' ');
            string a = par[0];
            string b = par[1];
            // TODO: revisa el par en ambos órdenes
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, string> menosValorado = new Dictionary<string, string>();
        menosValorado["INTERACCIONES"] = "PROCESOS";
        menosValorado["SOFTWARE"] = "DOCUMENTACION";
        menosValorado["COLABORACION"] = "CONTRATO";
        menosValorado["CAMBIO"] = "PLAN";

        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] par = Console.ReadLine().Split(' ');
            string a = par[0];
            string b = par[1];

            if (menosValorado.ContainsKey(a) && menosValorado[a] == b)
            {
                Console.WriteLine("Se valora más: " + a);
            }
            else if (menosValorado.ContainsKey(b) && menosValorado[b] == a)
            {
                Console.WriteLine("Se valora más: " + b);
            }
            else
            {
                Console.WriteLine("No es un par del manifiesto");
            }
        }
    }
}`,
        hints: [
          "¿Qué estructura te deja preguntar rápido \"¿contra qué compite este token?\"?",
          "Un `Dictionary<string, string>` de preferido → menos valorado resuelve la búsqueda.",
          "Revisa primero si `a` es la clave y `b` su valor; luego al revés.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "2\nPLAN CAMBIO\nSOFTWARE DOCUMENTACION\n",
            expectedStdout: "Se valora más: CAMBIO\nSe valora más: SOFTWARE\n",
            visible: true,
            description: "Pares en ambos órdenes",
          },
          {
            stdin: "3\nPROCESOS INTERACCIONES\nCONTRATO COLABORACION\nSOFTWARE PLAN\n",
            expectedStdout:
              "Se valora más: INTERACCIONES\nSe valora más: COLABORACION\nNo es un par del manifiesto\n",
            visible: false,
            description: "Incluye una mezcla inválida",
          },
          {
            stdin: "1\nDOCUMENTACION PROCESOS\n",
            expectedStdout: "No es un par del manifiesto\n",
            visible: false,
            description: "Dos conceptos de la derecha",
          },
          {
            stdin: "1\nCAMBIO PLAN\n",
            expectedStdout: "Se valora más: CAMBIO\n",
            visible: false,
            description: "Par en orden directo",
          },
        ],
      },
    },
  ],
});
