import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "strategy",
  title: "Strategy: algoritmos intercambiables",
  description:
    "Encapsula cada variante de un cálculo detrás de una interfaz y cámbiala en tiempo de ejecución sin tocar el código que la usa.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Elegir el cómo sin un \`if\` gigante

Los patrones de **comportamiento** reparten responsabilidades entre objetos. **Strategy** se usa cuando un cálculo tiene **variantes** (tarifas, descuentos, criterios de orden):

- una interfaz para la familia: \`ITarifa { int Calcular(int minutos); }\`;
- una clase por variante: \`TarifaNormal\`, \`TarifaEstudiante\`…;
- un **contexto** (\`Estacionamiento\`) que **guarda** una estrategia y le delega el cálculo; se puede cambiar con \`CambiarTarifa\`.

Una tarifa nueva = una clase nueva; el contexto no cambia.

Con lo que viste de delegados, una estrategia muy simple también puede ser un \`Func<int, int>\`. La interfaz conviene cuando la estrategia tiene nombre, datos propios o varios métodos.`,
    },
    {
      type: "code_example",
      code: `using System;

interface ITarifa
{
    int Calcular(int minutos);
}

class TarifaNormal : ITarifa
{
    public int Calcular(int minutos)
    {
        int horas = (minutos + 59) / 60;
        return horas * 15;
    }
}

class TarifaEstudiante : ITarifa
{
    public int Calcular(int minutos)
    {
        if (minutos <= 120) return 0;
        return (minutos - 120 + 59) / 60 * 10;
    }
}

class Estacionamiento
{
    private ITarifa tarifa;

    public Estacionamiento(ITarifa tarifa) { this.tarifa = tarifa; }

    public void CambiarTarifa(ITarifa nueva) { tarifa = nueva; }

    public int Cobrar(int minutos) { return tarifa.Calcular(minutos); }
}

class Program
{
    static void Main()
    {
        Estacionamiento caseta = new Estacionamiento(new TarifaNormal());
        Console.WriteLine(caseta.Cobrar(61));

        caseta.CambiarTarifa(new TarifaEstudiante());
        Console.WriteLine(caseta.Cobrar(61));
        Console.WriteLine(caseta.Cobrar(200));
    }
}`,
      explanation:
        "61 minutos son 2 horas iniciadas: 30 pesos con tarifa normal. Con la estudiantil las primeras 2 horas son gratis; 200 minutos dejan 80 por cobrar, es decir 2 horas: 20 pesos.",
      runnable: true,
      expectedOutput: `30
0
20`,
    },
    {
      type: "quiz",
      question: "Mañana se agrega `TarifaNocturna`. ¿Qué cambia en `Estacionamiento`?",
      options: [
        "Hay que agregar un `if` en `Cobrar`.",
        "Nada: se crea la nueva clase y se pasa con `CambiarTarifa`.",
        "Hay que heredar de `Estacionamiento`.",
        "Hay que volver estático `Cobrar`.",
      ],
      correctIndex: 1,
      explanation:
        "El contexto depende de `ITarifa`, no de las clases concretas.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada rol del patrón con su pieza del ejemplo.",
      pairs: [
        { left: "Contexto", right: "Estacionamiento" },
        { left: "Estrategia", right: "ITarifa" },
        { left: "Estrategia concreta", right: "TarifaEstudiante" },
        { left: "Cambio en ejecución", right: "CambiarTarifa" },
      ],
      explanation: "El contexto guarda la estrategia y le delega el trabajo.",
    },
    {
      type: "fill_blank",
      prompt:
        "`IComparador` declara `int Comparar(Alumno a, Alumno b)`. Completa el contexto `Ordenador`, que guarda su criterio y lo usa.",
      template: `class Ordenador
{
    private {{0}} criterio;

    public Ordenador(IComparador c) { criterio = c; }

    public bool VaAntes(Alumno a, Alumno b)
    {
        return criterio.{{1}}(a, b) < 0;
    }
}`,
      blanks: [{ answer: "IComparador" }, { answer: "Comparar" }],
      explanation: "El contexto guarda la abstracción y delega en ella.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Opciones de envío de la tienda escolar

Implementa Strategy:

- \`interface IEnvio { string Nombre(); int Costo(int pesoKg); }\`
- \`EnvioEstandar\`: \`Estándar\`, \`50 + 10 * kg\`.
- \`EnvioExpress\`: \`Express\`, \`120 + 15 * kg\`.
- \`RecogerEnTienda\`: \`Recoger en tienda\`, \`0\`.
- \`Carrito\` (contexto): guarda un \`IEnvio\`, \`EstablecerEnvio(IEnvio)\` y \`int Total(int subtotal, int peso)\` = subtotal + costo del envío.

Calcula el total con **el mismo carrito**, cambiando la estrategia para cada opción pedida, e imprime \`Nombre: total\`. Al final \`Más barata: Nombre\` (si empatan, la primera de la lista).

**Entrada**: línea 1 \`subtotal peso\`; línea 2 \`m\`; luego \`m\` opciones (\`ESTANDAR\`, \`EXPRESS\`, \`RECOGER\`).

**Salida** (ejemplo)

\`\`\`
Estándar: 580
Express: 665
Recoger en tienda: 500
Más barata: Recoger en tienda
\`\`\``,
        starterCode: `using System;

interface IEnvio
{
    string Nombre();
    int Costo(int pesoKg);
}

// TODO: EnvioEstandar, EnvioExpress, RecogerEnTienda

class Carrito
{
    // TODO: campo IEnvio, EstablecerEnvio y Total
}

class Program
{
    static void Main()
    {
        string[] datos = Console.ReadLine().Split(' ');
        int subtotal = int.Parse(datos[0]);
        int peso = int.Parse(datos[1]);
        int m = int.Parse(Console.ReadLine());
        Carrito carrito = new Carrito();
        // TODO
    }
}`,
        solutionCode: `using System;

interface IEnvio
{
    string Nombre();
    int Costo(int pesoKg);
}

class EnvioEstandar : IEnvio
{
    public string Nombre() { return "Estándar"; }
    public int Costo(int pesoKg) { return 50 + 10 * pesoKg; }
}

class EnvioExpress : IEnvio
{
    public string Nombre() { return "Express"; }
    public int Costo(int pesoKg) { return 120 + 15 * pesoKg; }
}

class RecogerEnTienda : IEnvio
{
    public string Nombre() { return "Recoger en tienda"; }
    public int Costo(int pesoKg) { return 0; }
}

class Carrito
{
    private IEnvio envio;

    public void EstablecerEnvio(IEnvio nuevo) { envio = nuevo; }

    public int Total(int subtotal, int peso) { return subtotal + envio.Costo(peso); }

    public string NombreEnvio() { return envio.Nombre(); }
}

class Program
{
    static void Main()
    {
        string[] datos = Console.ReadLine().Split(' ');
        int subtotal = int.Parse(datos[0]);
        int peso = int.Parse(datos[1]);
        int m = int.Parse(Console.ReadLine());
        Carrito carrito = new Carrito();

        string mejorNombre = "";
        int mejorTotal = int.MaxValue;
        for (int i = 0; i < m; i++)
        {
            string opcion = Console.ReadLine().Trim();
            IEnvio envio;
            if (opcion == "ESTANDAR") envio = new EnvioEstandar();
            else if (opcion == "EXPRESS") envio = new EnvioExpress();
            else envio = new RecogerEnTienda();

            carrito.EstablecerEnvio(envio);
            int total = carrito.Total(subtotal, peso);
            Console.WriteLine(carrito.NombreEnvio() + ": " + total);
            if (total < mejorTotal)
            {
                mejorTotal = total;
                mejorNombre = carrito.NombreEnvio();
            }
        }
        Console.WriteLine("Más barata: " + mejorNombre);
    }
}`,
        hints: [
          "¿Qué guarda el `Carrito` y qué cambia entre una opción y otra?",
          "`Total` no tiene `if`: suma el subtotal y lo que diga `envio.Costo(peso)`.",
          "Para la más barata compara con `<` estricto: así en un empate se queda la primera.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            { name: "IEnvio", methods: [{ name: "Nombre" }, { name: "Costo", paramCount: 1 }] },
            { name: "EnvioEstandar", extends: "IEnvio" },
            { name: "EnvioExpress", extends: "IEnvio" },
            { name: "RecogerEnTienda", extends: "IEnvio" },
            {
              name: "Carrito",
              stores: [{ type: "IEnvio" }],
              methods: [
                { name: "EstablecerEnvio", paramCount: 1 },
                { name: "Total", paramCount: 2, returnType: "int" },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "500 3\n3\nESTANDAR\nEXPRESS\nRECOGER\n",
            expectedStdout: "Estándar: 580\nExpress: 665\nRecoger en tienda: 500\nMás barata: Recoger en tienda\n",
            description: "Tres opciones",
          },
          {
            visible: false,
            stdin: "100 0\n2\nEXPRESS\nESTANDAR\n",
            expectedStdout: "Express: 220\nEstándar: 150\nMás barata: Estándar\n",
            description: "Peso cero",
          },
          {
            visible: false,
            stdin: "0 10\n1\nEXPRESS\n",
            expectedStdout: "Express: 270\nMás barata: Express\n",
            description: "Una sola opción",
          },
        ],
      },
    },
  ],
});
