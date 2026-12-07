import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "de-delegado-a-evento",
  title: "De delegado a evento",
  description:
    "Declara un `event`, suscribe manejadores con `+=` y dispara el evento sólo desde la clase que lo publica.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Un delegado con candado

Un **evento** es un delegado protegido. Lo declara la clase que **publica** algo:

\`\`\`csharp
class Boton
{
    public event Action Presionado;
}
\`\`\`

Desde fuera de \`Boton\` sólo se permite:

- \`boton.Presionado += Manejador;\` (suscribirse)
- \`boton.Presionado -= Manejador;\` (desuscribirse)

**Disparar** el evento (\`Presionado()\`) o reemplazarlo con \`=\` sólo se puede **dentro** de \`Boton\`. Así nadie más puede "presionar" el botón ni borrar a los otros suscriptores.

Si nadie se ha suscrito, el evento vale \`null\`: revisa antes de invocarlo.`,
    },
    {
      type: "code_example",
      code: `using System;

class Boton
{
    public event Action Presionado;

    public void Presionar()
    {
        Console.WriteLine("Clic");
        if (Presionado != null)
        {
            Presionado();
        }
    }
}

class Program
{
    static void Main()
    {
        Boton boton = new Boton();
        boton.Presionar();

        boton.Presionado += () => Console.WriteLine("Guardando...");
        boton.Presionado += () => Console.WriteLine("Listo");
        boton.Presionar();
    }
}`,
      explanation:
        "El primer clic no tiene suscriptores, así que sólo imprime `Clic`. En el segundo, los manejadores se ejecutan en el orden en que se suscribieron.",
      runnable: true,
      expectedOutput: `Clic
Clic
Guardando...
Listo`,
    },
    {
      type: "quiz",
      question:
        "Desde `Main`, ¿cuál de estas líneas NO compila si `Presionado` es un `event` de `Boton`?",
      options: [
        "`boton.Presionado += Avisar;`",
        "`boton.Presionado -= Avisar;`",
        "`boton.Presionado();`",
        "`boton.Presionar();`",
      ],
      correctIndex: 2,
      feedbackPerOption: [
        "Suscribirse desde fuera es justo lo que un evento permite.",
        "Desuscribirse también está permitido desde fuera.",
        "",
        "`Presionar` es un método público normal; él dispara el evento por dentro.",
      ],
      explanation:
        "Sólo la clase que declara el evento puede invocarlo. Desde fuera únicamente se usa `+=` y `-=`.",
    },
    {
      type: "fill_blank",
      prompt:
        "Declara el evento `Lectura`, dispáralo con el valor medido y suscribe una lambda desde fuera.",
      template: `class Sensor
{
    public {{0}} Action<int> Lectura;

    public void Medir(int valor)
    {
        if (Lectura != null) Lectura({{1}});
    }
}

// en Main:
sensor.Lectura {{2}} v => Console.WriteLine("Valor: " + v);`,
      blanks: [{ answer: "event" }, { answer: "valor" }, { answer: "+=" }],
      explanation:
        "`event` protege el delegado; dentro de la clase se invoca con el dato; desde fuera se suscribe con `+=`.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Termostato del laboratorio

Crea la clase \`Termostato\` con:

- \`public event Action<int> TemperaturaAlta;\`
- un constructor que recibe el **límite**;
- \`Registrar(int temperatura)\`: dispara el evento sólo si \`temperatura > límite\` (estrictamente mayor).

En \`Main\` suscribe **dos** manejadores: uno que imprime \`ALERTA: t\` y otro que cuenta las alertas. Al final imprime \`Alertas: k de n\`.

**Entrada**

- Línea 1: límite.
- Línea 2: \`n\`.
- Línea 3: \`n\` temperaturas separadas por espacio.

**Salida** (límite 30, lecturas \`28 31 30 35 12\`)

\`\`\`
ALERTA: 31
ALERTA: 35
Alertas: 2 de 5
\`\`\``,
        starterCode: `using System;

class Termostato
{
    // TODO: campo límite, evento TemperaturaAlta, constructor y Registrar
}

class Program
{
    static void Main()
    {
        int limite = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        string[] lecturas = Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);

        // TODO: crea el termostato, suscribe dos manejadores y registra las lecturas
    }
}`,
        solutionCode: `using System;

class Termostato
{
    private int limite;
    public event Action<int> TemperaturaAlta;

    public Termostato(int limite)
    {
        this.limite = limite;
    }

    public void Registrar(int temperatura)
    {
        if (temperatura > limite && TemperaturaAlta != null)
        {
            TemperaturaAlta(temperatura);
        }
    }
}

class Program
{
    static void Main()
    {
        int limite = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        string[] lecturas = Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);

        Termostato termostato = new Termostato(limite);
        int alertas = 0;
        termostato.TemperaturaAlta += t => Console.WriteLine("ALERTA: " + t);
        termostato.TemperaturaAlta += t => alertas++;

        for (int i = 0; i < n; i++)
        {
            termostato.Registrar(int.Parse(lecturas[i]));
        }
        Console.WriteLine("Alertas: " + alertas + " de " + n);
    }
}`,
        hints: [
          "¿Quién debe decidir si la temperatura es alta: `Main` o el `Termostato`?",
          "El contador puede ser una variable local de `Main` capturada por la lambda: `t => alertas++`.",
          "Antes de invocar `TemperaturaAlta(temperatura)` revisa que no sea `null`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        structure: {
          classes: [
            {
              name: "Termostato",
              constructors: [{ paramCount: 1 }],
              methods: [{ name: "Registrar", paramCount: 1 }],
              requiresConstructs: ["event"],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "30\n5\n28 31 30 35 12\n",
            expectedStdout: "ALERTA: 31\nALERTA: 35\nAlertas: 2 de 5\n",
            description: "El límite exacto no alerta",
          },
          {
            visible: false,
            stdin: "40\n3\n10 20 30\n",
            expectedStdout: "Alertas: 0 de 3\n",
            description: "Sin alertas",
          },
          {
            visible: false,
            stdin: "-5\n4\n-6 -5 -4 0\n",
            expectedStdout: "ALERTA: -4\nALERTA: 0\nAlertas: 2 de 4\n",
            description: "Límite negativo",
          },
        ],
      },
    },
  ],
});
