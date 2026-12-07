import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "first-any-all",
  title: "First, Any, All y Count",
  description:
    "Responde preguntas sobre una colección: ¿existe alguno?, ¿todos cumplen?, ¿cuál es el primero?, ¿cuántos hay?",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Preguntas de una sola respuesta

| Método | Devuelve | Si no hay coincidencias |
| --- | --- | --- |
| \`Any(cond)\` | \`bool\`: ¿al menos uno cumple? | \`false\` |
| \`All(cond)\` | \`bool\`: ¿todos cumplen? | \`true\` (con lista vacía) |
| \`First(cond)\` | el primer elemento que cumple | lanza \`InvalidOperationException\` |
| \`FirstOrDefault(cond)\` | el primero que cumple | \`null\` (objetos) o \`0\` (\`int\`) |
| \`Count(cond)\` | cuántos cumplen | \`0\` |

\`Any\`, \`All\` y \`First\` se detienen en cuanto conocen la respuesta: no recorren toda la lista si no hace falta.

Usa \`First\` sólo cuando **sabes** que existe el elemento; si puede faltar, \`FirstOrDefault\` y revisa \`null\`.`,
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
        List<int> edades = new List<int> { 17, 19, 22, 16 };

        Console.WriteLine(edades.Any(e => e < 18));
        Console.WriteLine(edades.All(e => e >= 15));
        Console.WriteLine(edades.First(e => e > 18));
        Console.WriteLine(edades.FirstOrDefault(e => e > 30));
        Console.WriteLine(edades.Count(e => e >= 18));
    }
}`,
      explanation:
        "Hay menores (`True`), todos tienen al menos 15 (`True`), el primero mayor de 18 es 19, nadie pasa de 30 (el valor por defecto de `int` es 0) y dos son mayores de edad.",
      runnable: true,
      expectedOutput: `True
