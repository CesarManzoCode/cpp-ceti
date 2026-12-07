import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "pa2-temporizador-eventos",
    title: "Temporizador con dos eventos",
    description:
      "Publica un evento por segundo y otro al terminar; varios suscriptores reaccionan a cada uno.",
    prompt: `## Temporizador de examen

Crea \`Temporizador\` con dos eventos:

- \`public event Action<int> Tick;\` — se dispara con los segundos restantes, de \`segundos\` hasta 1.
- \`public event Action Terminado;\` — se dispara al final (también cuando \`segundos\` es 0).

\`Iniciar(int segundos)\` simula la cuenta regresiva (sin esperar tiempo real).

En \`Main\` suscribe, en este orden:

1. a \`Tick\`: imprime \`Faltan s\`;
2. a \`Tick\`: si \`s == 1\`, imprime \`Último segundo\`;
3. a \`Terminado\`: imprime \`Tiempo\`.

**Entrada**: línea 1 \`n\`; luego \`n\` líneas con una duración cada una (usa el mismo temporizador).

**Salida** (duración 3)

\`\`\`
Faltan 3
Faltan 2
Faltan 1
Último segundo
Tiempo
\`\`\``,
    starterCode: `using System;

class Temporizador
{
    // TODO: eventos Tick y Terminado, método Iniciar
}

class Program
{
    static void Main()
    {
        Temporizador temporizador = new Temporizador();
        // TODO: suscribe los tres manejadores

        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            // TODO: inicia con la duración leída
        }
    }
}`,
    solutionCode: `using System;

class Temporizador
{
    public event Action<int> Tick;
    public event Action Terminado;

    public void Iniciar(int segundos)
    {
        for (int s = segundos; s >= 1; s--)
        {
            if (Tick != null) Tick(s);
        }
        if (Terminado != null) Terminado();
    }
}

class Program
{
    static void Main()
    {
        Temporizador temporizador = new Temporizador();
        temporizador.Tick += s => Console.WriteLine("Faltan " + s);
        temporizador.Tick += s =>
        {
            if (s == 1) Console.WriteLine("Último segundo");
        };
        temporizador.Terminado += () => Console.WriteLine("Tiempo");

        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            temporizador.Iniciar(int.Parse(Console.ReadLine()));
        }
    }
}`,
    hints: [
      "¿En qué orden se ejecutan dos manejadores suscritos al mismo evento?",
      "`Tick` es `Action<int>` y `Terminado` es `Action`: el segundo no lleva datos.",
      "Con duración 0 el ciclo no da ninguna vuelta, pero `Terminado` sí se dispara.",
    ],
    difficulty: "easy",
    xpReward: 25,
    structure: {
      classes: [
        {
          name: "Temporizador",
          methods: [{ name: "Iniciar", paramCount: 1 }],
          requiresConstructs: ["event"],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "1\n3\n",
        expectedStdout: "Faltan 3\nFaltan 2\nFaltan 1\nÚltimo segundo\nTiempo\n",
        description: "Una cuenta de 3",
      },
      {
        visible: false,
        stdin: "2\n1\n0\n",
        expectedStdout: "Faltan 1\nÚltimo segundo\nTiempo\nTiempo\n",
        description: "Duración 1 y duración 0",
      },
      {
        visible: false,
        stdin: "1\n2\n",
        expectedStdout: "Faltan 2\nFaltan 1\nÚltimo segundo\nTiempo\n",
        description: "Duración 2",
      },
    ],
  },
  {
    slug: "pa2-evento-reprobados",
    title: "Aviso de reprobados",
    description:
      "Dispara un `EventHandler<T>` cuando se captura una calificación reprobatoria y calcula el promedio del grupo.",
    prompt: `## Aviso de reprobados

Crea:

- \`CalificacionEventArgs : EventArgs\` con \`Alumno\` (string) y \`Nota\` (int).
- \`Grupo\` con \`public event EventHandler<CalificacionEventArgs> Reprobado;\`, \`Capturar(string alumno, int nota)\` y \`double Promedio()\`.

\`Capturar\` acumula la nota y, si \`nota < 60\`, dispara \`Reprobado\`.

En \`Main\` suscribe dos manejadores: uno imprime \`Aviso a tutor: alumno (nota)\` y otro cuenta los reprobados. Al final imprime \`Reprobados: k/n\` y \`Promedio: x.xx\` (dos decimales, con \`CultureInfo.InvariantCulture\`).

**Entrada**: línea 1 \`n\` (al menos 1); luego \`n\` líneas \`alumno nota\`.

**Salida** (ejemplo)

\`\`\`
Aviso a tutor: Beto (50)
Aviso a tutor: Caro (59)
Reprobados: 2/4
Promedio: 63.50
\`\`\``,
    starterCode: `using System;
using System.Globalization;

class CalificacionEventArgs : EventArgs
{
    // TODO
}

class Grupo
{
    // TODO: evento Reprobado, Capturar y Promedio
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        // TODO
    }
}`,
    solutionCode: `using System;
using System.Globalization;

class CalificacionEventArgs : EventArgs
{
    public string Alumno { get; private set; }
    public int Nota { get; private set; }

    public CalificacionEventArgs(string alumno, int nota)
    {
        Alumno = alumno;
        Nota = nota;
    }
}

class Grupo
{
    private int suma = 0;
    private int capturadas = 0;
    public event EventHandler<CalificacionEventArgs> Reprobado;

    public void Capturar(string alumno, int nota)
    {
        suma += nota;
        capturadas++;
        if (nota < 60) OnReprobado(new CalificacionEventArgs(alumno, nota));
    }

    protected virtual void OnReprobado(CalificacionEventArgs e)
    {
        EventHandler<CalificacionEventArgs> manejador = Reprobado;
        if (manejador != null) manejador(this, e);
    }

    public double Promedio()
    {
        return (double)suma / capturadas;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        Grupo grupo = new Grupo();
        int reprobados = 0;
        grupo.Reprobado += (sender, e) => Console.WriteLine("Aviso a tutor: " + e.Alumno + " (" + e.Nota + ")");
        grupo.Reprobado += (sender, e) => reprobados++;

        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            grupo.Capturar(partes[0], int.Parse(partes[1]));
        }
        Console.WriteLine("Reprobados: " + reprobados + "/" + n);
        Console.WriteLine("Promedio: " + grupo.Promedio().ToString("F2", CultureInfo.InvariantCulture));
    }
}`,
    hints: [
      "¿Qué datos necesita el tutor? Esos van en la clase que hereda de `EventArgs`.",
      "60 aprueba: la condición es `nota < 60`.",
      "Para el promedio convierte antes de dividir: `(double)suma / capturadas`.",
    ],
    difficulty: "medium",
    xpReward: 30,
    structure: {
      classes: [
        {
          name: "CalificacionEventArgs",
          extends: "EventArgs",
          properties: [
            { name: "Alumno", type: "string" },
            { name: "Nota", type: "int" },
          ],
        },
        {
          name: "Grupo",
          methods: [
            { name: "Capturar", paramCount: 2 },
            { name: "Promedio", returnType: "double" },
          ],
          requiresConstructs: ["event", "EventHandler"],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "4\nAna 85\nBeto 50\nCaro 59\nDani 60\n",
        expectedStdout:
          "Aviso a tutor: Beto (50)\nAviso a tutor: Caro (59)\nReprobados: 2/4\nPromedio: 63.50\n",
        description: "60 aprueba",
      },
      {
        visible: false,
        stdin: "2\nEva 100\nFer 90\n",
        expectedStdout: "Reprobados: 0/2\nPromedio: 95.00\n",
        description: "Sin reprobados",
      },
      {
        visible: false,
        stdin: "3\nGil 0\nHugo 59\nIsa 61\n",
        expectedStdout:
          "Aviso a tutor: Gil (0)\nAviso a tutor: Hugo (59)\nReprobados: 2/3\nPromedio: 40.00\n",
        description: "Nota cero",
      },
    ],
  },
  {
    slug: "pa2-subasta-observador",
    title: "Subasta del club de robótica",
    description:
      "Dispara un evento sólo cuando una oferta supera a la mejor actual y reporta al ganador.",
    prompt: `## Subasta del club de robótica

Crea:

- \`OfertaEventArgs : EventArgs\` con \`Postor\` y \`Monto\`.
- \`Subasta\` con constructor \`(int precioBase)\`, propiedades \`MejorPostor\` y \`MejorMonto\`, el evento \`public event EventHandler<OfertaEventArgs> NuevaOferta;\` y \`bool Ofertar(string postor, int monto)\`.

Una oferta es válida si \`monto\` es **estrictamente mayor** que la mejor actual (al inicio, el precio base). Si es válida, actualiza la mejor oferta, dispara \`NuevaOferta\` y devuelve \`true\`; si no, devuelve \`false\`.

En \`Main\`: el manejador imprime \`Nueva mejor oferta: postor monto\`; si \`Ofertar\` devuelve \`false\`, imprime \`Rechazada: postor monto\`. Al final: \`Ganador: postor monto\` o \`Sin ofertas válidas\`.

**Entrada**: línea 1 precio base; línea 2 \`n\`; luego \`n\` líneas \`postor monto\`.

**Salida** (ejemplo)

\`\`\`
Nueva mejor oferta: Ana 120
Rechazada: Beto 110
Nueva mejor oferta: Caro 150
Rechazada: Ana 150
Ganador: Caro 150
\`\`\``,
    starterCode: `using System;

class OfertaEventArgs : EventArgs
{
    // TODO
}

class Subasta
{
    // TODO
}

class Program
{
    static void Main()
    {
        int precioBase = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        // TODO
    }
}`,
    solutionCode: `using System;

class OfertaEventArgs : EventArgs
{
    public string Postor { get; private set; }
    public int Monto { get; private set; }

    public OfertaEventArgs(string postor, int monto)
    {
        Postor = postor;
        Monto = monto;
    }
}

class Subasta
{
    public string MejorPostor { get; private set; }
    public int MejorMonto { get; private set; }
    public event EventHandler<OfertaEventArgs> NuevaOferta;

    public Subasta(int precioBase)
    {
        MejorMonto = precioBase;
        MejorPostor = null;
    }

    public bool Ofertar(string postor, int monto)
    {
        if (monto <= MejorMonto) return false;
        MejorMonto = monto;
        MejorPostor = postor;
        EventHandler<OfertaEventArgs> manejador = NuevaOferta;
        if (manejador != null) manejador(this, new OfertaEventArgs(postor, monto));
        return true;
    }
}

class Program
{
    static void Main()
    {
        int precioBase = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        Subasta subasta = new Subasta(precioBase);
        subasta.NuevaOferta += (sender, e) =>
            Console.WriteLine("Nueva mejor oferta: " + e.Postor + " " + e.Monto);

        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            int monto = int.Parse(partes[1]);
            if (!subasta.Ofertar(partes[0], monto))
            {
                Console.WriteLine("Rechazada: " + partes[0] + " " + monto);
            }
        }

        if (subasta.MejorPostor == null) Console.WriteLine("Sin ofertas válidas");
        else Console.WriteLine("Ganador: " + subasta.MejorPostor + " " + subasta.MejorMonto);
    }
}`,
    hints: [
      "¿Qué valor debe tener la mejor oferta antes de que alguien oferte?",
      "Una oferta igual a la mejor actual se rechaza: compara con `<=`.",
      "Si nadie superó el precio base, `MejorPostor` sigue en `null`.",
    ],
    difficulty: "medium",
    xpReward: 30,
    structure: {
      classes: [
        {
          name: "OfertaEventArgs",
          extends: "EventArgs",
          properties: [
            { name: "Postor", type: "string" },
            { name: "Monto", type: "int" },
          ],
        },
        {
          name: "Subasta",
          constructors: [{ paramCount: 1 }],
          methods: [{ name: "Ofertar", paramCount: 2, returnType: "bool" }],
          requiresConstructs: ["event", "EventHandler"],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "100\n4\nAna 120\nBeto 110\nCaro 150\nAna 150\n",
        expectedStdout:
          "Nueva mejor oferta: Ana 120\nRechazada: Beto 110\nNueva mejor oferta: Caro 150\nRechazada: Ana 150\nGanador: Caro 150\n",
        description: "Empate se rechaza",
      },
      {
        visible: false,
        stdin: "500\n2\nLuis 500\nMia 499\n",
        expectedStdout: "Rechazada: Luis 500\nRechazada: Mia 499\nSin ofertas válidas\n",
        description: "Nadie supera el precio base",
      },
      {
        visible: false,
        stdin: "0\n3\nZoe 1\nYael 2\nXimena 3\n",
        expectedStdout:
          "Nueva mejor oferta: Zoe 1\nNueva mejor oferta: Yael 2\nNueva mejor oferta: Ximena 3\nGanador: Ximena 3\n",
        description: "Ofertas crecientes",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
