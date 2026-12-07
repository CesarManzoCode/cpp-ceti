import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "seg-config-segura",
    title: "Configuración segura",
    description: "Revisa un archivo de configuración antes de liberar a producción.",
    prompt: `## Antes de liberar

Lee \`n\` y después \`n\` líneas \`Clave=Valor\` (separa en el primer \`=\`). Aplica, por línea, la primera regla que corresponda:

- \`Debug\` con valor distinto de \`false\` (sin importar mayúsculas) → \`INSEGURO: Debug debe ser false\`
- \`RequireHttps\` o \`CookieSecure\` con valor distinto de \`true\` (sin importar mayúsculas) → \`INSEGURO: <Clave> debe ser true\`
- Una clave que contenga \`Password\`, \`Secret\` o \`ApiKey\`, con valor no vacío que **no** empiece con \`env:\` → \`SECRETO EN CONFIG: <Clave>\`

Al final: \`Hallazgos: <k>\` si hubo alguno, o \`Sin hallazgos\` si no.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int hallazgos = 0;
        for (int k = 0; k < n; k++)
        {
            string linea = Console.ReadLine();
            int igual = linea.IndexOf('=');
            string clave = linea.Substring(0, igual);
            string valor = linea.Substring(igual + 1);
            // TODO
        }
        // TODO
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int hallazgos = 0;
        for (int k = 0; k < n; k++)
        {
            string linea = Console.ReadLine();
            int igual = linea.IndexOf('=');
            string clave = linea.Substring(0, igual);
            string valor = linea.Substring(igual + 1);
            string v = valor.ToLowerInvariant();

            string hallazgo = null;
            if (clave == "Debug" && v != "false")
            {
                hallazgo = "INSEGURO: Debug debe ser false";
            }
            else if ((clave == "RequireHttps" || clave == "CookieSecure") && v != "true")
            {
                hallazgo = "INSEGURO: " + clave + " debe ser true";
            }
            else if ((clave.Contains("Password") || clave.Contains("Secret") || clave.Contains("ApiKey"))
                && valor.Length > 0 && !valor.StartsWith("env:", StringComparison.Ordinal))
            {
                hallazgo = "SECRETO EN CONFIG: " + clave;
            }

            if (hallazgo != null)
            {
                Console.WriteLine(hallazgo);
                hallazgos++;
            }
        }
        if (hallazgos == 0) Console.WriteLine("Sin hallazgos");
        else Console.WriteLine("Hallazgos: " + hallazgos);
    }
}`,
    hints: [
      "¿Cómo aceptas `False`, `FALSE` y `false` con una sola comparación?",
      "Compara contra el valor en minúsculas.",
      "Un valor `env:NOMBRE` significa que el secreto vive en una variable de entorno: está bien.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: "4\nDebug=true\nRequireHttps=true\nDbPassword=SuperSecreta1\nApiKey=env:API_KEY\n",
        expectedStdout: "INSEGURO: Debug debe ser false\nSECRETO EN CONFIG: DbPassword\nHallazgos: 2\n",
        visible: true,
        description: "Debug activo y contraseña en el archivo",
      },
      {
        stdin: "3\nDebug=FALSE\nCookieSecure=false\nRequireHttps=False\n",
        expectedStdout: "INSEGURO: CookieSecure debe ser true\nINSEGURO: RequireHttps debe ser true\nHallazgos: 2\n",
        visible: false,
        description: "Mayúsculas en los valores",
      },
      {
        stdin: "2\nDebug=false\nJwtSecret=env:JWT\n",
        expectedStdout: "Sin hallazgos\n",
        visible: false,
        description: "Configuración correcta",
      },
    ],
  },
  {
    slug: "seg-checklist-revision",
    title: "Lista de verificación de revisión",
    description: "Calcula el cumplimiento de una revisión y bloquea la liberación si falla un punto crítico.",
    prompt: `## ¿Se aprueba la revisión?

Lee \`n\` y después \`n\` líneas \`punto cumple critico\` (\`cumple\` y \`critico\` valen \`SI\` o \`NO\`).

**Salida:**

1. \`Cumplimiento: <p>%\`, con \`p = cumplidos * 100 / n\` en división entera.
2. Si algún punto **crítico** no se cumple: \`NO APROBADO: \` seguido de esos puntos en orden, separados por \`, \`. Si no: \`APROBADO\`.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int cumplidos = 0;
        List<string> criticosFallidos = new List<string>();
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO
        }
        // TODO
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int cumplidos = 0;
        List<string> criticosFallidos = new List<string>();
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            bool cumple = p[1] == "SI";
            bool critico = p[2] == "SI";
            if (cumple) cumplidos++;
            else if (critico) criticosFallidos.Add(p[0]);
        }
        Console.WriteLine("Cumplimiento: " + (cumplidos * 100 / n) + "%");
        if (criticosFallidos.Count > 0)
            Console.WriteLine("NO APROBADO: " + string.Join(", ", criticosFallidos));
        else
            Console.WriteLine("APROBADO");
    }
}`,
    hints: [
      "¿Puede aprobarse una revisión con 90 % de cumplimiento?",
      "Sólo si el 10 % que falla no incluye puntos críticos.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: "4\nvalida_entradas SI SI\nconsultas_parametrizadas NO SI\ncomentarios_claros NO NO\nerrores_genericos SI SI\n",
        expectedStdout: "Cumplimiento: 50%\nNO APROBADO: consultas_parametrizadas\n",
        visible: true,
        description: "Un punto crítico falla",
      },
      {
        stdin: "3\na SI SI\nb SI NO\nc NO NO\n",
        expectedStdout: "Cumplimiento: 66%\nAPROBADO\n",
        visible: false,
        description: "Sólo falla un punto no crítico",
      },
      {
        stdin: "2\nx NO SI\ny NO SI\n",
        expectedStdout: "Cumplimiento: 0%\nNO APROBADO: x, y\n",
        visible: false,
        description: "Todo falla",
      },
    ],
  },
  {
    slug: "seg-buscar-secretos",
    title: "Buscador de secretos",
    description: "Recorre código fuente en busca de llaves y contraseñas que no deberían estar ahí.",
    prompt: `## Escaneo de secretos

Lee \`n\` y después \`n\` líneas de código. Para cada línea \`i\` (desde 1) aplica la **primera** regla que corresponda:

1. Contiene \`-----BEGIN\` → \`#<i> posible secreto (llave privada)\`
2. Contiene \`AKIA\` → \`#<i> posible secreto (llave de nube)\`
3. En minúsculas, contiene \`password=\` o \`pwd=\` → \`#<i> posible secreto (clave)\`

Al final: \`Revisadas: <n>, con secretos: <k>\`.`,
    starterCode: `using System;

class Program
{
    static string Tipo(string linea)
    {
        // TODO: regresa el tipo o null si no hay secreto
        return null;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int conSecretos = 0;
        for (int i = 1; i <= n; i++)
        {
            string linea = Console.ReadLine() ?? "";
            // TODO
        }
        Console.WriteLine("Revisadas: " + n + ", con secretos: " + conSecretos);
    }
}`,
    solutionCode: `using System;

class Program
{
    static string Tipo(string linea)
    {
        if (linea.Contains("-----BEGIN")) return "llave privada";
        if (linea.Contains("AKIA")) return "llave de nube";
        string minus = linea.ToLowerInvariant();
        if (minus.Contains("password=") || minus.Contains("pwd=")) return "clave";
        return null;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int conSecretos = 0;
        for (int i = 1; i <= n; i++)
        {
            string linea = Console.ReadLine() ?? "";
            string tipo = Tipo(linea);
            if (tipo != null)
            {
                Console.WriteLine("#" + i + " posible secreto (" + tipo + ")");
                conSecretos++;
            }
        }
        Console.WriteLine("Revisadas: " + n + ", con secretos: " + conSecretos);
    }
}`,
    hints: [
      "¿Qué valor puede regresar `Tipo` para decir \"no encontré nada\"?",
      "`null`, y en `Main` revisas `tipo != null`.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "4\nvar cs = \"Server=db;User=app;Password=Hola123\";\n// TODO limpiar\nconst string k = \"AKIAEXAMPLE123\";\n-----BEGIN PRIVATE KEY-----\n",
        expectedStdout:
          "#1 posible secreto (clave)\n#3 posible secreto (llave de nube)\n#4 posible secreto (llave privada)\nRevisadas: 4, con secretos: 3\n",
        visible: true,
        description: "Tres tipos de secreto",
      },
      {
        stdin: "2\nint total = 0;\nstring pwd=\"abc\";\n",
        expectedStdout: "#2 posible secreto (clave)\nRevisadas: 2, con secretos: 1\n",
        visible: false,
        description: "Abreviatura pwd",
      },
      {
        stdin: "1\nhola\n",
        expectedStdout: "Revisadas: 1, con secretos: 0\n",
        visible: false,
        description: "Sin secretos",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