True
19
0
2`,
    },
    {
      type: "quiz",
      question:
        "¿Qué pasa con `alumnos.First(a => a.Matricula == \"X99\")` si ninguna matrícula coincide?",
      options: [
        "Devuelve `null`.",
        "Lanza `InvalidOperationException`.",
        "Devuelve el primer alumno de la lista.",
        "Devuelve una lista vacía.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Ese es el comportamiento de `FirstOrDefault`, no de `First`.",
        "",
        "`First` con condición nunca ignora la condición.",
        "`First` devuelve un elemento, no una colección.",
      ],
      explanation:
        "`First` exige que exista al menos un elemento que cumpla. Si puede no haberlo, usa `FirstOrDefault` y revisa `null`.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: ¿algún alumno debe dinero?, ¿todos están inscritos?, y el primer alumno del grupo 3B (o `null` si no hay).",
      template: `bool hayAdeudo = alumnos.{{0}}(a => a.Adeudo > 0);
bool todosInscritos = alumnos.{{1}}(a => a.Inscrito);
Alumno primero = alumnos.{{2}}(a => a.Grupo == "3B");`,
      blanks: [{ answer: "Any" }, { answer: "All" }, { answer: "FirstOrDefault" }],
      explanation:
        "`Any` busca al menos uno, `All` exige todos y `FirstOrDefault` no lanza si no encuentra.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada pregunta con el método que la responde.",
      pairs: [
        { left: "¿Hay algún producto agotado?", right: "Any" },
        { left: "¿Todos los alumnos tienen credencial?", right: "All" },
        { left: "¿Cuántos pedidos son para llevar?", right: "Count" },
        { left: "Dame el primer pedido de Ana, si existe", right: "FirstOrDefault" },
      ],
      explanation: "Cada pregunta tiene un método que la responde directamente.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Consultas de credenciales

Lee alumnos \`matricula nombre semestre adeudo\` y responde consultas con LINQ:

| Consulta | Respuesta |
| --- | --- |
| \`BUSCAR matricula\` | \`nombre (semestre)\` o \`NO ENCONTRADO\` (usa \`FirstOrDefault\`) |
| \`ADEUDOS\` | \`SI\` si algún alumno tiene adeudo mayor a 0, si no \`NO\` (usa \`Any\`) |
| \`REGULARES\` | \`SI\` si todos tienen adeudo 0, si no \`NO\` (usa \`All\`) |
| \`SEMESTRE k\` | cuántos alumnos cursan el semestre \`k\` (usa \`Count\`) |

**Entrada**

- Línea 1: \`n\`; luego \`n\` alumnos.
- Siguiente línea: \`q\`; luego \`q\` consultas.

**Salida**: una línea por consulta.

\`\`\`
Beto (5)
SI
2
NO ENCONTRADO
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Alumno
{
    public string Matricula { get; set; }
    public string Nombre { get; set; }
    public int Semestre { get; set; }
    public int Adeudo { get; set; }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Alumno> alumnos = new List<Alumno>();
        for (int i = 0; i < n; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            alumnos.Add(new Alumno
            {
                Matricula = campos[0],
                Nombre = campos[1],
                Semestre = int.Parse(campos[2]),
                Adeudo = int.Parse(campos[3])
            });
        }

        int q = int.Parse(Console.ReadLine());
        for (int i = 0; i < q; i++)
        {
            string[] consulta = Console.ReadLine().Split(' ');
            // TODO: responde cada tipo de consulta con LINQ
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Alumno
{
    public string Matricula { get; set; }
    public string Nombre { get; set; }
    public int Semestre { get; set; }
    public int Adeudo { get; set; }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Alumno> alumnos = new List<Alumno>();
        for (int i = 0; i < n; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            alumnos.Add(new Alumno
            {
                Matricula = campos[0],
                Nombre = campos[1],
                Semestre = int.Parse(campos[2]),
                Adeudo = int.Parse(campos[3])
            });
        }

        int q = int.Parse(Console.ReadLine());
        for (int i = 0; i < q; i++)
        {
            string[] consulta = Console.ReadLine().Split(' ');
            if (consulta[0] == "BUSCAR")
            {
                Alumno encontrado = alumnos.FirstOrDefault(a => a.Matricula == consulta[1]);
                Console.WriteLine(encontrado == null
                    ? "NO ENCONTRADO"
                    : encontrado.Nombre + " (" + encontrado.Semestre + ")");
            }
            else if (consulta[0] == "ADEUDOS")
            {
                Console.WriteLine(alumnos.Any(a => a.Adeudo > 0) ? "SI" : "NO");
            }
            else if (consulta[0] == "REGULARES")
            {
                Console.WriteLine(alumnos.All(a => a.Adeudo == 0) ? "SI" : "NO");
            }
            else
            {
                int semestre = int.Parse(consulta[1]);
                Console.WriteLine(alumnos.Count(a => a.Semestre == semestre));
            }
        }
    }
}`,
        hints: [
          "¿Qué método de LINQ no lanza excepción cuando no encuentra la matrícula?",
          "`FirstOrDefault` devuelve `null` para objetos: compáralo antes de usar `.Nombre`.",
          "`Count(a => a.Semestre == semestre)` cuenta directamente, sin `Where` previo.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            visible: true,
            stdin: "3\nA01 Ana 3 0\nA02 Beto 5 250\nA03 Caro 3 0\n4\nBUSCAR A02\nADEUDOS\nSEMESTRE 3\nBUSCAR A09\n",
            expectedStdout: "Beto (5)\nSI\n2\nNO ENCONTRADO\n",
            description: "Las cuatro consultas",
          },
          {
            visible: false,
            stdin: "2\nX1 Eva 1 0\nX2 Fer 2 0\n3\nADEUDOS\nREGULARES\nSEMESTRE 4\n",
            expectedStdout: "NO\nSI\n0\n",
            description: "Todos regulares",
          },
          {
            visible: false,
            stdin: "2\nM1 Gil 6 100\nM2 Hugo 6 0\n3\nREGULARES\nBUSCAR M1\nSEMESTRE 6\n",
            expectedStdout: "NO\nGil (6)\n2\n",
            description: "Uno con adeudo",
          },
        ],
      },
    },
  ],
});
