import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "patron-observador",
  title: "El patrón Observador con interfaces",
  description:
    "Implementa a mano el patrón Observador (sujeto + observadores) para entender qué resuelven los eventos de C#.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Publicador y suscriptores

El patrón **Observador** resuelve un problema común: un objeto (el **sujeto**) cambia y varios objetos (los **observadores**) deben enterarse, **sin que el sujeto conozca sus clases concretas**.

Piezas:

- \`IObservador\`: contrato con un método, p. ej. \`Actualizar(dato)\`.
- **Sujeto**: guarda una \`List<IObservador>\`, permite \`Suscribir\` y, al cambiar, **notifica** recorriendo la lista.
- **Observadores concretos**: implementan \`IObservador\` y deciden qué hacer.

Los eventos de C# son este mismo patrón ya integrado en el lenguaje: la lista de suscriptores vive dentro del delegado. Escribirlo a mano una vez te deja ver la mecánica.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

interface IObservador
{
    void Actualizar(string noticia);
}

class Periodico
{
    private List<IObservador> suscriptores = new List<IObservador>();

    public void Suscribir(IObservador o) { suscriptores.Add(o); }

    public void Publicar(string noticia)
    {
        foreach (IObservador o in suscriptores)
        {
            o.Actualizar(noticia);
        }
    }
}

class Lector : IObservador
{
    private string nombre;
    public Lector(string nombre) { this.nombre = nombre; }

    public void Actualizar(string noticia)
    {
        Console.WriteLine(nombre + " leyó: " + noticia);
    }
}

class Program
{
    static void Main()
    {
        Periodico gaceta = new Periodico();
        gaceta.Suscribir(new Lector("Ana"));
        gaceta.Suscribir(new Lector("Beto"));
        gaceta.Publicar("Inscripciones abiertas");
    }
}`,
      explanation:
        "`Periodico` sólo conoce `IObservador`. Notifica en el orden de suscripción.",
      runnable: true,
      expectedOutput: `Ana leyó: Inscripciones abiertas
Beto leyó: Inscripciones abiertas`,
    },
    {
      type: "quiz",
      question:
        "¿Qué gana `Periodico` al guardar `List<IObservador>` en vez de `List<Lector>`?",
      options: [
        "Se ejecuta más rápido.",
        "Puede notificar a nuevos tipos de observador sin modificar `Periodico`.",
        "Evita tener que llamar a `Actualizar`.",
        "Garantiza que sólo haya un suscriptor.",
      ],
      correctIndex: 1,
      explanation:
        "Al depender de la interfaz, cualquier clase nueva que implemente `IObservador` puede suscribirse sin tocar el sujeto.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada rol del patrón con su pieza en el ejemplo.",
      pairs: [
        { left: "Sujeto", right: "Periodico" },
        { left: "Contrato del observador", right: "IObservador" },
        { left: "Observador concreto", right: "Lector" },
        { left: "Notificar", right: "foreach que llama a Actualizar" },
      ],
      explanation: "El sujeto no conoce clases concretas; sólo el contrato.",
    },
    {
      type: "fill_blank",
      prompt: "Haz que `Bitacora` pueda suscribirse al `Periodico`.",
      template: `class Bitacora : {{0}}
{
    public void {{1}}(string noticia)
    {
        Console.WriteLine("[LOG] " + noticia);
    }
}`,
      blanks: [{ answer: "IObservador" }, { answer: "Actualizar" }],
      explanation:
        "Basta con implementar la interfaz y su método; `Periodico` no cambia.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Estación meteorológica

Implementa el patrón Observador con interfaces (sin \`event\`):

- \`interface IObservador { void Actualizar(int temperatura); }\`
- \`Estacion\`: guarda una \`List<IObservador>\`, \`Suscribir(IObservador)\` y \`Medir(int)\`, que notifica a todos en orden.
- \`Pantalla\`: imprime \`Pantalla: t\`.
- \`Alarma\`: recibe un límite; imprime \`Alarma: t\` si \`t >= límite\`.
- \`Estadistica\`: cuenta lecturas y guarda la máxima; \`Resumen()\` devuelve \`Máxima: m, lecturas: n\`.

Suscribe en este orden: \`Pantalla\`, \`Alarma\`, \`Estadistica\`. Después de todas las mediciones imprime el resumen.

**Entrada**

- Línea 1: límite de la alarma.
- Línea 2: \`n\` (al menos 1).
- Línea 3: \`n\` temperaturas.

**Salida** (límite 30, lecturas \`25 31 30 18\`)

\`\`\`
Pantalla: 25
Pantalla: 31
Alarma: 31
Pantalla: 30
Alarma: 30
Pantalla: 18
Máxima: 31, lecturas: 4
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;

interface IObservador
{
    void Actualizar(int temperatura);
}

class Estacion
{
    // TODO: lista de observadores, Suscribir y Medir
}

// TODO: Pantalla, Alarma y Estadistica

class Program
{
    static void Main()
    {
        int limite = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        string[] lecturas = Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        // TODO
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

interface IObservador
{
    void Actualizar(int temperatura);
}

class Estacion
{
    private List<IObservador> observadores = new List<IObservador>();

    public void Suscribir(IObservador o) { observadores.Add(o); }

    public void Medir(int temperatura)
    {
        foreach (IObservador o in observadores)
        {
            o.Actualizar(temperatura);
        }
    }
}

class Pantalla : IObservador
{
    public void Actualizar(int temperatura)
    {
        Console.WriteLine("Pantalla: " + temperatura);
    }
}

class Alarma : IObservador
{
    private int limite;
    public Alarma(int limite) { this.limite = limite; }

    public void Actualizar(int temperatura)
    {
        if (temperatura >= limite) Console.WriteLine("Alarma: " + temperatura);
    }
}

class Estadistica : IObservador
{
    private int maxima = int.MinValue;
    private int lecturas = 0;

    public void Actualizar(int temperatura)
    {
        lecturas++;
        if (temperatura > maxima) maxima = temperatura;
    }

    public string Resumen()
    {
        return "Máxima: " + maxima + ", lecturas: " + lecturas;
    }
}

class Program
{
    static void Main()
    {
        int limite = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        string[] lecturas = Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);

        Estacion estacion = new Estacion();
        Estadistica estadistica = new Estadistica();
        estacion.Suscribir(new Pantalla());
        estacion.Suscribir(new Alarma(limite));
        estacion.Suscribir(estadistica);

        for (int i = 0; i < n; i++)
        {
            estacion.Medir(int.Parse(lecturas[i]));
        }
        Console.WriteLine(estadistica.Resumen());
    }
}`,
        hints: [
          "¿Qué tipo debe tener la lista de `Estacion` para aceptar pantallas, alarmas y estadísticas?",
          "Guarda la `Estadistica` en una variable antes de suscribirla: la necesitarás al final para pedir el resumen.",
          "Inicia la máxima con `int.MinValue` para que funcione con temperaturas negativas.",
        ],
        difficulty: "medium",
        xpReward: 32,
        structure: {
          classes: [
            { name: "IObservador", methods: [{ name: "Actualizar", paramCount: 1 }] },
            {
              name: "Estacion",
              stores: [{ type: "IObservador" }],
              methods: [
                { name: "Suscribir", paramCount: 1 },
                { name: "Medir", paramCount: 1 },
              ],
            },
            { name: "Pantalla", extends: "IObservador" },
            { name: "Alarma", extends: "IObservador", constructors: [{ paramCount: 1 }] },
            {
              name: "Estadistica",
              extends: "IObservador",
              methods: [{ name: "Resumen", returnType: "string" }],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "30\n4\n25 31 30 18\n",
            expectedStdout:
              "Pantalla: 25\nPantalla: 31\nAlarma: 31\nPantalla: 30\nAlarma: 30\nPantalla: 18\nMáxima: 31, lecturas: 4\n",
            description: "Alarma en el límite y arriba",
          },
          {
            visible: false,
            stdin: "50\n2\n-3 -7\n",
            expectedStdout: "Pantalla: -3\nPantalla: -7\nMáxima: -3, lecturas: 2\n",
            description: "Negativas sin alarma",
          },
          {
            visible: false,
            stdin: "10\n1\n10\n",
            expectedStdout: "Pantalla: 10\nAlarma: 10\nMáxima: 10, lecturas: 1\n",
            description: "Una sola lectura en el límite",
          },
        ],
      },
    },
  ],
});
