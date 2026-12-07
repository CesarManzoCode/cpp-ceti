import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "responsabilidades",
  title: "Product Owner, Scrum Master y Developers",
  description:
    "Asigna cada decisión de un proyecto a la responsabilidad de Scrum que la tiene.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `Un **Scrum Team** es pequeño (normalmente 10 personas o menos), sin jerarquías internas, y tiene tres responsabilidades:

- **Product Owner (PO):** maximiza el valor del producto. Ordena el Product Backlog y decide qué se construye primero. Es **una persona**, no un comité.
- **Scrum Master (SM):** hace que Scrum funcione. Facilita, enseña y ayuda a eliminar impedimentos. No es jefe del equipo.
- **Developers:** construyen el incremento. Deciden **cómo** hacerlo, crean el plan del sprint y cumplen la Definition of Done.

Ejemplo en la app de la cafetería: la encargada de la cafetería (PO) decide que primero va "pedir desde el celular"; el equipo decide cómo programarlo.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, string> responsable = new Dictionary<string, string>();
        responsable["Ordenar el Product Backlog"] = "Product Owner";
        responsable["Quitar impedimentos"] = "Scrum Master";
        responsable["Crear el plan del sprint"] = "Developers";

        string[] consultas = { "Ordenar el Product Backlog", "Quitar impedimentos", "Crear el plan del sprint" };
        foreach (string consulta in consultas)
        {
            Console.WriteLine(consulta + " -> " + responsable[consulta]);
        }
    }
}`,
      explanation:
        "Un diccionario modela la pregunta \"¿quién responde por esto?\": la actividad es la clave y la responsabilidad, el valor.",
      runnable: true,
      expectedOutput: `Ordenar el Product Backlog -> Product Owner
Quitar impedimentos -> Scrum Master
Crear el plan del sprint -> Developers`,
    },
    {
      type: "matching",
      prompt: "Empareja cada responsabilidad con una actividad que le corresponde.",
      pairs: [
        { left: "Product Owner", right: "Decidir el orden del Product Backlog" },
        { left: "Scrum Master", right: "Ayudar a eliminar un impedimento" },
        { left: "Developers", right: "Decidir cómo construir una historia" },
      ],
      explanation: "Qué y por qué: PO. Cómo: Developers. Que el marco funcione: SM.",
    },
    {
      type: "quiz",
      question: "¿Quién decide cuánto trabajo cabe en el sprint?",
      options: ["El Product Owner", "El Scrum Master", "Los Developers", "El director de la escuela"],
      correctIndex: 2,
      feedbackPerOption: [
        "El PO propone qué es más valioso, pero no impone cuánto cabe.",
        "El SM facilita la planeación; no decide la carga.",
        "",
        "Nadie fuera del equipo decide la capacidad del sprint.",
      ],
      explanation:
        "Los Developers conocen su capacidad y se comprometen con lo que creen poder terminar.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el diccionario con la responsabilidad correcta. Escribe exactamente `Product Owner`, `Scrum Master` o `Developers`.",
      template: `responsable["MAXIMIZAR_VALOR"] = "{{0}}";
responsable["FACILITAR_EVENTOS"] = "{{1}}";
responsable["CUMPLIR_DOD"] = "{{2}}";`,
      blanks: [
        { answer: "Product Owner" },
        { answer: "Scrum Master" },
        { answer: "Developers" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿Quién responde por esto?

Construye un directorio de responsabilidades de Scrum.

| Actividad | Responsabilidad |
| --- | --- |
| \`ORDENAR_BACKLOG\`, \`MAXIMIZAR_VALOR\`, \`CANCELAR_SPRINT\` | \`Product Owner\` |
| \`ELIMINAR_IMPEDIMENTOS\`, \`FACILITAR_EVENTOS\`, \`ENSENAR_SCRUM\` | \`Scrum Master\` |
| \`CREAR_PLAN_SPRINT\`, \`CUMPLIR_DOD\`, \`ESTIMAR\` | \`Developers\` |

**Entrada:** una línea con \`n\`; después \`n\` líneas, cada una con una actividad.

**Salida:** una línea por actividad: \`ACTIVIDAD: Responsabilidad\`. Si la actividad no está en la tabla: \`ACTIVIDAD: No es una responsabilidad de Scrum\`.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, string> responsable = new Dictionary<string, string>();
        // TODO: registra las nueve actividades

        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string actividad = Console.ReadLine();
            // TODO: imprime quién responde por la actividad
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, string> responsable = new Dictionary<string, string>();
        responsable["ORDENAR_BACKLOG"] = "Product Owner";
        responsable["MAXIMIZAR_VALOR"] = "Product Owner";
        responsable["CANCELAR_SPRINT"] = "Product Owner";
        responsable["ELIMINAR_IMPEDIMENTOS"] = "Scrum Master";
        responsable["FACILITAR_EVENTOS"] = "Scrum Master";
        responsable["ENSENAR_SCRUM"] = "Scrum Master";
        responsable["CREAR_PLAN_SPRINT"] = "Developers";
        responsable["CUMPLIR_DOD"] = "Developers";
        responsable["ESTIMAR"] = "Developers";

        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string actividad = Console.ReadLine();
            if (responsable.ContainsKey(actividad))
            {
                Console.WriteLine(actividad + ": " + responsable[actividad]);
            }
            else
            {
                Console.WriteLine(actividad + ": No es una responsabilidad de Scrum");
            }
        }
    }
}`,
        hints: [
          "¿Qué pasa si buscas en el diccionario una clave que no existe?",
          "Usa `ContainsKey` antes de leer `responsable[actividad]`.",
          "Asignar tareas a una persona no aparece en la tabla: Scrum no tiene un rol que reparta tareas.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "3\nORDENAR_BACKLOG\nESTIMAR\nELIMINAR_IMPEDIMENTOS\n",
            expectedStdout:
              "ORDENAR_BACKLOG: Product Owner\nESTIMAR: Developers\nELIMINAR_IMPEDIMENTOS: Scrum Master\n",
            visible: true,
            description: "Una actividad por responsabilidad",
          },
          {
            stdin: "2\nCANCELAR_SPRINT\nASIGNAR_TAREAS\n",
            expectedStdout:
              "CANCELAR_SPRINT: Product Owner\nASIGNAR_TAREAS: No es una responsabilidad de Scrum\n",
            visible: false,
            description: "Actividad que no existe en Scrum",
          },
          {
            stdin: "3\nENSENAR_SCRUM\nCUMPLIR_DOD\nFACILITAR_EVENTOS\n",
            expectedStdout:
              "ENSENAR_SCRUM: Scrum Master\nCUMPLIR_DOD: Developers\nFACILITAR_EVENTOS: Scrum Master\n",
            visible: false,
            description: "Otras actividades de la tabla",
          },
        ],
      },
    },
  ],
});
