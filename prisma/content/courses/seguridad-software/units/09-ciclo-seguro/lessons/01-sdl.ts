import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "sdl",
  title: "Seguridad en cada fase (SDL)",
  description:
    "Ubica las actividades de seguridad en cada fase del ciclo de desarrollo y detecta fases descuidadas.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# La seguridad no es la última fase

Un **ciclo de desarrollo seguro** (SDL, *Security Development Lifecycle*) agrega actividades de seguridad a **cada** fase, en vez de "auditar al final":

| Fase | Actividad típica |
| --- | --- |
| Capacitación | El equipo conoce los riesgos comunes |
| Requisitos | Requisitos de seguridad y casos de abuso |
| Diseño | Modelado de amenazas (STRIDE) |
| Implementación | Revisión de código, análisis estático |
| Verificación | Pruebas de seguridad, fuzzing |
| Liberación | Configuración segura, plan de respuesta |
| Respuesta | Atender incidentes y corregir |

Corregir una falla de diseño cuando el sistema ya está en producción cuesta muchísimo más que detectarla en el diagrama.`,
    },
    {
      type: "code_completion",
      prompt: "Ordena las fases del SDL.",
      lines: [
        "Capacitación",
        "Requisitos",
        "Diseño",
        "Implementación",
        "Verificación",
        "Liberación",
        "Respuesta",
      ],
      explanation: "Cada fase alimenta a la siguiente; la respuesta a incidentes regresa aprendizajes al inicio.",
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string[] fases = { "requisitos", "diseno", "implementacion", "verificacion" };
        int[] actividades = { 2, 1, 3, 0 };

        for (int i = 0; i < fases.Length; i++)
        {
            string estado = actividades[i] == 0 ? "DESCUIDADA" : "OK";
            Console.WriteLine(fases[i] + ": " + actividades[i] + " " + estado);
        }
    }
}`,
      explanation:
        "Contar actividades por fase revela dónde no se está haciendo nada de seguridad. Aquí, la verificación quedó vacía.",
      runnable: true,
      expectedOutput: `requisitos: 2 OK
diseno: 1 OK
implementacion: 3 OK
verificacion: 0 DESCUIDADA`,
    },
    {
      type: "quiz",
      question: "¿En qué fase del SDL se hace el modelado de amenazas con STRIDE?",
      options: ["Requisitos", "Diseño", "Liberación", "Respuesta"],
      correctIndex: 1,
      feedbackPerOption: [
        "En requisitos se definen casos de abuso; el modelado necesita ya una arquitectura.",
        "",
        "Para entonces cambiar el diseño es carísimo.",
        "En respuesta se atienden incidentes ya ocurridos.",
      ],
      explanation: "STRIDE se aplica sobre el diagrama de flujo de datos del diseño.",
    },
    {
      type: "fill_blank",
      prompt: "Completa: busca la posición de la fase en el arreglo y, si existe, suma una actividad.",
      template: `int pos = Array.{{0}}(fases, fase);
if (pos >= 0) cuenta[pos]{{1}};`,
      blanks: [{ answer: "IndexOf" }, { answer: "++" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Cobertura del SDL

Las fases, en orden, son: \`requisitos\`, \`diseno\`, \`implementacion\`, \`verificacion\`, \`liberacion\`, \`respuesta\`.

Lee \`n\` y después \`n\` líneas \`fase actividad\`. Las fases que no están en la lista se ignoran.

**Salida:**

- Una línea \`<fase>: <k>\` por cada fase, en el orden de la lista.
- Después \`Todas las fases cubiertas\` si ninguna tiene 0, o \`Fases sin actividad: \` seguido de las fases con 0, en orden, separadas por \`, \`.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] fases = { "requisitos", "diseno", "implementacion", "verificacion", "liberacion", "respuesta" };
        int[] cuenta = new int[fases.Length];
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO: cuenta la actividad en su fase
        }
        // TODO: imprime conteos y fases sin actividad
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] fases = { "requisitos", "diseno", "implementacion", "verificacion", "liberacion", "respuesta" };
        int[] cuenta = new int[fases.Length];
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            int pos = Array.IndexOf(fases, p[0]);
            if (pos >= 0) cuenta[pos]++;
        }

        List<string> vacias = new List<string>();
        for (int i = 0; i < fases.Length; i++)
        {
            Console.WriteLine(fases[i] + ": " + cuenta[i]);
            if (cuenta[i] == 0) vacias.Add(fases[i]);
        }

        if (vacias.Count == 0) Console.WriteLine("Todas las fases cubiertas");
        else Console.WriteLine("Fases sin actividad: " + string.Join(", ", vacias));
    }
}`,
        hints: [
          "¿Cómo conviertes el nombre de la fase en una posición del arreglo `cuenta`?",
          "`Array.IndexOf(fases, p[0])` regresa -1 si la fase no existe.",
          "Junta las fases vacías en una lista mientras imprimes los conteos.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "4\nrequisitos casos_de_abuso\ndiseno modelo_stride\nimplementacion revision_codigo\nimplementacion analisis_estatico\n",
            expectedStdout:
              "requisitos: 1\ndiseno: 1\nimplementacion: 2\nverificacion: 0\nliberacion: 0\nrespuesta: 0\nFases sin actividad: verificacion, liberacion, respuesta\n",
            visible: true,
            description: "Faltan las últimas tres fases",
          },
          {
            stdin: "6\nrequisitos a\ndiseno b\nimplementacion c\nverificacion d\nliberacion e\nrespuesta f\n",
            expectedStdout:
              "requisitos: 1\ndiseno: 1\nimplementacion: 1\nverificacion: 1\nliberacion: 1\nrespuesta: 1\nTodas las fases cubiertas\n",
            visible: false,
            description: "Cobertura completa",
          },
          {
            stdin: "2\nmarketing x\nverificacion fuzzing\n",
            expectedStdout:
              "requisitos: 0\ndiseno: 0\nimplementacion: 0\nverificacion: 1\nliberacion: 0\nrespuesta: 0\nFases sin actividad: requisitos, diseno, implementacion, liberacion, respuesta\n",
            visible: false,
            description: "Fase desconocida ignorada",
          },
        ],
      },
    },
  ],
});
