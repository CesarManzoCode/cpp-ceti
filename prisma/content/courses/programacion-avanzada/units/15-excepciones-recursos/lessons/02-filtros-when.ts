import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "filtros-when",
  title: "Filtros when y orden de los catch",
  description:
    "Atrapa una excepción sólo cuando se cumple una condición, ordena los `catch` de lo específico a lo general y relanza sin perder información.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Atrapar con condición

Un **filtro de excepción** agrega una condición al \`catch\`:

\`\`\`csharp
catch (ErrorDeRedException ex) when (ex.Codigo == 404)
\`\`\`

Si la condición es falsa, ese \`catch\` **no** atrapa y C# sigue buscando en los siguientes; si ninguno coincide, la excepción sube al método que llamó.

Reglas de orden:

1. Los \`catch\` se revisan **de arriba hacia abajo**: el primero que coincide gana.
2. Ve de lo **específico** a lo **general**. Poner \`catch (Exception)\` antes de uno más específico ni siquiera compila.
3. Dentro de un \`catch\`, \`throw;\` (sin nada) **relanza** la misma excepción conservando dónde ocurrió. Úsalo cuando sólo quieres registrar y dejar que otro la maneje.`,
    },
    {
      type: "code_example",
      code: `using System;

class ErrorDeRedException : Exception
{
    public int Codigo { get; private set; }

    public ErrorDeRedException(int codigo) : base("Error " + codigo)
    {
        Codigo = codigo;
    }
}

class Program
{
    static void Consultar(int codigo)
    {
        try
        {
            if (codigo != 200) throw new ErrorDeRedException(codigo);
            Console.WriteLine("200: OK");
        }
        catch (ErrorDeRedException ex) when (ex.Codigo == 404)
        {
            Console.WriteLine("404: recurso no encontrado");
        }
        catch (ErrorDeRedException ex) when (ex.Codigo >= 500)
        {
            Console.WriteLine(ex.Codigo + ": reintentar más tarde");
        }
        catch (ErrorDeRedException ex)
        {
            Console.WriteLine(ex.Codigo + ": error del cliente");
        }
    }

    static void Main()
    {
        Consultar(200);
        Consultar(404);
        Consultar(503);
        Consultar(401);
    }
}`,
      explanation:
        "Los tres `catch` atrapan el mismo tipo; el filtro decide cuál responde. 401 no cumple ningún filtro y cae en el `catch` sin condición.",
      runnable: true,
      expectedOutput: `200: OK
404: recurso no encontrado
503: reintentar más tarde
401: error del cliente`,
    },
    {
      type: "quiz",
      question:
        "Si ningún filtro `when` es verdadero y no hay un `catch` sin condición, ¿qué pasa con la excepción?",
      options: [
        "Se ignora y el programa continúa después del `try`.",
        "Sigue propagándose al método que llamó, como si no hubiera `catch`.",
        "Se atrapa en el primer `catch` aunque su filtro sea falso.",
        "El programa no compila.",
      ],
      correctIndex: 1,
      explanation:
        "Un filtro falso equivale a que ese `catch` no existe para esa excepción: sigue la búsqueda hacia arriba.",
    },
    {
      type: "fill_blank",
      prompt:
        "Atrapa `FormatException` sólo mientras queden intentos, y en el caso general registra el error y relánzalo sin perder su información.",
      template: `catch (FormatException) {{0}} (intentos < 3)
{
    Console.WriteLine("Formato inválido, intenta de nuevo");
}
catch (Exception)
{
    Console.WriteLine("Error irrecuperable");
    {{1}};
}`,
      blanks: [{ answer: "when" }, { answer: "throw" }],
      explanation:
        "`when` agrega la condición; `throw;` relanza la misma excepción.",
    },
    {
      type: "code_completion",
      prompt:
        "Ordena el `try` y sus `catch` para que el programa compile y cada error caiga en el bloque correcto.",
      lines: [
        "try { tarjeta.Pagar(monto); }",
        'catch (SaldoInsuficienteException ex) when (ex.Faltante < 10) { Console.WriteLine("Casi te alcanza"); }',
        'catch (SaldoInsuficienteException) { Console.WriteLine("Saldo insuficiente"); }',
        'catch (Exception) { Console.WriteLine("Otro error"); }',
      ],
      explanation:
        "El filtrado va antes del mismo tipo sin filtro, y `Exception` siempre al final: un `catch` general antes de uno específico no compila.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Cajero del plantel

Crea:

- \`SaldoInsuficienteException(int faltante)\` con propiedad \`Faltante\`.
- \`OperacionInvalidaException(string operacion)\` con mensaje \`operación desconocida OPERACION\`.
- \`Cajero\` con \`Saldo\` y \`Ejecutar(string operacion, string valorTexto)\`: **primero** convierte el valor con \`int.Parse\` (que lanza \`FormatException\` si no es número); después aplica \`DEPOSITO\` o \`RETIRO\` (si el retiro supera el saldo lanza \`SaldoInsuficienteException\` sin cambiar el saldo); cualquier otra operación lanza \`OperacionInvalidaException\`.

En \`Main\`, para cada línea \`i\` (desde 1), atrapa y muestra:

| Caso | Salida |
| --- | --- |
| \`FormatException\` | \`Línea i: formato inválido\` |
| saldo insuficiente con \`Faltante <= 50\` (usa \`when\`) | \`Línea i: faltan F, ¿usar sobregiro?\` |
| saldo insuficiente con faltante mayor | \`Línea i: fondos insuficientes\` |
| operación inválida | \`Línea i: \` + \`Message\` |

Al final: \`Saldo final: S\`.

**Entrada**: línea 1 saldo inicial; línea 2 \`n\`; luego \`n\` líneas \`OPERACION valor\`.`,
        starterCode: `using System;

// TODO: SaldoInsuficienteException y OperacionInvalidaException

class Cajero
{
    public int Saldo { get; private set; }

    public Cajero(int saldo) { Saldo = saldo; }

    public void Ejecutar(string operacion, string valorTexto)
    {
        int valor = int.Parse(valorTexto);
        // TODO
    }
}

class Program
{
    static void Main()
    {
        Cajero cajero = new Cajero(int.Parse(Console.ReadLine()));
        int n = int.Parse(Console.ReadLine());
        for (int i = 1; i <= n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            // TODO: try con varios catch, uno de ellos con when
        }
        Console.WriteLine("Saldo final: " + cajero.Saldo);
    }
}`,
        solutionCode: `using System;

class SaldoInsuficienteException : Exception
{
    public int Faltante { get; private set; }

    public SaldoInsuficienteException(int faltante) : base("Faltan " + faltante)
    {
        Faltante = faltante;
    }
}

class OperacionInvalidaException : Exception
{
    public OperacionInvalidaException(string operacion)
        : base("operación desconocida " + operacion)
    {
    }
}

class Cajero
{
    public int Saldo { get; private set; }

    public Cajero(int saldo) { Saldo = saldo; }

    public void Ejecutar(string operacion, string valorTexto)
    {
        int valor = int.Parse(valorTexto);
        if (operacion == "DEPOSITO")
        {
            Saldo += valor;
        }
        else if (operacion == "RETIRO")
        {
            if (valor > Saldo) throw new SaldoInsuficienteException(valor - Saldo);
            Saldo -= valor;
        }
        else
        {
            throw new OperacionInvalidaException(operacion);
        }
    }
}

class Program
{
    static void Main()
    {
        Cajero cajero = new Cajero(int.Parse(Console.ReadLine()));
        int n = int.Parse(Console.ReadLine());
        for (int i = 1; i <= n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            try
            {
                cajero.Ejecutar(partes[0], partes[1]);
            }
            catch (FormatException)
            {
                Console.WriteLine("Línea " + i + ": formato inválido");
            }
            catch (SaldoInsuficienteException ex) when (ex.Faltante <= 50)
            {
                Console.WriteLine("Línea " + i + ": faltan " + ex.Faltante + ", ¿usar sobregiro?");
            }
            catch (SaldoInsuficienteException)
            {
                Console.WriteLine("Línea " + i + ": fondos insuficientes");
            }
            catch (OperacionInvalidaException ex)
            {
                Console.WriteLine("Línea " + i + ": " + ex.Message);
            }
        }
        Console.WriteLine("Saldo final: " + cajero.Saldo);
    }
}`,
        hints: [
          "¿Cuál de los dos `catch` de `SaldoInsuficienteException` debe ir primero?",
          "El filtro va así: `catch (SaldoInsuficienteException ex) when (ex.Faltante <= 50)`.",
          "Como el número se convierte antes de mirar la operación, `TRANSFER x` es formato inválido, no operación desconocida.",
        ],
        difficulty: "medium",
        xpReward: 32,
        structure: {
          classes: [
            {
              name: "SaldoInsuficienteException",
              extends: "Exception",
              properties: [{ name: "Faltante", type: "int" }],
            },
            { name: "OperacionInvalidaException", extends: "Exception" },
            { name: "Cajero", methods: [{ name: "Ejecutar", paramCount: 2 }] },
            { name: "Program", requiresConstructs: ["when"] },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "100\n5\nRETIRO 30\nRETIRO 100\nDEPOSITO 2O\nRETIRO 500\nCONSULTA 1\n",
            expectedStdout:
              "Línea 2: faltan 30, ¿usar sobregiro?\nLínea 3: formato inválido\nLínea 4: fondos insuficientes\nLínea 5: operación desconocida CONSULTA\nSaldo final: 70\n",
            description: "Los cuatro tipos de error",
          },
          {
            visible: false,
            stdin: "0\n2\nDEPOSITO 50\nRETIRO 50\n",
            expectedStdout: "Saldo final: 0\n",
            description: "Sin errores",
          },
          {
            visible: false,
            stdin: "10\n3\nRETIRO 60\nRETIRO 61\nTRANSFER x\n",
            expectedStdout:
              "Línea 1: faltan 50, ¿usar sobregiro?\nLínea 2: fondos insuficientes\nLínea 3: formato inválido\nSaldo final: 10\n",
            description: "Frontera del filtro y formato antes que operación",
          },
        ],
      },
    },
  ],
});
