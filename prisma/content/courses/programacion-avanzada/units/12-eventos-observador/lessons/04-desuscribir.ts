import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "desuscribir",
  title: "Desuscribirse a tiempo",
  description:
    "Quita manejadores con `-=`, entiende por qué una lambda nueva no se puede quitar y mantén el orden de los suscriptores.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# \`-=\` necesita el mismo manejador

\`evento -= manejador;\` quita de la lista **el mismo** delegado que se suscribió. Dos delegados son iguales si apuntan al **mismo método del mismo objeto**:

- \`canal.Aviso -= alumno.Recibir;\` funciona: es el método \`Recibir\` del mismo \`alumno\`.
- \`canal.Aviso -= m => Console.WriteLine(m);\` **no** quita nada: esa lambda es un método nuevo, aunque se escriba igual.

Si vas a desuscribir una lambda, guárdala primero en una variable.

¿Por qué importa? El publicador guarda una referencia a cada suscriptor. Un objeto que nunca se desuscribe sigue recibiendo avisos y no puede liberarse de memoria mientras viva el publicador.`,
    },
    {
      type: "code_example",
      code: `using System;

class Alarma
{
    public event Action<string> Sono;

    public void Disparar(string motivo)
    {
        if (Sono != null) Sono(motivo);
    }
}

class Program
{
    static void Main()
    {
        Alarma alarma = new Alarma();
        Action<string> vigilante = m => Console.WriteLine("Vigilante: " + m);
        alarma.Sono += vigilante;
        alarma.Sono += m => Console.WriteLine("Prefectura: " + m);

        alarma.Disparar("humo en taller");
        alarma.Sono -= vigilante;
        alarma.Disparar("simulacro");

        alarma.Sono -= m => Console.WriteLine("Prefectura: " + m);
        alarma.Disparar("fin");
    }
}`,
      explanation:
        "`vigilante` se quita porque es el mismo delegado guardado. El último `-=` escribe una lambda nueva: no coincide con la suscrita, así que Prefectura sigue recibiendo.",
      runnable: true,
      expectedOutput: `Vigilante: humo en taller
Prefectura: humo en taller
Prefectura: simulacro
Prefectura: fin`,
    },
    {
      type: "quiz",
      question: "¿Por qué en el ejemplo se imprime `Prefectura: fin`?",
      options: [
        "Porque `-=` sólo funciona con métodos estáticos.",
        "Porque la lambda del `-=` es un delegado distinto al que se suscribió, así que no se quita nada.",
        "Porque los eventos no permiten desuscribirse.",
        "Porque `Disparar` vuelve a suscribir a todos.",
      ],
      correctIndex: 1,
      explanation:
        "Cada lambda escrita en el código es un método distinto. Para poder quitarla hay que guardar la referencia, como se hizo con `vigilante`.",
    },
    {
      type: "fill_blank",
      prompt:
        "Suscribe `mostrar`, mide una vez, quita el mismo manejador y vuelve a medir (la segunda medición ya no imprime).",
      template: `Action<int> mostrar = x => Console.WriteLine(x);
sensor.Lectura {{0}} mostrar;
sensor.Medir(5);
sensor.Lectura {{1}} {{2}};
sensor.Medir(6);`,
      blanks: [{ answer: "+=" }, { answer: "-=" }, { answer: "mostrar" }],
      explanation: "Se quita la misma referencia que se suscribió.",
    },
    {
      type: "code_completion",
      prompt:
        "Ordena las líneas para que la consola muestre únicamente `primero`.",
      lines: [
        "Action<string> aviso = m => Console.WriteLine(m);",
        "canal.Mensaje += aviso;",
        'canal.Enviar("primero");',
        "canal.Mensaje -= aviso;",
        'canal.Enviar("segundo");',
      ],
      explanation:
        "El manejador debe existir antes de suscribirse y quitarse entre los dos envíos.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Canal de avisos

Crea:

- \`Canal\` con \`public event Action<string> Aviso;\` y \`bool Publicar(string mensaje)\`: si no hay suscriptores devuelve \`false\`; si los hay, dispara el evento y devuelve \`true\`.
- \`Suscriptor\` con propiedad \`Nombre\` y método \`Recibir(string mensaje)\` que imprime \`Nombre <- mensaje\`.

\`Main\` procesa comandos y suscribe con el **método** \`Recibir\` (no con lambdas):

| Comando | Efecto |
| --- | --- |
| \`SUB nombre\` | crea el suscriptor y lo suscribe; si ya está suscrito, se ignora |
| \`UNSUB nombre\` | lo desuscribe; si no está suscrito, se ignora |
| \`PUB mensaje con espacios\` | publica; si nadie escucha, imprime \`(sin suscriptores)\` |

**Entrada**: línea 1 \`n\`; luego \`n\` comandos (el argumento es todo lo que sigue al primer espacio).

**Salida** (ejemplo)

\`\`\`
Ana <- Clase suspendida
Beto <- Clase suspendida
Beto <- Examen el lunes
(sin suscriptores)
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;

class Canal
{
    // TODO: evento Aviso y Publicar
}

class Suscriptor
{
    // TODO: Nombre y Recibir
}

class Program
{
    static void Main()
    {
        Canal canal = new Canal();
        Dictionary<string, Suscriptor> activos = new Dictionary<string, Suscriptor>();
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string linea = Console.ReadLine();
            int espacio = linea.IndexOf(' ');
            string comando = linea.Substring(0, espacio);
            string argumento = linea.Substring(espacio + 1);
            // TODO: SUB, UNSUB y PUB
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Canal
{
    public event Action<string> Aviso;

    public bool Publicar(string mensaje)
    {
        if (Aviso == null) return false;
        Aviso(mensaje);
        return true;
    }
}

class Suscriptor
{
    public string Nombre { get; private set; }

    public Suscriptor(string nombre) { Nombre = nombre; }

    public void Recibir(string mensaje)
    {
        Console.WriteLine(Nombre + " <- " + mensaje);
    }
}

class Program
{
    static void Main()
    {
        Canal canal = new Canal();
        Dictionary<string, Suscriptor> activos = new Dictionary<string, Suscriptor>();
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string linea = Console.ReadLine();
            int espacio = linea.IndexOf(' ');
            string comando = linea.Substring(0, espacio);
            string argumento = linea.Substring(espacio + 1);

            if (comando == "SUB" && !activos.ContainsKey(argumento))
            {
                Suscriptor s = new Suscriptor(argumento);
                activos[argumento] = s;
                canal.Aviso += s.Recibir;
            }
            else if (comando == "UNSUB" && activos.ContainsKey(argumento))
            {
                canal.Aviso -= activos[argumento].Recibir;
                activos.Remove(argumento);
            }
            else if (comando == "PUB")
            {
                if (!canal.Publicar(argumento)) Console.WriteLine("(sin suscriptores)");
            }
        }
    }
}`,
        hints: [
          "¿Qué necesitas conservar de cada suscriptor para poder quitarlo después con `-=`?",
          "Guarda cada `Suscriptor` en el diccionario `activos`; `canal.Aviso -= activos[nombre].Recibir;` quita el mismo método del mismo objeto.",
          "Cuando se quita el último manejador, el evento vuelve a ser `null`: así sabe `Publicar` que nadie escucha.",
        ],
        difficulty: "medium",
        xpReward: 32,
        structure: {
          classes: [
            {
              name: "Canal",
              methods: [{ name: "Publicar", paramCount: 1, returnType: "bool" }],
              requiresConstructs: ["event"],
            },
            {
              name: "Suscriptor",
              properties: [{ name: "Nombre", type: "string" }],
              methods: [{ name: "Recibir", paramCount: 1 }],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "7\nSUB Ana\nSUB Beto\nPUB Clase suspendida\nUNSUB Ana\nPUB Examen el lunes\nUNSUB Beto\nPUB Nadie escucha\n",
            expectedStdout:
              "Ana <- Clase suspendida\nBeto <- Clase suspendida\nBeto <- Examen el lunes\n(sin suscriptores)\n",
            description: "Suscribir, desuscribir y quedarse sin nadie",
          },
          {
            visible: false,
            stdin: "5\nPUB Hola\nSUB Caro\nSUB Caro\nPUB Aviso 1\nUNSUB Dan\n",
            expectedStdout: "(sin suscriptores)\nCaro <- Aviso 1\n",
            description: "SUB repetido y UNSUB inexistente se ignoran",
          },
          {
            visible: false,
            stdin: "6\nSUB A\nSUB B\nUNSUB A\nSUB A\nPUB orden\nUNSUB B\n",
            expectedStdout: "B <- orden\nA <- orden\n",
            description: "Al resuscribirse se va al final",
          },
        ],
      },
    },
  ],
});
