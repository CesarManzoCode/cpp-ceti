import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "hechos-y-reglas",
  title: "Hechos y reglas SI–ENTONCES",
  description:
    "Guarda hechos en un HashSet, lee reglas en texto y decide cuáles se disparan.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Conocimiento explícito

Un **sistema basado en reglas** separa tres piezas:

- **Base de hechos** (memoria de trabajo): lo que se sabe ahora. Ej.: \`fiebre\`, \`tos\`.
- **Base de reglas**: conocimiento del experto en forma *SI condiciones ENTONCES conclusión*.
  Ej.: \`SI fiebre Y tos ENTONCES gripe\`.
- **Motor de inferencia**: decide qué reglas se cumplen y qué hechos nuevos agregar.

Una regla **se dispara** cuando **todas** sus condiciones están en la base de hechos.

En este curso una regla se escribe en una línea así:

\`\`\`
fiebre tos => gripe
\`\`\``,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        HashSet<string> hechos = new HashSet<string> { "fiebre", "tos" };

        string[] gripe = { "fiebre", "tos" };
        string[] alergia = { "estornudos", "ojos_rojos" };

        bool g = gripe.All(c => hechos.Contains(c));
        bool a = alergia.All(c => hechos.Contains(c));

        Console.WriteLine("Regla gripe: " + (g ? "DISPARA" : "NO DISPARA"));
        Console.WriteLine("Regla alergia: " + (a ? "DISPARA" : "NO DISPARA"));
    }
}`,
      explanation:
        "`All` de LINQ devuelve `true` sólo si TODAS las condiciones cumplen el predicado. Un `HashSet` responde `Contains` muy rápido, sin importar cuántos hechos haya.",
      runnable: true,
      expectedOutput: `Regla gripe: DISPARA
Regla alergia: NO DISPARA`,
    },
    {
      type: "quiz",
      question: "En la regla `fiebre tos => gripe`, ¿qué es `gripe`?",
      options: [
        "Un hecho inicial.",
        "La conclusión: un hecho que se agrega si la regla se dispara.",
        "Una condición de la regla.",
        "El motor de inferencia.",
      ],
      correctIndex: 1,
      explanation: "Lo que está a la izquierda de `=>` son condiciones; a la derecha, la conclusión.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la prueba de disparo: **todas** las condiciones deben estar **contenidas** en los hechos.",
      template: `bool dispara = condiciones.{{0}}(c => hechos.{{1}}(c));`,
      blanks: [
        { answer: "All", hint: "Método de LINQ: todos cumplen." },
        { answer: "Contains", hint: "¿El conjunto tiene este elemento?" },
      ],
    },
    {
      type: "matching",
      prompt: "Relaciona cada componente con su ejemplo en un sistema de control escolar.",
      pairs: [
        { left: "Hecho", right: "promedio_alto" },
        { left: "Regla", right: "promedio_alto sin_adeudos => beca" },
        { left: "Motor de inferencia", right: "El código que revisa qué reglas se cumplen" },
        { left: "Base de conocimiento", right: "Todas las reglas que dictó control escolar" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿Qué reglas se disparan?

Lee la base de hechos y una lista de reglas, y reporta cuáles se disparan. **No** agregues conclusiones a los hechos: esta vez sólo se evalúa una vez cada regla.

**Entrada**
- Línea 1: los hechos, separados por espacio.
- Línea 2: \`n\`.
- Siguientes \`n\` líneas: una regla \`c1 c2 ... => conclusion\`.

**Salida**
- Por regla, en orden: \`DISPARA conclusion\` o \`NO DISPARA conclusion\`.`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        HashSet<string> hechos = new HashSet<string>(
            Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string linea = Console.ReadLine();
            string[] partes = linea.Split(new string[] { "=>" }, StringSplitOptions.None);
            string[] condiciones = partes[0].Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string conclusion = partes[1].Trim();
            // TODO: imprime DISPARA o NO DISPARA
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        HashSet<string> hechos = new HashSet<string>(
            Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string linea = Console.ReadLine();
            string[] partes = linea.Split(new string[] { "=>" }, StringSplitOptions.None);
            string[] condiciones = partes[0].Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string conclusion = partes[1].Trim();
            bool dispara = condiciones.All(c => hechos.Contains(c));
            Console.WriteLine((dispara ? "DISPARA " : "NO DISPARA ") + conclusion);
        }
    }
}`,
        hints: [
          "¿Qué método de LINQ verifica que todos los elementos cumplan algo?",
          "`condiciones.All(c => hechos.Contains(c))`.",
          "No modifiques `hechos`: la tercera regla de un caso oculto depende de eso.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: "fiebre tos dolor_cabeza\n3\nfiebre tos => gripe\nestornudos ojos_rojos => alergia\ndolor_cabeza => descanso\n",
            expectedStdout: "DISPARA gripe\nNO DISPARA alergia\nDISPARA descanso\n",
            visible: true,
            description: "Reglas de salud",
          },
          {
            stdin: "lluvia\n2\nlluvia frio => chamarra\nlluvia => paraguas\n",
            expectedStdout: "NO DISPARA chamarra\nDISPARA paraguas\n",
            visible: false,
            description: "Falta una condición",
          },
          {
            stdin: "a\n2\nb => c\na => b\n",
            expectedStdout: "NO DISPARA c\nDISPARA b\n",
            visible: false,
            description: "Sin encadenar conclusiones",
          },
          {
            stdin: "x y z\n1\nz y x => w\n",
            expectedStdout: "DISPARA w\n",
            visible: false,
            description: "El orden de las condiciones no importa",
          },
        ],
      },
    },
  ],
});
