import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "ordenar",
  title: "OrderBy y ThenBy",
  description:
    "Ordena por uno o varios criterios, ascendente o descendente, con comparaciones de texto deterministas.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Ordenar sin escribir el algoritmo

| Método | Uso |
| --- | --- |
| \`OrderBy(x => clave)\` | criterio principal, ascendente |
| \`OrderByDescending(x => clave)\` | criterio principal, descendente |
| \`ThenBy(x => clave)\` | desempate, ascendente |
| \`ThenByDescending(x => clave)\` | desempate, descendente |

Dos reglas prácticas:

1. Para desempatar usa \`ThenBy\`, **no** un segundo \`OrderBy\`: el segundo reemplazaría al primero como criterio principal.
2. El orden de LINQ es **estable**: si dos elementos empatan en todos los criterios, conservan su orden original.

Para textos, pasa \`StringComparer.Ordinal\`: compara por código de carácter y da el mismo resultado en cualquier servidor, sin depender del idioma configurado.

\`\`\`csharp
.ThenBy(a => a.Nombre, StringComparer.Ordinal)
\`\`\``,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;
using System.Linq;

class Alumno
{
    public string Nombre { get; set; }
    public int Promedio { get; set; }
}

class Program
{
    static void Main()
    {
        List<Alumno> grupo = new List<Alumno>
        {
            new Alumno { Nombre = "Luis", Promedio = 88 },
            new Alumno { Nombre = "Ana", Promedio = 92 },
            new Alumno { Nombre = "Caro", Promedio = 88 },
            new Alumno { Nombre = "Beto", Promedio = 75 }
        };

        var ranking = grupo
            .OrderByDescending(a => a.Promedio)
            .ThenBy(a => a.Nombre, StringComparer.Ordinal);

        foreach (Alumno a in ranking)
        {
            Console.WriteLine(a.Promedio + " " + a.Nombre);
        }
    }
}`,
      explanation:
        "Primero de mayor a menor promedio; Caro y Luis empatan en 88 y `ThenBy` los acomoda por nombre.",
      runnable: true,
      expectedOutput: `92 Ana
88 Caro
88 Luis
75 Beto`,
    },
    {
      type: "quiz",
      question:
        "¿Qué produce `.OrderBy(a => a.Promedio).OrderBy(a => a.Nombre)`?",
      options: [
        "Ordena por promedio y desempata por nombre.",
        "Queda ordenado por nombre: el segundo `OrderBy` reemplaza al criterio principal.",
        "No compila: no se pueden encadenar dos `OrderBy`.",
        "Ordena por promedio y descarta los nombres repetidos.",
      ],
      correctIndex: 1,
      explanation:
        "Cada `OrderBy` empieza un orden nuevo. Para desempatar sin perder el primer criterio se usa `ThenBy`.",
    },
    {
      type: "fill_blank",
      prompt:
        "Ordena del producto más caro al más barato y, si cuestan lo mismo, por nombre de la A a la Z.",
      template: `var lista = productos
    .{{0}}(p => p.Precio)
    .{{1}}(p => p.Nombre, StringComparer.Ordinal);`,
      blanks: [{ answer: "OrderByDescending" }, { answer: "ThenBy" }],
      explanation: "El criterio principal es descendente; el desempate, ascendente.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada método con lo que hace.",
      pairs: [
        { left: "OrderBy", right: "Criterio principal ascendente" },
        { left: "OrderByDescending", right: "Criterio principal descendente" },
        { left: "ThenBy", right: "Desempate ascendente" },
        { left: "ThenByDescending", right: "Desempate descendente" },
      ],
      explanation: "`ThenBy…` sólo existe después de un `OrderBy…`.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tabla del torneo interno

Cada equipo trae \`nombre puntos golesFavor golesContra\`. Ordena con LINQ:

1. por **puntos**, de mayor a menor;
2. si empatan, por **diferencia de goles** (\`favor - contra\`), de mayor a menor;
3. si siguen empatados, por **nombre** ascendente con \`StringComparer.Ordinal\`.

Imprime \`posición. nombre puntos (diferencia)\`. La diferencia positiva lleva signo \`+\`; cero se escribe \`0\`; la negativa ya trae su \`-\`.

**Entrada**: línea 1 \`n\`; luego \`n\` líneas de equipos.

**Salida** (ejemplo)

\`\`\`
1. Aguilas 9 (+4)
2. Tigres 7 (+4)
3. Halcones 7 (+3)
4. Lobos 4 (0)
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Equipo
{
    public string Nombre { get; set; }
    public int Puntos { get; set; }
    public int Diferencia { get; set; }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Equipo> equipos = new List<Equipo>();
        for (int i = 0; i < n; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            // TODO: calcula la diferencia y agrega el equipo
        }

        // TODO: ordena con OrderByDescending / ThenByDescending / ThenBy e imprime
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Equipo
{
    public string Nombre { get; set; }
    public int Puntos { get; set; }
    public int Diferencia { get; set; }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Equipo> equipos = new List<Equipo>();
        for (int i = 0; i < n; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            equipos.Add(new Equipo
            {
                Nombre = campos[0],
                Puntos = int.Parse(campos[1]),
                Diferencia = int.Parse(campos[2]) - int.Parse(campos[3])
            });
        }

        var tabla = equipos
            .OrderByDescending(e => e.Puntos)
            .ThenByDescending(e => e.Diferencia)
            .ThenBy(e => e.Nombre, StringComparer.Ordinal);

        int posicion = 1;
        foreach (Equipo equipo in tabla)
        {
            string dif = equipo.Diferencia > 0 ? "+" + equipo.Diferencia : equipo.Diferencia.ToString();
            Console.WriteLine(posicion + ". " + equipo.Nombre + " " + equipo.Puntos + " (" + dif + ")");
            posicion++;
        }
    }
}`,
        hints: [
          "¿Cuántos criterios hay y cuál de ellos es ascendente?",
          "Encadena `OrderByDescending(e => e.Puntos).ThenByDescending(e => e.Diferencia).ThenBy(e => e.Nombre, StringComparer.Ordinal)`.",
          "Para el signo: `e.Diferencia > 0 ? \"+\" + e.Diferencia : e.Diferencia.ToString()`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            visible: true,
            stdin: "4\nTigres 7 8 4\nHalcones 7 6 3\nLobos 4 5 5\nAguilas 9 10 6\n",
            expectedStdout: "1. Aguilas 9 (+4)\n2. Tigres 7 (+4)\n3. Halcones 7 (+3)\n4. Lobos 4 (0)\n",
            description: "Desempate por diferencia",
          },
          {
            visible: false,
            stdin: "3\nCobras 3 2 5\nAtlas 3 2 5\nZorros 3 4 1\n",
            expectedStdout: "1. Zorros 3 (+3)\n2. Atlas 3 (-3)\n3. Cobras 3 (-3)\n",
            description: "Desempate final por nombre",
          },
          {
            visible: false,
            stdin: "1\nUnico 0 0 0\n",
            expectedStdout: "1. Unico 0 (0)\n",
            description: "Un solo equipo",
          },
        ],
      },
    },
  ],
});
