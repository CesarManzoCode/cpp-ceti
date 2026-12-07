import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "owasp-top10",
  title: "OWASP Top 10",
  description:
    "Clasifica hallazgos con las categorías del OWASP Top 10 para hablar el mismo idioma que la industria.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Los riesgos más frecuentes en aplicaciones web

El **OWASP Top 10** es una lista, actualizada cada pocos años, de las categorías de riesgo más comunes en aplicaciones web. La edición 2021 es:

1. **Control de acceso roto** (IDOR, escalada de privilegios)
2. **Fallas criptográficas** (MD5 para contraseñas, datos sin cifrar)
3. **Inyección** (SQL, comandos, XSS)
4. **Diseño inseguro**
5. **Configuración insegura** (modo debug en producción)
6. **Componentes vulnerables y desactualizados**
7. **Fallas de identificación y autenticación**
8. **Fallas de integridad de software y datos**
9. **Fallas de registro y monitoreo**
10. **SSRF** (el servidor hace peticiones a donde el atacante quiere)

La edición 2025 reordena la lista: el control de acceso sigue primero, la configuración insegura sube y aparecen las fallas en la **cadena de suministro** de software y el **manejo incorrecto de condiciones excepcionales**. Todo lo que viste en este curso cae en alguna categoría.`,
    },
    {
      type: "matching",
      prompt: "Relaciona cada hallazgo con su categoría.",
      pairs: [
        { left: "Cambiar el id de la URL para ver la boleta de otro", right: "Control de acceso roto" },
        { left: "Concatenar la entrada en una consulta SQL", right: "Inyección" },
        { left: "Guardar contraseñas con MD5 sin sal", right: "Fallas criptográficas" },
        { left: "Dejar el modo debug activo en producción", right: "Configuración insegura" },
        { left: "Usar una biblioteca con una vulnerabilidad publicada", right: "Componentes vulnerables" },
      ],
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static string Categoria(string hallazgo)
    {
        switch (hallazgo)
        {
            case "sql":
            case "xss":
                return "INYECCION";
            case "idor":
                return "CONTROL DE ACCESO";
            case "md5":
                return "FALLAS CRIPTOGRAFICAS";
            default:
                return "SIN CLASIFICAR";
        }
    }

    static void Main()
    {
        string[] hallazgos = { "xss", "idor", "captcha" };
        foreach (string h in hallazgos)
        {
            Console.WriteLine(h + " -> " + Categoria(h));
        }
    }
}`,
      explanation:
        "Dos `case` seguidos sin código comparten la misma rama: SQL y XSS son ambos inyección. Lo desconocido se marca para revisión manual.",
      runnable: true,
      expectedOutput: `xss -> INYECCION
idor -> CONTROL DE ACCESO
captcha -> SIN CLASIFICAR`,
    },
    {
      type: "quiz",
      question: "¿Qué categoría encabeza el OWASP Top 10 tanto en 2021 como en 2025?",
      options: [
        "Inyección",
        "Control de acceso roto",
        "Fallas criptográficas",
        "SSRF",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Fue la primera en ediciones anteriores, pero ya no.",
        "",
        "Está en la lista, pero no en primer lugar.",
        "Entró en 2021, en el lugar 10.",
      ],
      explanation: "Verificar quién puede hacer qué sigue siendo lo que más falla en aplicaciones reales.",
    },
    {
      type: "fill_blank",
      prompt: "Completa: dos casos comparten la misma rama, y lo que no se reconoce va al caso por defecto.",
      template: `switch (hallazgo)
{
    case "sql":
    case "{{0}}":
        return "INYECCION";
    {{1}}:
        return "SIN CLASIFICAR";
}`,
      blanks: [{ answer: "xss" }, { answer: "default" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Clasificar hallazgos de una auditoría

Lee \`n\` y después \`n\` hallazgos (palabras clave; normaliza con \`Trim()\` y \`ToLowerInvariant()\`):

| Hallazgo | Categoría |
| --- | --- |
| \`sql\`, \`xss\` | \`INYECCION\` |
| \`idor\` | \`CONTROL DE ACCESO\` |
| \`md5\` | \`FALLAS CRIPTOGRAFICAS\` |
| \`debug\` | \`CONFIGURACION INSEGURA\` |
| \`dependencia\` | \`COMPONENTES VULNERABLES\` |
| \`fuerza_bruta\` | \`FALLAS DE AUTENTICACION\` |
| \`sin_bitacora\` | \`FALLAS DE BITACORA Y MONITOREO\` |
| otro | \`SIN CLASIFICAR\` (no se cuenta) |

**Salida:** \`<hallazgo> -> <categoría>\` por línea y al final \`Mas frecuente: <categoría> (<k>)\`. En empate gana la categoría que apareció primero. Si no hubo ninguna clasificada: \`Mas frecuente: NINGUNA\`.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static string Categoria(string h)
    {
        // TODO: switch con las categorias
        return "SIN CLASIFICAR";
    }

    static void Main()
    {
        List<string> orden = new List<string>();
        Dictionary<string, int> cuenta = new Dictionary<string, int>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string h = Console.ReadLine().Trim().ToLowerInvariant();
            // TODO: imprime y cuenta
        }
        // TODO: la mas frecuente
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static string Categoria(string h)
    {
        switch (h)
        {
            case "sql":
            case "xss":
                return "INYECCION";
            case "idor":
                return "CONTROL DE ACCESO";
            case "md5":
                return "FALLAS CRIPTOGRAFICAS";
            case "debug":
                return "CONFIGURACION INSEGURA";
            case "dependencia":
                return "COMPONENTES VULNERABLES";
            case "fuerza_bruta":
                return "FALLAS DE AUTENTICACION";
            case "sin_bitacora":
                return "FALLAS DE BITACORA Y MONITOREO";
            default:
                return "SIN CLASIFICAR";
        }
    }

    static void Main()
    {
        List<string> orden = new List<string>();
        Dictionary<string, int> cuenta = new Dictionary<string, int>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string h = Console.ReadLine().Trim().ToLowerInvariant();
            string c = Categoria(h);
            Console.WriteLine(h + " -> " + c);
            if (c == "SIN CLASIFICAR") continue;
            if (!cuenta.ContainsKey(c))
            {
                cuenta[c] = 0;
                orden.Add(c);
            }
            cuenta[c]++;
        }

        string mejor = "";
        int max = 0;
        foreach (string c in orden)
        {
            if (cuenta[c] > max)
            {
                max = cuenta[c];
                mejor = c;
            }
        }
        if (max == 0) Console.WriteLine("Mas frecuente: NINGUNA");
        else Console.WriteLine("Mas frecuente: " + mejor + " (" + max + ")");
    }
}`,
        hints: [
          "¿Cómo recuerdas en qué orden aparecieron las categorías para desempatar?",
          "Una `List<string>` a la que agregas cada categoría la primera vez que la ves.",
          "Recorre esa lista con `>` estricto para elegir la más frecuente.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: "4\nsql\nidor\nxss\nmd5\n",
            expectedStdout:
              "sql -> INYECCION\nidor -> CONTROL DE ACCESO\nxss -> INYECCION\nmd5 -> FALLAS CRIPTOGRAFICAS\nMas frecuente: INYECCION (2)\n",
            visible: true,
            description: "SQL y XSS cuentan juntos",
          },
          {
            stdin: "3\ndebug\nIDOR\nidor\n",
            expectedStdout:
              "debug -> CONFIGURACION INSEGURA\nidor -> CONTROL DE ACCESO\nidor -> CONTROL DE ACCESO\nMas frecuente: CONTROL DE ACCESO (2)\n",
            visible: false,
            description: "Mayúsculas normalizadas",
          },
          {
            stdin: "2\nfuerza_bruta\nlorem\n",
            expectedStdout:
              "fuerza_bruta -> FALLAS DE AUTENTICACION\nlorem -> SIN CLASIFICAR\nMas frecuente: FALLAS DE AUTENTICACION (1)\n",
            visible: false,
            description: "Un hallazgo sin clasificar",
          },
          {
            stdin: "1\nlorem\n",
            expectedStdout: "lorem -> SIN CLASIFICAR\nMas frecuente: NINGUNA\n",
            visible: false,
            description: "Nada clasificado",
          },
        ],
      },
    },
  ],
});
