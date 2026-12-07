import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "inyeccion-sql",
  title: "Inyección SQL: concatenar contra parametrizar",
  description:
    "Ve cómo una comilla convierte un dato en código SQL y por qué un parámetro lo impide.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Cuando el dato se vuelve código

Si armas la consulta **pegando texto**, la entrada del usuario forma parte del SQL:

\`\`\`csharp
string sql = "SELECT nombre FROM alumnos WHERE control = '" + entrada + "'";
\`\`\`

Con \`entrada = ' OR '1'='1\` la consulta queda \`... WHERE control = '' OR '1'='1'\`, que es verdadera para **todas** las filas.

El problema no es la comilla: es que el motor no puede distinguir dónde termina tu código y dónde empieza el dato.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string entrada = "' OR '1'='1";
        string consulta = "SELECT nombre FROM alumnos WHERE control = '" + entrada + "'";
        Console.WriteLine(consulta);
    }
}`,
      explanation:
        "El programa sólo imprime la consulta: no hay base de datos. Basta verla para notar que la condición ya no depende del número de control.",
      runnable: true,
      expectedOutput: `SELECT nombre FROM alumnos WHERE control = '' OR '1'='1'`,
    },
    {
      type: "theory",
      markdown: `# La consulta parametrizada

Con ADO.NET el texto SQL lleva un **marcador** y el valor viaja **por separado**:

\`\`\`csharp
cmd.CommandText = "SELECT nombre FROM alumnos WHERE control = @control";
cmd.Parameters.AddWithValue("@control", entrada);
\`\`\`

El motor compila la consulta **antes** de ver el valor. Después, \`' OR '1'='1\` se compara como un número de control literal… que no existe. El dato nunca se interpreta como código.

No hay "caracteres peligrosos" que limpiar: el parámetro resuelve el problema de raíz.`,
    },
    {
      type: "quiz",
      question: "¿Por qué una consulta parametrizada evita la inyección SQL?",
      options: [
        "Porque borra las comillas de la entrada",
        "Porque el valor viaja separado del texto SQL y el motor nunca lo interpreta como código",
        "Porque cifra la entrada",
        "Porque sólo acepta números",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "No modifica la entrada: `O'Brien` se guarda tal cual.",
        "",
        "No hay cifrado involucrado.",
        "Los parámetros aceptan texto sin problema.",
      ],
      explanation: "La separación entre código y dato es la defensa; escapar a mano es frágil.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la consulta parametrizada usando el marcador `@control` en ambos lugares.",
      template: `cmd.CommandText = "SELECT nombre FROM alumnos WHERE control = {{0}}";
cmd.Parameters.AddWithValue("{{1}}", entrada);`,
      blanks: [{ answer: "@control" }, { answer: "@control" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Búsqueda parametrizada (simulada)

No hay base de datos real: la tabla \`alumnos\` es un \`Dictionary<string, string>\` (control → nombre). Simula una consulta parametrizada: el valor se compara **completo y como dato**, nunca se interpreta.

**Entrada:** \`n\`, después \`n\` líneas \`control nombre\` (el nombre puede tener espacios); luego \`q\` y \`q\` líneas, cada una con el valor buscado (úsalo tal cual, sin recortar).

**Salida:**

- Primero, una vez: \`SQL: SELECT nombre FROM alumnos WHERE control = @control\`
- Por cada búsqueda: \`@control = <valor> -> <nombre>\` o \`@control = <valor> -> SIN RESULTADOS\`.`,
        starterCode: `using System;
using System.Collections.Generic;

class ConsultaParametrizada
{
    private Dictionary<string, string> tabla;

    public ConsultaParametrizada(Dictionary<string, string> tabla)
    {
        this.tabla = tabla;
    }

    public string Texto()
    {
        return "SELECT nombre FROM alumnos WHERE control = @control";
    }

    public string Ejecutar(string control)
    {
        // TODO: busca el valor completo en la tabla
        return "SIN RESULTADOS";
    }
}

class Program
{
    static void Main()
    {
        Dictionary<string, string> alumnos = new Dictionary<string, string>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, 2);
            alumnos[p[0]] = p[1];
        }
        // TODO: imprime el SQL, lee q y ejecuta cada busqueda
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class ConsultaParametrizada
{
    private Dictionary<string, string> tabla;

    public ConsultaParametrizada(Dictionary<string, string> tabla)
    {
        this.tabla = tabla;
    }

    public string Texto()
    {
        return "SELECT nombre FROM alumnos WHERE control = @control";
    }

    public string Ejecutar(string control)
    {
        string nombre;
        if (tabla.TryGetValue(control, out nombre)) return nombre;
        return "SIN RESULTADOS";
    }
}

class Program
{
    static void Main()
    {
        Dictionary<string, string> alumnos = new Dictionary<string, string>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, 2);
            alumnos[p[0]] = p[1];
        }

        ConsultaParametrizada consulta = new ConsultaParametrizada(alumnos);
        Console.WriteLine("SQL: " + consulta.Texto());

        int q = int.Parse(Console.ReadLine());
        for (int k = 0; k < q; k++)
        {
            string valor = Console.ReadLine();
            Console.WriteLine("@control = " + valor + " -> " + consulta.Ejecutar(valor));
        }
    }
}`,
        hints: [
          "¿Qué método de `Dictionary` busca una clave sin lanzar excepción si no existe?",
          "`tabla.TryGetValue(control, out nombre)` regresa `true` sólo si la clave completa existe.",
          "El texto SQL se imprime una sola vez, antes de leer `q`.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: "2\n1001 Ana\n1002 Luis\n2\n1002\n' OR '1'='1\n",
            expectedStdout:
              "SQL: SELECT nombre FROM alumnos WHERE control = @control\n@control = 1002 -> Luis\n@control = ' OR '1'='1 -> SIN RESULTADOS\n",
            visible: true,
            description: "Búsqueda normal e intento de inyección",
          },
          {
            stdin: "1\n2001 Rosa Elena\n1\n2001' --\n",
            expectedStdout:
              "SQL: SELECT nombre FROM alumnos WHERE control = @control\n@control = 2001' -- -> SIN RESULTADOS\n",
            visible: false,
            description: "Comentario SQL tratado como dato",
          },
          {
            stdin: "3\n1 A\n2 B\n3 C\n2\n3\n1\n",
            expectedStdout:
              "SQL: SELECT nombre FROM alumnos WHERE control = @control\n@control = 3 -> C\n@control = 1 -> A\n",
            visible: false,
            description: "Búsquedas válidas",
          },
        ],
      },
    },
  ],
});
