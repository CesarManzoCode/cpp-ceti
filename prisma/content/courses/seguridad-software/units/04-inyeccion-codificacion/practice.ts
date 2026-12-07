import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "seg-orden-lista-blanca",
    title: "ORDER BY con lista blanca",
    description: "Lo que no se puede parametrizar se elige de una lista cerrada.",
    prompt: `## Ordenar sin inyectar

Los nombres de columna no pueden ir como parámetro en SQL, así que se eligen de una **lista blanca**.

Lee \`n\` y después \`n\` peticiones de ordenamiento. Cada petición válida tiene **exactamente dos** palabras: \`columna direccion\`.

- \`columna\` (comparada en minúsculas) debe ser \`nombre\`, \`promedio\` o \`semestre\`.
- \`direccion\` (comparada en mayúsculas) debe ser \`ASC\` o \`DESC\`.

**Salida:** \`SELECT * FROM alumnos ORDER BY <columna> <DIRECCION>\` con los valores normalizados, o \`RECHAZADO\`.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        HashSet<string> columnas = new HashSet<string> { "nombre", "promedio", "semestre" };
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO
        }
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        HashSet<string> columnas = new HashSet<string> { "nombre", "promedio", "semestre" };
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            if (p.Length != 2)
            {
                Console.WriteLine("RECHAZADO");
                continue;
            }
            string columna = p[0].ToLowerInvariant();
            string direccion = p[1].ToUpperInvariant();
            if (!columnas.Contains(columna) || (direccion != "ASC" && direccion != "DESC"))
            {
                Console.WriteLine("RECHAZADO");
                continue;
            }
            Console.WriteLine("SELECT * FROM alumnos ORDER BY " + columna + " " + direccion);
        }
    }
}`,
    hints: [
      "¿Qué debe pasar si la petición trae más de dos palabras?",
      "Revisa `p.Length` antes de leer `p[0]` y `p[1]`.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "3\npromedio desc\nnombre; DROP TABLE alumnos\nsemestre ASC\n",
        expectedStdout:
          "SELECT * FROM alumnos ORDER BY promedio DESC\nRECHAZADO\nSELECT * FROM alumnos ORDER BY semestre ASC\n",
        visible: true,
        description: "Válida, inyección y válida",
      },
      {
        stdin: "2\nNOMBRE asc\npassword ASC\n",
        expectedStdout: "SELECT * FROM alumnos ORDER BY nombre ASC\nRECHAZADO\n",
        visible: false,
        description: "Mayúsculas y columna fuera de la lista",
      },
      {
        stdin: "2\npromedio\npromedio up\n",
        expectedStdout: "RECHAZADO\nRECHAZADO\n",
        visible: false,
        description: "Falta dirección y dirección inválida",
      },
    ],
  },
  {
    slug: "seg-codificar-atributo",
    title: "Codificar un atributo HTML",
    description: "Evita que un valor escape de las comillas de un atributo.",
    prompt: `## Valor de un input

Lee \`n\` y después \`n\` textos. Imprime cada uno como valor de un campo HTML, **codificado**:

\`<input value="\` + texto codificado + \`">\`

Codifica \`&\` → \`&amp;\`, \`<\` → \`&lt;\`, \`>\` → \`&gt;\`, \`"\` → \`&quot;\`, \`'\` → \`&#39;\`.`,
    starterCode: `using System;
using System.Text;

class Program
{
    static string Codificar(string texto)
    {
        // TODO
        return texto;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            Console.WriteLine("<input value=\\"" + Codificar(Console.ReadLine()) + "\\">");
        }
    }
}`,
    solutionCode: `using System;
using System.Text;

class Program
{
    static string Codificar(string texto)
    {
        StringBuilder sb = new StringBuilder();
        foreach (char c in texto)
        {
            switch (c)
            {
                case '&': sb.Append("&amp;"); break;
                case '<': sb.Append("&lt;"); break;
                case '>': sb.Append("&gt;"); break;
                case '"': sb.Append("&quot;"); break;
                case '\\'': sb.Append("&#39;"); break;
                default: sb.Append(c); break;
            }
        }
        return sb.ToString();
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            Console.WriteLine("<input value=\\"" + Codificar(Console.ReadLine()) + "\\">");
        }
    }
}`,
    hints: [
      "¿Qué carácter permitiría cerrar el atributo `value` y agregar otro?",
      "La comilla doble: sin codificar, `\" onfocus=\"...` crea un atributo nuevo.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: "2\nAna\" onfocus=\"alert(1)\nPedro\n",
        expectedStdout: "<input value=\"Ana&quot; onfocus=&quot;alert(1)\">\n<input value=\"Pedro\">\n",
        visible: true,
        description: "Intento de cerrar el atributo",
      },
      {
        stdin: "1\nO'Brien & <Co>\n",
        expectedStdout: "<input value=\"O&#39;Brien &amp; &lt;Co&gt;\">\n",
        visible: false,
        description: "Comilla simple, ampersand y etiquetas",
      },
      {
        stdin: "2\n&amp;\n'\n",
        expectedStdout: "<input value=\"&amp;amp;\">\n<input value=\"&#39;\">\n",
        visible: false,
        description: "Entidad escrita y comilla sola",
      },
    ],
  },
  {
    slug: "seg-detectar-traversal",
    title: "Detector de rutas sospechosas",
    description: "Revisa una bitácora de descargas en busca de intentos de path traversal.",
    prompt: `## Auditoría de descargas

Lee \`n\` y después \`n\` rutas solicitadas. Una ruta es **sospechosa** si cumple cualquiera:

- contiene \`..\`;
- empieza con \`/\`;
- contiene \`%2e\` sin importar mayúsculas (un punto codificado en URL).

**Salida:** \`SOSPECHOSA: <ruta>\` por cada ruta sospechosa, en orden, y al final \`Sospechosas: <k> de <n>\`.`,
    starterCode: `using System;

class Program
{
    static bool EsSospechosa(string ruta)
    {
        // TODO
        return false;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int k = 0;
        for (int i = 0; i < n; i++)
        {
            string ruta = Console.ReadLine();
            // TODO
        }
        Console.WriteLine("Sospechosas: " + k + " de " + n);
    }
}`,
    solutionCode: `using System;

class Program
{
    static bool EsSospechosa(string ruta)
    {
        if (ruta.Contains("..")) return true;
        if (ruta.StartsWith("/", StringComparison.Ordinal)) return true;
        if (ruta.ToLowerInvariant().Contains("%2e")) return true;
        return false;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int k = 0;
        for (int i = 0; i < n; i++)
        {
            string ruta = Console.ReadLine();
            if (EsSospechosa(ruta))
            {
                Console.WriteLine("SOSPECHOSA: " + ruta);
                k++;
            }
        }
        Console.WriteLine("Sospechosas: " + k + " de " + n);
    }
}`,
    hints: [
      "¿Cómo detectas `%2E` y `%2e` con una sola comparación?",
      "Pasa la ruta a minúsculas sólo para buscar; imprime la original.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: "4\nimg/logo.png\n../config.json\n%2E%2E/secretos\ndocs/guia.pdf\n",
        expectedStdout: "SOSPECHOSA: ../config.json\nSOSPECHOSA: %2E%2E/secretos\nSospechosas: 2 de 4\n",
        visible: true,
        description: "Puntos directos y codificados",
      },
      {
        stdin: "2\n/etc/passwd\na.b/c\n",
        expectedStdout: "SOSPECHOSA: /etc/passwd\nSospechosas: 1 de 2\n",
        visible: false,
        description: "Absoluta y un punto inofensivo",
      },
      {
        stdin: "1\nnotas.txt\n",
        expectedStdout: "Sospechosas: 0 de 1\n",
        visible: false,
        description: "Nada sospechoso",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
