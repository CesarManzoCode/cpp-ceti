import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "minimo-privilegio",
  title: "Mínimo privilegio",
  description:
    "Da a cada cuenta sólo los permisos que su tarea necesita y detecta los que sobran.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Sólo lo necesario

**Mínimo privilegio:** cada usuario, servicio o proceso recibe **sólo** los permisos que necesita para su tarea, y nada más.

Ejemplo: el servicio que genera boletas en PDF sólo **lee** calificaciones. Si su cuenta de base de datos también puede \`DELETE\`, una falla en ese servicio se convierte en la pérdida de todas las calificaciones.

Para auditarlo se comparan dos conjuntos:

- **Otorgados − necesarios** = permisos que **sobran** (hay que quitarlos).
- **Necesarios − otorgados** = permisos que **faltan** (la tarea fallará).`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        HashSet<string> otorgados = new HashSet<string> { "leer", "escribir", "borrar" };
        HashSet<string> necesarios = new HashSet<string> { "leer" };

        List<string> sobran = new List<string>(otorgados);
        sobran.RemoveAll(x => necesarios.Contains(x));
        sobran.Sort(string.CompareOrdinal);

        foreach (string p in sobran)
        {
            Console.WriteLine("Sobra: " + p);
        }
    }
}`,
      explanation:
        "Se copia el conjunto otorgado a una lista, se quitan los necesarios y se ordena: el orden de un `HashSet` no está garantizado, así que siempre se ordena antes de imprimir.",
      runnable: true,
      expectedOutput: `Sobra: borrar
Sobra: escribir`,
    },
    {
      type: "quiz",
      question:
        "El servicio de reportes sólo lee calificaciones, pero su cuenta de base de datos es administradora. ¿Cuál es el riesgo principal?",
      options: [
        "Que los reportes salgan más lentos",
        "Que una vulnerabilidad en el servicio permita modificar o borrar toda la base",
        "Ninguno, porque el servicio no tiene código para borrar",
        "Que la base se quede sin espacio",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Los permisos no cambian la velocidad.",
        "",
        "Un atacante que controla el servicio ejecuta SU código, no el tuyo.",
        "El espacio no depende de los permisos.",
      ],
      explanation: "El privilegio sobrante no se usa… hasta que alguien más lo usa por ti.",
    },
    {
      type: "fill_blank",
      prompt: "Completa: de la lista de otorgados se quitan los que están en `necesarios`, y después se ordena.",
      template: `List<string> sobran = new List<string>(otorgados);
sobran.{{0}}(x => necesarios.Contains(x));
sobran.{{1}}(string.CompareOrdinal);`,
      blanks: [{ answer: "RemoveAll" }, { answer: "Sort" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Ajustar privilegios

Lee dos líneas: los permisos **otorgados** y los permisos **necesarios**, cada una con palabras separadas por espacios (una línea puede venir vacía).

**Salida:**

- Primero, una línea \`QUITAR: <permiso>\` por cada permiso otorgado que no se necesita, en orden alfabético (\`string.CompareOrdinal\`).
- Después, una línea \`AGREGAR: <permiso>\` por cada permiso necesario que no fue otorgado, en orden alfabético.
- Si no hay nada que quitar ni agregar: \`Privilegios ajustados\`.`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        string[] otorgados = (Console.ReadLine() ?? "").Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        string[] necesarios = (Console.ReadLine() ?? "").Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        HashSet<string> setOtorgados = new HashSet<string>(otorgados);
        HashSet<string> setNecesarios = new HashSet<string>(necesarios);
        // TODO: calcula quitar y agregar, ordena e imprime
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        string[] otorgados = (Console.ReadLine() ?? "").Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        string[] necesarios = (Console.ReadLine() ?? "").Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        HashSet<string> setOtorgados = new HashSet<string>(otorgados);
        HashSet<string> setNecesarios = new HashSet<string>(necesarios);

        List<string> quitar = setOtorgados.Where(x => !setNecesarios.Contains(x)).ToList();
        List<string> agregar = setNecesarios.Where(x => !setOtorgados.Contains(x)).ToList();
        quitar.Sort(string.CompareOrdinal);
        agregar.Sort(string.CompareOrdinal);

        if (quitar.Count == 0 && agregar.Count == 0)
        {
            Console.WriteLine("Privilegios ajustados");
            return;
        }
        foreach (string p in quitar) Console.WriteLine("QUITAR: " + p);
        foreach (string p in agregar) Console.WriteLine("AGREGAR: " + p);
    }
}`,
        hints: [
          "¿Qué operación de conjuntos da los permisos que sobran?",
          "Con LINQ: `setOtorgados.Where(x => !setNecesarios.Contains(x)).ToList()`.",
          "Ordena ambas listas antes de imprimir.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: "leer escribir borrar exportar\nleer escribir\n",
            expectedStdout: "QUITAR: borrar\nQUITAR: exportar\n",
            visible: true,
            description: "Dos permisos de más",
          },
          {
            stdin: "leer\nleer escribir\n",
            expectedStdout: "AGREGAR: escribir\n",
            visible: false,
            description: "Falta un permiso",
          },
          {
            stdin: "leer escribir\nescribir leer\n",
            expectedStdout: "Privilegios ajustados\n",
            visible: false,
            description: "Mismo conjunto en otro orden",
          },
          {
            stdin: "admin borrar\n\n",
            expectedStdout: "QUITAR: admin\nQUITAR: borrar\n",
            visible: false,
            description: "No necesita ningún permiso",
          },
        ],
      },
    },
  ],
});
