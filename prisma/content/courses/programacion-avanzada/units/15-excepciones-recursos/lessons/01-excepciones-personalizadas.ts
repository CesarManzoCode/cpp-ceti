import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "excepciones-personalizadas",
  title: "Excepciones personalizadas",
  description:
    "Crea tus propias clases de excepción con datos útiles y atrápalas por separado según el problema.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Un tipo por cada problema del dominio

\`throw new Exception("algo salió mal")\` obliga a quien atrapa a leer el texto para saber qué pasó. Una **excepción personalizada** nombra el problema y puede llevar datos:

\`\`\`csharp
class SaldoInsuficienteException : Exception
{
    public int Faltante { get; private set; }

    public SaldoInsuficienteException(int faltante)
        : base("Saldo insuficiente, faltan " + faltante)
    {
        Faltante = faltante;
    }
}
\`\`\`

Convenciones:

- hereda de \`Exception\` y su nombre termina en \`Exception\`;
- pasa el mensaje a la base con \`: base(mensaje)\`;
- agrega propiedades con lo que el que atrapa necesita para decidir.

Así un \`catch (SaldoInsuficienteException ex)\` atrapa **sólo** ese problema y puede usar \`ex.Faltante\`.`,
    },
    {
      type: "code_example",
      code: `using System;

class SaldoInsuficienteException : Exception
{
    public int Faltante { get; private set; }

    public SaldoInsuficienteException(int faltante)
        : base("Saldo insuficiente, faltan " + faltante)
    {
        Faltante = faltante;
    }
}

class Monedero
{
    public int Saldo { get; private set; }

    public Monedero(int saldo) { Saldo = saldo; }

    public void Pagar(int monto)
    {
        if (monto > Saldo) throw new SaldoInsuficienteException(monto - Saldo);
        Saldo -= monto;
    }
}

class Program
{
    static void Main()
    {
        Monedero tarjeta = new Monedero(30);
        try
        {
            tarjeta.Pagar(12);
            Console.WriteLine("Saldo: " + tarjeta.Saldo);
            tarjeta.Pagar(25);
            Console.WriteLine("No se imprime");
        }
        catch (SaldoInsuficienteException ex)
        {
            Console.WriteLine(ex.Message);
            Console.WriteLine("Recarga al menos " + ex.Faltante);
        }
    }
}`,
      explanation:
        "El segundo pago lanza la excepción antes de imprimir; el `catch` usa el mensaje que se pasó a `base` y el dato `Faltante` (25 - 18 = 7).",
      runnable: true,
      expectedOutput: `Saldo: 18
Saldo insuficiente, faltan 7
Recarga al menos 7`,
    },
    {
      type: "quiz",
      question:
        "¿Qué ventaja tiene lanzar `SaldoInsuficienteException` en vez de `new Exception(\"saldo insuficiente\")`?",
      options: [
        "Ninguna; sólo cambia el nombre.",
        "Se puede atrapar específicamente ese problema y llevar datos como `Faltante`.",
        "Hace que el programa no se detenga nunca.",
        "Evita tener que escribir `try`.",
      ],
      correctIndex: 1,
      explanation:
        "El tipo permite un `catch` específico y las propiedades dan al manejador la información que necesita sin analizar textos.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la excepción `CupoLlenoException` y lánzala para el grupo 3B.",
      template: `class CupoLlenoException : {{0}}
{
    public CupoLlenoException(string grupo)
        : {{1}}("El grupo " + grupo + " está lleno")
    {
    }
}

// donde se detecta el problema:
{{2}} new CupoLlenoException("3B");`,
      blanks: [{ answer: "Exception" }, { answer: "base" }, { answer: "throw" }],
      explanation:
        "Hereda de `Exception`, pasa el mensaje a `base` y se lanza con `throw`.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Inscripción con cupo

Crea dos excepciones:

- \`AlumnoDuplicadoException(string alumno)\` con mensaje \`alumno ya está inscrito\`.
- \`CupoLlenoException(string grupo, string alumno)\` con mensaje \`Cupo lleno en grupo: alumno queda en espera\` y propiedad \`Grupo\`.

La clase \`Grupo\` (constructor con clave y cupo) tiene \`Inscribir(string alumno)\`: primero revisa si ya está inscrito (lanza \`AlumnoDuplicadoException\`), luego si no hay lugar (lanza \`CupoLlenoException\`); si todo está bien, lo agrega. También expone \`Inscritos\` (cuántos hay).

En \`Main\` atrapa **cada excepción en su propio \`catch\`** e imprime su \`Message\`. Si la inscripción funciona, imprime \`Inscrito: alumno\`. Al final: \`Inscritos: k/cupo\`.

**Entrada**: línea 1 \`clave cupo\`; línea 2 \`n\`; luego \`n\` nombres.

**Salida** (ejemplo)

\`\`\`
Inscrito: Ana
Inscrito: Beto
Ana ya está inscrito
Cupo lleno en 3B: Caro queda en espera
Inscritos: 2/2
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;

// TODO: AlumnoDuplicadoException y CupoLlenoException

class Grupo
{
    private List<string> alumnos = new List<string>();
    // TODO: clave, cupo, constructor, Inscritos e Inscribir
}

class Program
{
    static void Main()
    {
        string[] cabecera = Console.ReadLine().Split(' ');
        int n = int.Parse(Console.ReadLine());
        // TODO
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class AlumnoDuplicadoException : Exception
{
    public AlumnoDuplicadoException(string alumno)
        : base(alumno + " ya está inscrito")
    {
    }
}

class CupoLlenoException : Exception
{
    public string Grupo { get; private set; }

    public CupoLlenoException(string grupo, string alumno)
        : base("Cupo lleno en " + grupo + ": " + alumno + " queda en espera")
    {
        Grupo = grupo;
    }
}

class Grupo
{
    private List<string> alumnos = new List<string>();
    private string clave;
    private int cupo;

    public Grupo(string clave, int cupo)
    {
        this.clave = clave;
        this.cupo = cupo;
    }

    public int Inscritos { get { return alumnos.Count; } }

    public void Inscribir(string alumno)
    {
        if (alumnos.Contains(alumno)) throw new AlumnoDuplicadoException(alumno);
        if (alumnos.Count >= cupo) throw new CupoLlenoException(clave, alumno);
        alumnos.Add(alumno);
    }
}

class Program
{
    static void Main()
    {
        string[] cabecera = Console.ReadLine().Split(' ');
        int cupo = int.Parse(cabecera[1]);
        Grupo grupo = new Grupo(cabecera[0], cupo);
        int n = int.Parse(Console.ReadLine());

        for (int i = 0; i < n; i++)
        {
            string alumno = Console.ReadLine().Trim();
            try
            {
                grupo.Inscribir(alumno);
                Console.WriteLine("Inscrito: " + alumno);
            }
            catch (AlumnoDuplicadoException ex)
            {
                Console.WriteLine(ex.Message);
            }
            catch (CupoLlenoException ex)
            {
                Console.WriteLine(ex.Message);
            }
        }
        Console.WriteLine("Inscritos: " + grupo.Inscritos + "/" + cupo);
    }
}`,
        hints: [
          "¿En qué orden deben revisarse las dos reglas para que un repetido no se reporte como cupo lleno?",
          "Cada excepción arma su mensaje en `: base(...)`; `Main` sólo imprime `ex.Message`.",
          "Si `Inscribir` lanza, la línea `Inscrito: ...` no se ejecuta: el control salta al `catch`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "AlumnoDuplicadoException",
              extends: "Exception",
              constructors: [{ paramCount: 1, callsBase: true }],
            },
            {
              name: "CupoLlenoException",
              extends: "Exception",
              constructors: [{ paramCount: 2, callsBase: true }],
              properties: [{ name: "Grupo", type: "string" }],
            },
            {
              name: "Grupo",
              constructors: [{ paramCount: 2 }],
              methods: [{ name: "Inscribir", paramCount: 1 }],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "3B 2\n4\nAna\nBeto\nAna\nCaro\n",
            expectedStdout:
              "Inscrito: Ana\nInscrito: Beto\nAna ya está inscrito\nCupo lleno en 3B: Caro queda en espera\nInscritos: 2/2\n",
            description: "Duplicado y cupo lleno",
          },
          {
            visible: false,
            stdin: "5A 3\n2\nEva\nFer\n",
            expectedStdout: "Inscrito: Eva\nInscrito: Fer\nInscritos: 2/3\n",
            description: "Sin errores",
          },
          {
            visible: false,
            stdin: "1C 1\n3\nGil\nHugo\nGil\n",
            expectedStdout:
              "Inscrito: Gil\nCupo lleno en 1C: Hugo queda en espera\nGil ya está inscrito\nInscritos: 1/1\n",
            description: "El duplicado se revisa antes que el cupo",
          },
        ],
      },
    },
  ],
});
