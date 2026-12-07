import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "adapter",
  title: "Adapter: hacer encajar interfaces",
  description:
    "Envuelve una clase que no puedes modificar para que cumpla la interfaz que tu sistema espera.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Un enchufe que no entra

Los patrones **estructurales** organizan cómo se combinan clases y objetos. El primero: **Adapter**.

Tu sistema trabaja con \`ITermometro\` (grados Celsius), pero compraste un sensor cuya clase sólo ofrece \`LeerFahrenheit()\`. No puedes modificar esa clase (es de terceros) y no quieres llenar tu código de conversiones.

El **adaptador**:

1. **implementa** la interfaz que tu sistema espera (\`ITermometro\`);
2. **guarda** el objeto incompatible (\`SensorAmericano\`);
3. **traduce** cada llamada: \`Celsius()\` llama a \`LeerFahrenheit()\` y convierte.

El resto del sistema sólo ve un \`ITermometro\` más.`,
    },
    {
      type: "code_example",
      code: `using System;

interface ITermometro
{
    int Celsius();
}

class SensorAmericano   // código de terceros: no se puede cambiar
{
    private int fahrenheit;
    public SensorAmericano(int fahrenheit) { this.fahrenheit = fahrenheit; }
    public int LeerFahrenheit() { return fahrenheit; }
}

class AdaptadorSensor : ITermometro
{
    private SensorAmericano sensor;

    public AdaptadorSensor(SensorAmericano sensor) { this.sensor = sensor; }

    public int Celsius()
    {
        return (sensor.LeerFahrenheit() - 32) * 5 / 9;
    }
}

class Panel
{
    public void Mostrar(ITermometro termometro)
    {
        Console.WriteLine("Temperatura: " + termometro.Celsius() + " C");
    }
}

class Program
{
    static void Main()
    {
        Panel panel = new Panel();
        panel.Mostrar(new AdaptadorSensor(new SensorAmericano(212)));
        panel.Mostrar(new AdaptadorSensor(new SensorAmericano(98)));
    }
}`,
      explanation:
        "`Panel` nunca se entera de que existe un sensor en Fahrenheit. 212 °F son 100 °C; 98 °F dan 36 con división entera.",
      runnable: true,
      expectedOutput: `Temperatura: 100 C
Temperatura: 36 C`,
    },
    {
      type: "quiz",
      question: "¿Qué relación tiene `AdaptadorSensor` con `SensorAmericano`?",
      options: [
        "Hereda de `SensorAmericano` y lo modifica.",
        "Lo guarda en un campo y traduce las llamadas hacia él.",
        "Lo reemplaza: ya no se usa `SensorAmericano`.",
        "Ninguna: sólo implementa `ITermometro`.",
      ],
      correctIndex: 1,
      explanation:
        "El adaptador compone (guarda) el objeto incompatible y le delega el trabajo, traduciendo la interfaz.",
    },
    {
      type: "fill_blank",
      prompt:
        "Tu sistema espera `IPago` con `bool Cobrar(int pesos)`. La clase vieja `PasarelaVieja` sólo tiene `bool CargarCentavos(int centavos)`. Completa el adaptador.",
      template: `class AdaptadorPago : {{0}}
{
    private PasarelaVieja pasarela;

    public AdaptadorPago(PasarelaVieja p) { pasarela = p; }

    public bool Cobrar(int pesos)
    {
        return pasarela.{{1}}(pesos * 100);
    }
}`,
      blanks: [{ answer: "IPago" }, { answer: "CargarCentavos" }],
      explanation:
        "Implementa la interfaz esperada y traduce pesos a centavos al llamar a la clase vieja.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Boleta con calificaciones de una plataforma externa

La boleta del plantel trabaja con:

\`\`\`csharp
interface ICalificacion { string Materia(); int Escala10(); }
\`\`\`

Una plataforma en línea entrega \`RegistroPlataforma\` (ya está en el código y **no se modifica**) con \`NombreCurso\` y \`Puntos\` de 0 a 1000.

- \`CalificacionLocal : ICalificacion\` guarda materia y calificación ya en escala de 10.
- \`AdaptadorPlataforma : ICalificacion\` guarda un \`RegistroPlataforma\` y traduce: \`Materia()\` = \`NombreCurso\`, \`Escala10()\` = \`Puntos / 100\` (división entera).
- \`Boleta.Imprimir(List<ICalificacion>)\` imprime \`materia: calificación\` por cada una y \`Promedio: x.xx\` (\`F2\`, \`InvariantCulture\`).

**Entrada**: línea 1 \`n\` (al menos 1); luego \`n\` líneas \`ORIGEN materia valor\` (\`LOCAL\` o \`PLATAFORMA\`).

**Salida** (ejemplo)

\`\`\`
Matematicas: 9
Ingles: 8
Fisica: 10
Promedio: 9.00
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;

interface ICalificacion
{
    string Materia();
    int Escala10();
}

class RegistroPlataforma   // de terceros: no lo modifiques
{
    public string NombreCurso { get; private set; }
    public int Puntos { get; private set; }

    public RegistroPlataforma(string curso, int puntos)
    {
        NombreCurso = curso;
        Puntos = puntos;
    }
}

// TODO: CalificacionLocal y AdaptadorPlataforma

class Boleta
{
    public void Imprimir(List<ICalificacion> calificaciones)
    {
        // TODO
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<ICalificacion> lista = new List<ICalificacion>();
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            // TODO: crea una CalificacionLocal o un AdaptadorPlataforma
        }
        new Boleta().Imprimir(lista);
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Globalization;

interface ICalificacion
{
    string Materia();
    int Escala10();
}

class RegistroPlataforma
{
    public string NombreCurso { get; private set; }
    public int Puntos { get; private set; }

    public RegistroPlataforma(string curso, int puntos)
    {
        NombreCurso = curso;
        Puntos = puntos;
    }
}

class CalificacionLocal : ICalificacion
{
    private string materia;
    private int valor;

    public CalificacionLocal(string materia, int valor)
    {
        this.materia = materia;
        this.valor = valor;
    }

    public string Materia() { return materia; }
    public int Escala10() { return valor; }
}

class AdaptadorPlataforma : ICalificacion
{
    private RegistroPlataforma registro;

    public AdaptadorPlataforma(RegistroPlataforma registro) { this.registro = registro; }

    public string Materia() { return registro.NombreCurso; }
    public int Escala10() { return registro.Puntos / 100; }
}

class Boleta
{
    public void Imprimir(List<ICalificacion> calificaciones)
    {
        int suma = 0;
        foreach (ICalificacion c in calificaciones)
        {
            Console.WriteLine(c.Materia() + ": " + c.Escala10());
            suma += c.Escala10();
        }
        double promedio = (double)suma / calificaciones.Count;
        Console.WriteLine("Promedio: " + promedio.ToString("F2", CultureInfo.InvariantCulture));
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<ICalificacion> lista = new List<ICalificacion>();
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            int valor = int.Parse(partes[2]);
            if (partes[0] == "LOCAL") lista.Add(new CalificacionLocal(partes[1], valor));
            else lista.Add(new AdaptadorPlataforma(new RegistroPlataforma(partes[1], valor)));
        }
        new Boleta().Imprimir(lista);
    }
}`,
        hints: [
          "¿Qué interfaz debe implementar el adaptador para que `Boleta` lo acepte sin cambios?",
          "El adaptador guarda el `RegistroPlataforma` en un campo y traduce en cada método.",
          "875 puntos son 8 en escala de 10 con división entera; 99 puntos son 0.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "ICalificacion",
              methods: [{ name: "Materia" }, { name: "Escala10" }],
            },
            { name: "CalificacionLocal", extends: "ICalificacion" },
            {
              name: "AdaptadorPlataforma",
              extends: "ICalificacion",
              stores: [{ type: "RegistroPlataforma" }],
              constructors: [{ paramCount: 1 }],
            },
            { name: "Boleta", methods: [{ name: "Imprimir", paramCount: 1 }] },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "3\nLOCAL Matematicas 9\nPLATAFORMA Ingles 875\nPLATAFORMA Fisica 1000\n",
            expectedStdout: "Matematicas: 9\nIngles: 8\nFisica: 10\nPromedio: 9.00\n",
            description: "Mezcla de orígenes",
          },
          {
            visible: false,
            stdin: "1\nPLATAFORMA Quimica 99\n",
            expectedStdout: "Quimica: 0\nPromedio: 0.00\n",
            description: "Puntos por debajo de 100",
          },
          {
            visible: false,
            stdin: "2\nLOCAL Historia 7\nPLATAFORMA Programacion 850\n",
            expectedStdout: "Historia: 7\nProgramacion: 8\nPromedio: 7.50\n",
            description: "Promedio con medio punto",
          },
        ],
      },
    },
  ],
});
