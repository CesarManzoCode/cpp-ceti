import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "factory-method",
  title: "Factory Method",
  description:
    "Deja que las subclases decidan qué objeto concreto crear, mientras el algoritmo trabaja sólo con la abstracción.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Que la subclase decida qué crear

Si un método hace \`new Correo()\` dentro de su lógica, queda casado con \`Correo\`. **Factory Method** separa *usar* de *crear*:

- Una clase **creadora abstracta** declara un método fábrica: \`protected abstract INotificacion CrearNotificacion();\`
- Su lógica (\`Avisar\`) usa el producto **sólo a través de la interfaz**.
- Cada **creadora concreta** sobrescribe el método fábrica y decide la clase real: \`AvisadorCorreo\` crea \`Correo\`, \`AvisadorSms\` crea \`Sms\`.

Agregar WhatsApp significa crear \`Whatsapp\` y \`AvisadorWhatsapp\`; \`Avisar\` no se toca.

| Rol | En el ejemplo |
| --- | --- |
| Producto | \`INotificacion\` |
| Producto concreto | \`Correo\`, \`Sms\` |
| Creador | \`Avisador\` |
| Creador concreto | \`AvisadorCorreo\`, \`AvisadorSms\` |`,
    },
    {
      type: "code_example",
      code: `using System;

interface INotificacion
{
    string Enviar(string mensaje);
}

class Correo : INotificacion
{
    public string Enviar(string mensaje) { return "Correo: " + mensaje; }
}

class Sms : INotificacion
{
    public string Enviar(string mensaje) { return "SMS: " + mensaje.ToUpperInvariant(); }
}

abstract class Avisador
{
    protected abstract INotificacion CrearNotificacion();

    public void Avisar(string mensaje)
    {
        INotificacion canal = CrearNotificacion();
        Console.WriteLine(canal.Enviar(mensaje));
    }
}

class AvisadorCorreo : Avisador
{
    protected override INotificacion CrearNotificacion() { return new Correo(); }
}

class AvisadorSms : Avisador
{
    protected override INotificacion CrearNotificacion() { return new Sms(); }
}

class Program
{
    static void Main()
    {
        Avisador[] avisadores = { new AvisadorCorreo(), new AvisadorSms() };
        foreach (Avisador avisador in avisadores)
        {
            avisador.Avisar("Junta a las 10");
        }
    }
}`,
      explanation:
        "`Avisar` es el mismo para ambos; lo único que cambia es qué objeto devuelve `CrearNotificacion` en cada subclase.",
      runnable: true,
      expectedOutput: `Correo: Junta a las 10
SMS: JUNTA A LAS 10`,
    },
    {
      type: "quiz",
      question: "En Factory Method, ¿quién decide qué clase concreta se instancia?",
      options: [
        "El método `Main`, con un `if` por tipo.",
        "La subclase creadora, al sobrescribir el método fábrica.",
        "La interfaz `INotificacion`.",
        "El método `Avisar` de la clase base.",
      ],
      correctIndex: 1,
      explanation:
        "La base define CUÁNDO se crea el producto; cada subclase decide CUÁL.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa una fábrica de figuras: la base declara el método sin implementarlo y la subclase lo redefine creando un `Circulo`.",
      template: `abstract class Fabrica
{
    public {{0}} IFigura Crear();
}

class FabricaCirculo : Fabrica
{
    public {{1}} IFigura Crear() { return {{2}} Circulo(); }
}`,
      blanks: [{ answer: "abstract" }, { answer: "override" }, { answer: "new" }],
      explanation:
        "`abstract` obliga a las subclases a implementarlo; `override` lo redefine.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada rol con su pieza del ejemplo.",
      pairs: [
        { left: "Creador", right: "Avisador" },
        { left: "Método fábrica", right: "CrearNotificacion" },
        { left: "Producto", right: "INotificacion" },
        { left: "Producto concreto", right: "Sms" },
      ],
      explanation: "La lógica del creador sólo conoce el producto abstracto.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Logística de envíos

Implementa Factory Method:

- \`interface ITransporte { string Nombre(); int Costo(int km); }\`
- \`Camion\`: nombre \`Camión\`, costo \`100 + 15 * km\`.
- \`Moto\`: nombre \`Moto\`, costo \`8 * km\` con mínimo de 40.
- \`abstract class Logistica\` con \`public abstract ITransporte CrearTransporte();\` y \`public string Planear(int km)\` que crea el transporte y devuelve \`Nombre: costo\`.
- \`LogisticaTerrestre\` crea \`Camion\`; \`LogisticaUrbana\` crea \`Moto\`.

\`Planear\` no debe saber qué transporte concreto usa. \`Main\` elige la logística según el tipo leído.

**Entrada**: línea 1 \`n\`; luego \`n\` líneas \`TIPO km\` (\`TERRESTRE\` o \`URBANA\`).

**Salida** (ejemplo)

\`\`\`
Camión: 250
Moto: 40
Moto: 56
\`\`\``,
        starterCode: `using System;

interface ITransporte
{
    string Nombre();
    int Costo(int km);
}

// TODO: Camion y Moto

abstract class Logistica
{
    // TODO: método fábrica y Planear
}

// TODO: LogisticaTerrestre y LogisticaUrbana

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            // TODO
        }
    }
}`,
        solutionCode: `using System;

interface ITransporte
{
    string Nombre();
    int Costo(int km);
}

class Camion : ITransporte
{
    public string Nombre() { return "Camión"; }
    public int Costo(int km) { return 100 + 15 * km; }
}

class Moto : ITransporte
{
    public string Nombre() { return "Moto"; }
    public int Costo(int km) { return Math.Max(40, 8 * km); }
}

abstract class Logistica
{
    public abstract ITransporte CrearTransporte();

    public string Planear(int km)
    {
        ITransporte transporte = CrearTransporte();
        return transporte.Nombre() + ": " + transporte.Costo(km);
    }
}

class LogisticaTerrestre : Logistica
{
    public override ITransporte CrearTransporte() { return new Camion(); }
}

class LogisticaUrbana : Logistica
{
    public override ITransporte CrearTransporte() { return new Moto(); }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            Logistica logistica;
            if (partes[0] == "TERRESTRE") logistica = new LogisticaTerrestre();
            else logistica = new LogisticaUrbana();
            Console.WriteLine(logistica.Planear(int.Parse(partes[1])));
        }
    }
}`,
        hints: [
          "¿Qué método debe ser `abstract` para que cada logística decida su transporte?",
          "`Planear` llama a `CrearTransporte()` y trabaja sólo con `ITransporte`.",
          "El mínimo de la moto: `Math.Max(40, 8 * km)`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "ITransporte",
              methods: [{ name: "Nombre" }, { name: "Costo", paramCount: 1 }],
            },
            { name: "Camion", extends: "ITransporte" },
            { name: "Moto", extends: "ITransporte" },
            {
              name: "Logistica",
              abstract: true,
              methods: [
                { name: "CrearTransporte", abstract: true, returnType: "ITransporte" },
                { name: "Planear", paramCount: 1 },
              ],
            },
            {
              name: "LogisticaTerrestre",
              extends: "Logistica",
              methods: [{ name: "CrearTransporte", override: true }],
            },
            {
              name: "LogisticaUrbana",
              extends: "Logistica",
              methods: [{ name: "CrearTransporte", override: true }],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "3\nTERRESTRE 10\nURBANA 3\nURBANA 7\n",
            expectedStdout: "Camión: 250\nMoto: 40\nMoto: 56\n",
            description: "Ambas logísticas y mínimo de moto",
          },
          {
            visible: false,
            stdin: "1\nTERRESTRE 0\n",
            expectedStdout: "Camión: 100\n",
            description: "Cero kilómetros",
          },
          {
            visible: false,
            stdin: "2\nURBANA 5\nTERRESTRE 1\n",
            expectedStdout: "Moto: 40\nCamión: 115\n",
            description: "Frontera del mínimo",
          },
        ],
      },
    },
  ],
});
