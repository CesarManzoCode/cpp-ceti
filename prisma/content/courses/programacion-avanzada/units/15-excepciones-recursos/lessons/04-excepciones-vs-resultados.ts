import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "excepciones-vs-resultados",
  title: "Excepciones o resultados",
  description:
    "Decide cuándo lanzar una excepción y cuándo devolver un resultado (patrón `Try…` u objeto `Resultado`) para errores esperados.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# No todo error es excepcional

Un alumno que teclea \`abc\` donde va su edad **no** es una sorpresa: es algo que pasa a diario. Para errores **esperados** conviene devolver el resultado:

- **Patrón \`Try…\`**: \`bool int.TryParse(texto, out valor)\` devuelve si funcionó y entrega el valor por \`out\`. No lanza.
- **Objeto resultado**: una clase \`Resultado\` con \`Exito\`, \`Valor\` y \`Error\`. El que llama **tiene** que revisarlo.

Reserva las **excepciones** para lo que no debería pasar y el código cercano no puede resolver: falta un archivo de configuración, se rompe un invariante, falla la red.

| Situación | Mejor opción |
| --- | --- |
| Validar lo que teclea el usuario | \`TryParse\` / \`Resultado\` |
| Un método recibe un argumento imposible | excepción |
| Buscar algo que puede no existir | \`TryGetValue\` / \`null\` / \`Resultado\` |`,
    },
    {
      type: "code_example",
      code: `using System;

class Resultado
{
    public bool Exito { get; private set; }
    public int Valor { get; private set; }
    public string Error { get; private set; }

    public static Resultado Ok(int valor)
    {
        return new Resultado { Exito = true, Valor = valor };
    }

    public static Resultado Falla(string error)
    {
        return new Resultado { Exito = false, Error = error };
    }
}

class Program
{
    static Resultado LeerEdad(string texto)
    {
        int edad;
        if (!int.TryParse(texto, out edad)) return Resultado.Falla("no es número");
        if (edad < 15 || edad > 99) return Resultado.Falla("fuera de rango");
        return Resultado.Ok(edad);
    }

    static void Main()
    {
        string[] entradas = { "17", "abc", "8" };
        foreach (string entrada in entradas)
        {
            Resultado r = LeerEdad(entrada);
            Console.WriteLine(r.Exito ? "OK " + r.Valor : "ERROR " + r.Error);
        }
    }
}`,
      explanation:
        "Ningún dato inválido lanza excepción: cada caso regresa un `Resultado` que `Main` revisa con un simple `if`.",
      runnable: true,
      expectedOutput: `OK 17
ERROR no es número
ERROR fuera de rango`,
    },
    {
      type: "quiz",
      question: "¿Cuál de estas situaciones justifica mejor lanzar una excepción?",
      options: [
        "El usuario escribió letras donde va su matrícula.",
        "Al iniciar, falta el archivo de configuración que el sistema siempre necesita.",
        "Una búsqueda de alumno no encontró coincidencias.",
        "El usuario dejó vacío un campo opcional.",
      ],
      correctIndex: 1,
      explanation:
        "Las demás son situaciones esperadas que se manejan con resultados; la configuración ausente es excepcional y el código local no puede arreglarla.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada herramienta con su comportamiento.",
      pairs: [
        { left: "int.Parse", right: "Lanza FormatException si el texto no es número" },
        { left: "int.TryParse", right: "Devuelve bool y entrega el valor por out" },
        { left: "Resultado.Falla(...)", right: "Error esperado convertido en dato" },
        { left: "throw", right: "Situación excepcional que no se puede ignorar" },
      ],
      explanation: "Elige según si el error es parte del flujo normal o no.",
    },
    {
      type: "fill_blank",
      prompt: "Convierte el texto sin lanzar excepciones.",
      template: `int cantidad;
if (int.{{0}}(texto, {{1}} cantidad))
    Console.WriteLine("Cantidad: " + cantidad);
else
    Console.WriteLine("Cantidad inválida");`,
      blanks: [{ answer: "TryParse" }, { answer: "out" }],
      explanation: "`TryParse` devuelve `false` en vez de lanzar, y `out` recibe el valor.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Validador de registros

Cada línea trae \`nombre edad semestre\`. Valida **sin lanzar excepciones**, con \`int.TryParse\` y una clase \`Resultado\` con métodos estáticos \`Ok(string nombre)\` y \`Falla(string motivo)\`.

Reglas, en este orden (se reporta el **primer** motivo que falle):

1. \`edad no numérica\`
2. \`edad fuera de rango\` (válida de 15 a 60)
3. \`semestre no numérico\`
4. \`semestre fuera de rango\` (válido de 1 a 8)

**Salida**: \`OK nombre\` o \`ERROR línea i: motivo\` (líneas desde 1) y al final \`Válidos: v, inválidos: w\`.

**Entrada**: línea 1 \`n\`; luego \`n\` registros.

\`\`\`
OK Ana
ERROR línea 2: edad no numérica
ERROR línea 3: edad fuera de rango
ERROR línea 4: semestre fuera de rango
Válidos: 1, inválidos: 3
\`\`\``,
        starterCode: `using System;

class Resultado
{
    public bool Exito { get; private set; }
    public string Nombre { get; private set; }
    public string Motivo { get; private set; }

    // TODO: Ok y Falla estáticos
}

class Program
{
    static Resultado Validar(string[] campos)
    {
        // TODO: TryParse y reglas en orden
        return null;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        // TODO
    }
}`,
        solutionCode: `using System;

class Resultado
{
    public bool Exito { get; private set; }
    public string Nombre { get; private set; }
    public string Motivo { get; private set; }

    public static Resultado Ok(string nombre)
    {
        return new Resultado { Exito = true, Nombre = nombre };
    }

    public static Resultado Falla(string motivo)
    {
        return new Resultado { Exito = false, Motivo = motivo };
    }
}

class Program
{
    static Resultado Validar(string[] campos)
    {
        int edad;
        if (!int.TryParse(campos[1], out edad)) return Resultado.Falla("edad no numérica");
        if (edad < 15 || edad > 60) return Resultado.Falla("edad fuera de rango");
        int semestre;
        if (!int.TryParse(campos[2], out semestre)) return Resultado.Falla("semestre no numérico");
        if (semestre < 1 || semestre > 8) return Resultado.Falla("semestre fuera de rango");
        return Resultado.Ok(campos[0]);
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int validos = 0;
        int invalidos = 0;
        for (int i = 1; i <= n; i++)
        {
            Resultado r = Validar(Console.ReadLine().Split(' '));
            if (r.Exito)
            {
                validos++;
                Console.WriteLine("OK " + r.Nombre);
            }
            else
            {
                invalidos++;
                Console.WriteLine("ERROR línea " + i + ": " + r.Motivo);
            }
        }
        Console.WriteLine("Válidos: " + validos + ", inválidos: " + invalidos);
    }
}`,
        hints: [
          "¿Qué devuelve `int.TryParse` cuando el texto no es número, y dónde queda el valor cuando sí lo es?",
          "Cada regla que falla hace `return Resultado.Falla(...)` de inmediato: así se reporta sólo el primer motivo.",
          "`Main` no necesita `try/catch`: sólo revisa `r.Exito`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "Resultado",
              properties: [{ name: "Exito", type: "bool" }],
              methods: [
                { name: "Ok", static: true, returnType: "Resultado" },
                { name: "Falla", static: true, returnType: "Resultado" },
              ],
            },
            { name: "Program", requiresConstructs: ["TryParse"] },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "4\nAna 17 3\nBeto x 2\nCaro 70 1\nDani 20 9\n",
            expectedStdout:
              "OK Ana\nERROR línea 2: edad no numérica\nERROR línea 3: edad fuera de rango\nERROR línea 4: semestre fuera de rango\nVálidos: 1, inválidos: 3\n",
            description: "Un válido y tres motivos",
          },
          {
            visible: false,
            stdin: "2\nEva 15 1\nFer 60 8\n",
            expectedStdout: "OK Eva\nOK Fer\nVálidos: 2, inválidos: 0\n",
            description: "Fronteras válidas",
          },
          {
            visible: false,
            stdin: "2\nGil 14 1\nHugo 30 b\n",
            expectedStdout: "ERROR línea 1: edad fuera de rango\nERROR línea 2: semestre no numérico\nVálidos: 0, inválidos: 2\n",
            description: "Frontera inferior y semestre no numérico",
          },
        ],
      },
    },
  ],
});
