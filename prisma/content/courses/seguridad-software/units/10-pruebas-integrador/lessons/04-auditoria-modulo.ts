import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "auditoria-modulo",
  title: "Integrador: auditar y corregir un módulo",
  description:
    "Audita el módulo de calificaciones, encuentra sus vulnerabilidades y corrígelas aplicando todo lo del curso.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# El módulo de calificaciones

Te entregan este módulo para auditarlo antes de liberarlo. Tiene tres operaciones:

- \`Ver(actor, alumno)\`: muestra la calificación.
- \`Capturar(actor, alumno, valor)\`: registra una calificación.
- \`Comentar(actor, texto)\`: publica un comentario en HTML.

La versión actual **no revisa nada**: cualquiera ve cualquier calificación (IDOR), un alumno puede capturar su propio 100 (autorización), \`int.Parse\` truena con \`abc\` (validación) y el comentario se publica sin codificar (XSS).

Tu auditoría produce una lista de hallazgos; tu corrección los cierra y **cuenta los eventos de seguridad** (cada acceso denegado), para que la bitácora muestre los intentos.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, string> roles = new Dictionary<string, string>();
        roles["ana"] = "alumno";
        roles["profe"] = "docente";

        string[] hallazgos = {
            "Ver: sin control de acceso (IDOR)",
            "Capturar: cualquier rol puede escribir",
            "Capturar: int.Parse sin validar rango",
            "Comentar: HTML sin codificar (XSS)"
        };

        Console.WriteLine("Usuarios auditados: " + roles.Count);
        for (int i = 0; i < hallazgos.Length; i++)
        {
            Console.WriteLine("H" + (i + 1) + " " + hallazgos[i]);
        }
    }
}`,
      explanation:
        "Una auditoría produce hallazgos concretos y numerados: dónde está el problema y de qué tipo es. Así cada corrección se puede verificar contra su hallazgo.",
      runnable: true,
      expectedOutput: `Usuarios auditados: 2
H1 Ver: sin control de acceso (IDOR)
H2 Capturar: cualquier rol puede escribir
H3 Capturar: int.Parse sin validar rango
H4 Comentar: HTML sin codificar (XSS)`,
    },
    {
      type: "matching",
      prompt: "Relaciona cada hallazgo con su corrección.",
      pairs: [
        { left: "Un alumno ve la calificación de otro", right: "Verificar dueño o rol docente/admin" },
        { left: "Un alumno captura su propia calificación", right: "Sólo el rol docente puede capturar" },
        { left: "`abc` como calificación tumba el programa", right: "int.TryParse y rango 0 a 100" },
        { left: "El comentario ejecuta un script", right: "Codificar HTML antes de publicar" },
      ],
    },
    {
      type: "quiz",
      question: "Un usuario que **no existe** pide ver una calificación. ¿Qué debe hacer el módulo?",
      options: [
        "Mostrarla: si llegó hasta aquí, ya pasó el inicio de sesión",
        "Denegar y registrar el evento de seguridad",
        "Lanzar una excepción con el detalle del diccionario",
        "Crearle una cuenta de alumno automáticamente",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Nunca supongas que una capa anterior ya validó: defensa en profundidad.",
        "",
        "Una excepción con detalles internos filtra información.",
        "Crear cuentas sin control es otro hueco.",
      ],
      explanation:
        "Negar por defecto ante un actor desconocido, y dejar rastro en la bitácora, es la respuesta segura.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa `Denegar`: incrementa el contador `EventosSeguridad` y regresa el texto `DENEGADO`.",
      template: `private string Denegar()
{
    {{0}}++;
    return "{{1}}";
}`,
      blanks: [{ answer: "EventosSeguridad" }, { answer: "DENEGADO" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Corrige el módulo de calificaciones

Completa la clase \`Modulo\`. \`Denegar()\` suma 1 a \`EventosSeguridad\` y regresa \`DENEGADO\`.

- \`Ver(actor, alumno)\`: actor desconocido → \`Denegar()\`; alumno sin calificación → \`NO EXISTE\`; si \`actor\` no es el mismo alumno y su rol no es \`docente\` ni \`admin\` → \`Denegar()\`; si no → \`<alumno>: <calificacion>\`.
- \`Capturar(actor, alumno, valorTexto)\`: actor desconocido o con rol distinto de \`docente\` → \`Denegar()\`; alumno sin calificación → \`NO EXISTE\`; valor que no es entero o fuera de 0..100 → \`INVALIDO\`; si no, guarda y regresa \`GUARDADO\`.
- \`Comentar(actor, texto)\`: actor desconocido → \`Denegar()\`; si no → \`<p>\` + texto codificado (\`&\` \`<\` \`>\` \`"\` \`'\`) + \`</p>\`.

**Entrada:** \`n\` usuarios \`nombre rol\`; \`m\` calificaciones \`alumno valor\`; \`q\` comandos: \`VER actor alumno\`, \`CAPTURAR actor alumno valor\` o \`COMENTAR actor texto\` (el texto puede tener espacios).

**Salida:** el resultado de cada comando en su propia línea y al final \`Eventos de seguridad: <k>\`.`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Text;

class Modulo
{
    private Dictionary<string, string> roles = new Dictionary<string, string>();
    private Dictionary<string, int> calificaciones = new Dictionary<string, int>();

    public int EventosSeguridad { get; private set; }

    public void AgregarUsuario(string nombre, string rol)
    {
        roles[nombre] = rol;
    }

    public void AgregarCalificacion(string alumno, int valor)
    {
        calificaciones[alumno] = valor;
    }

    private string Denegar()
    {
        // TODO: cuenta el evento
        return "DENEGADO";
    }

    // VULNERABLE: cualquiera ve cualquier calificacion
    public string Ver(string actor, string alumno)
    {
        return alumno + ": " + calificaciones[alumno];
    }

    // VULNERABLE: sin control de rol y con int.Parse
    public string Capturar(string actor, string alumno, string valorTexto)
    {
        calificaciones[alumno] = int.Parse(valorTexto);
        return "GUARDADO";
    }

    // VULNERABLE: publica HTML sin codificar
    public string Comentar(string actor, string texto)
    {
        return "<p>" + texto + "</p>";
    }
}

class Program
{
    static void Main()
    {
        Modulo modulo = new Modulo();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            modulo.AgregarUsuario(p[0], p[1]);
        }
        int m = int.Parse(Console.ReadLine());
        for (int k = 0; k < m; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            modulo.AgregarCalificacion(p[0], int.Parse(p[1]));
        }
        int q = int.Parse(Console.ReadLine());
        for (int k = 0; k < q; k++)
        {
            string[] c = Console.ReadLine().Split(new char[] { ' ' }, 3);
            if (c[0] == "VER")
            {
                Console.WriteLine(modulo.Ver(c[1], c[2]));
            }
            else if (c[0] == "CAPTURAR")
            {
                string[] r = c[2].Split(' ');
                Console.WriteLine(modulo.Capturar(c[1], r[0], r[1]));
            }
            else if (c[0] == "COMENTAR")
            {
                Console.WriteLine(modulo.Comentar(c[1], c[2]));
            }
        }
        Console.WriteLine("Eventos de seguridad: " + modulo.EventosSeguridad);
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Text;

class Modulo
{
    private Dictionary<string, string> roles = new Dictionary<string, string>();
    private Dictionary<string, int> calificaciones = new Dictionary<string, int>();

    public int EventosSeguridad { get; private set; }

    public void AgregarUsuario(string nombre, string rol)
    {
        roles[nombre] = rol;
    }

    public void AgregarCalificacion(string alumno, int valor)
    {
        calificaciones[alumno] = valor;
    }

    private string Denegar()
    {
        EventosSeguridad++;
        return "DENEGADO";
    }

    public string Ver(string actor, string alumno)
    {
        if (!roles.ContainsKey(actor)) return Denegar();
        if (!calificaciones.ContainsKey(alumno)) return "NO EXISTE";
        string rol = roles[actor];
        if (actor != alumno && rol != "docente" && rol != "admin") return Denegar();
        return alumno + ": " + calificaciones[alumno];
    }

    public string Capturar(string actor, string alumno, string valorTexto)
    {
        if (!roles.ContainsKey(actor) || roles[actor] != "docente") return Denegar();
        if (!calificaciones.ContainsKey(alumno)) return "NO EXISTE";
        int valor;
        if (!int.TryParse(valorTexto, out valor) || valor < 0 || valor > 100) return "INVALIDO";
        calificaciones[alumno] = valor;
        return "GUARDADO";
    }

    public string Comentar(string actor, string texto)
    {
        if (!roles.ContainsKey(actor)) return Denegar();
        return "<p>" + Codificar(texto) + "</p>";
    }

    private static string Codificar(string s)
    {
        StringBuilder sb = new StringBuilder();
        foreach (char c in s)
        {
            if (c == '&') sb.Append("&amp;");
            else if (c == '<') sb.Append("&lt;");
            else if (c == '>') sb.Append("&gt;");
            else if (c == '"') sb.Append("&quot;");
            else if (c == '\\'') sb.Append("&#39;");
            else sb.Append(c);
        }
        return sb.ToString();
    }
}

class Program
{
    static void Main()
    {
        Modulo modulo = new Modulo();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            modulo.AgregarUsuario(p[0], p[1]);
        }
        int m = int.Parse(Console.ReadLine());
        for (int k = 0; k < m; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            modulo.AgregarCalificacion(p[0], int.Parse(p[1]));
        }
        int q = int.Parse(Console.ReadLine());
        for (int k = 0; k < q; k++)
        {
            string[] c = Console.ReadLine().Split(new char[] { ' ' }, 3);
            if (c[0] == "VER")
            {
                Console.WriteLine(modulo.Ver(c[1], c[2]));
            }
            else if (c[0] == "CAPTURAR")
            {
                string[] r = c[2].Split(' ');
                Console.WriteLine(modulo.Capturar(c[1], r[0], r[1]));
            }
            else if (c[0] == "COMENTAR")
            {
                Console.WriteLine(modulo.Comentar(c[1], c[2]));
            }
        }
        Console.WriteLine("Eventos de seguridad: " + modulo.EventosSeguridad);
    }
}`,
        hints: [
          "¿Qué debe revisar cada operación antes de tocar los datos?",
          "Primero quién es el actor y si su rol puede hacer eso; después si el dato existe; al final si el valor es válido.",
          "Reutiliza el codificador carácter por carácter de la lección anterior en `Comentar`.",
        ],
        difficulty: "hard",
        xpReward: 35,
        structure: {
          classes: [
            {
              name: "Modulo",
              methods: [
                { name: "Ver", returnType: "string", paramCount: 2 },
                { name: "Capturar", returnType: "string", paramCount: 3 },
                { name: "Comentar", returnType: "string", paramCount: 2 },
              ],
            },
          ],
        },
        testCases: [
          {
            stdin:
              "3\nana alumno\nluis alumno\nprofe docente\n2\nana 90\nluis 75\n5\nVER ana ana\nVER ana luis\nCAPTURAR ana ana 100\nCAPTURAR profe luis 80\nCOMENTAR luis <b>hola</b>\n",
            expectedStdout:
              "ana: 90\nDENEGADO\nDENEGADO\nGUARDADO\n<p>&lt;b&gt;hola&lt;/b&gt;</p>\nEventos de seguridad: 2\n",
            visible: true,
            description: "IDOR, autocaptura y XSS",
          },
          {
            stdin: "2\neva alumno\njefa admin\n1\neva 60\n4\nVER jefa eva\nCAPTURAR jefa eva 100\nVER intruso eva\nVER eva beto\n",
            expectedStdout: "eva: 60\nDENEGADO\nDENEGADO\nNO EXISTE\nEventos de seguridad: 2\n",
            visible: false,
            description: "Admin no captura, actor desconocido y alumno inexistente",
          },
          {
            stdin: "1\nprofe docente\n1\nana 50\n4\nCAPTURAR profe ana 101\nCAPTURAR profe ana abc\nCAPTURAR profe ana 0\nVER profe ana\n",
            expectedStdout: "INVALIDO\nINVALIDO\nGUARDADO\nana: 0\nEventos de seguridad: 0\n",
            visible: false,
            description: "Valores fuera de rango, texto y borde 0",
          },
        ],
      },
    },
  ],
});
