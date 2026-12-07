import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "pa2-linq-catalogo-libros",
    title: "Catálogo de la biblioteca",
    description:
      "Filtra libros disponibles por año y ordénalos con dos criterios usando LINQ.",
    prompt: `## Catálogo de la biblioteca

Cada libro llega como \`titulo autor año prestado\` (\`prestado\` es \`1\` o \`0\`; los títulos usan \`_\` en lugar de espacios). Lee los libros y un año mínimo.

Con LINQ obtén los libros **no prestados** con \`año >= mínimo\`, ordenados por año **de más reciente a más antiguo** y, si empatan, por título con \`StringComparer.Ordinal\`.

**Entrada**: línea 1 \`n\`; luego \`n\` libros; última línea: año mínimo.

**Salida**: \`año - titulo\` por libro, o \`NINGUNO\`.

\`\`\`
1963 - Rayuela
1962 - Aura
1957 - Balun_Canan
1955 - Pedro_Paramo
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Libro
{
    public string Titulo { get; set; }
    public string Autor { get; set; }
    public int Anio { get; set; }
    public bool Prestado { get; set; }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Libro> libros = new List<Libro>();
        for (int i = 0; i < n; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            // TODO: agrega el libro
        }
        int minimo = int.Parse(Console.ReadLine());
        // TODO: consulta e impresión
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Libro
{
    public string Titulo { get; set; }
    public string Autor { get; set; }
    public int Anio { get; set; }
    public bool Prestado { get; set; }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Libro> libros = new List<Libro>();
        for (int i = 0; i < n; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            libros.Add(new Libro
            {
                Titulo = campos[0],
                Autor = campos[1],
                Anio = int.Parse(campos[2]),
                Prestado = campos[3] == "1"
            });
        }
        int minimo = int.Parse(Console.ReadLine());

        List<Libro> disponibles = libros
            .Where(l => !l.Prestado && l.Anio >= minimo)
            .OrderByDescending(l => l.Anio)
            .ThenBy(l => l.Titulo, StringComparer.Ordinal)
            .ToList();

        if (disponibles.Count == 0) Console.WriteLine("NINGUNO");
        foreach (Libro libro in disponibles) Console.WriteLine(libro.Anio + " - " + libro.Titulo);
    }
}`,
    hints: [
      "¿Qué dos condiciones debe cumplir un libro y en qué método van?",
      "Orden principal descendente por año, desempate con `ThenBy(l => l.Titulo, StringComparer.Ordinal)`.",
      "Con `Ordinal`, las mayúsculas van antes que las minúsculas: `Zeta` queda antes que `beta`.",
    ],
    difficulty: "easy",
    xpReward: 25,
    testCases: [
      {
        visible: true,
        stdin:
          "5\nRayuela Cortazar 1963 0\nFicciones Borges 1944 1\nAura Fuentes 1962 0\nPedro_Paramo Rulfo 1955 0\nBalun_Canan Castellanos 1957 0\n1955\n",
        expectedStdout: "1963 - Rayuela\n1962 - Aura\n1957 - Balun_Canan\n1955 - Pedro_Paramo\n",
        description: "Año mínimo incluido",
      },
      {
        visible: false,
        stdin: "3\nZeta A 2000 0\nAlfa B 2000 0\nbeta C 2000 0\n2000\n",
        expectedStdout: "2000 - Alfa\n2000 - Zeta\n2000 - beta\n",
        description: "Empate resuelto por orden ordinal",
      },
      {
        visible: false,
        stdin: "2\nX Y 1990 1\nW V 2010 1\n1900\n",
        expectedStdout: "NINGUNO\n",
        description: "Todos prestados",
      },
    ],
  },
  {
    slug: "pa2-linq-primera-hora",
    title: "Bitácora de temperaturas",
    description:
      "Responde cuatro preguntas sobre una serie de temperaturas con `FirstOrDefault`, `Count`, `Any` y `All`.",
    prompt: `## Bitácora de temperaturas

Las temperaturas se registran cada hora, empezando en la hora 0. Lee la serie y un límite \`L\` y responde con LINQ:

1. \`Primera hora >= L: h\` — la primera hora cuya temperatura es mayor o igual a \`L\`, o \`ninguna\`. Pista: \`Select((t, i) => new { Hora = i, Temp = t })\` te da el índice junto al valor.
2. \`Horas >= L: c\` — cuántas horas alcanzaron el límite.
3. \`Bajo cero: SI|NO\` — si alguna fue menor que 0.
4. \`Todas entre -10 y 45: SI|NO\` — si todas están en ese rango (inclusive).

**Entrada**: línea 1 temperaturas separadas por espacio; línea 2 \`L\`.

**Salida** (ejemplo)

\`\`\`
Primera hora >= 24: 3
Horas >= 24: 2
Bajo cero: NO
Todas entre -10 y 45: SI
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<int> temps = Console.ReadLine()
            .Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries)
            .Select(s => int.Parse(s))
            .ToList();
        int limite = int.Parse(Console.ReadLine());

        // TODO: las cuatro respuestas
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<int> temps = Console.ReadLine()
            .Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries)
            .Select(s => int.Parse(s))
            .ToList();
        int limite = int.Parse(Console.ReadLine());

        var primera = temps
            .Select((t, i) => new { Hora = i, Temp = t })
            .FirstOrDefault(x => x.Temp >= limite);

        Console.WriteLine("Primera hora >= " + limite + ": " + (primera == null ? "ninguna" : primera.Hora.ToString()));
        Console.WriteLine("Horas >= " + limite + ": " + temps.Count(t => t >= limite));
        Console.WriteLine("Bajo cero: " + (temps.Any(t => t < 0) ? "SI" : "NO"));
        Console.WriteLine("Todas entre -10 y 45: " + (temps.All(t => t >= -10 && t <= 45) ? "SI" : "NO"));
    }
}`,
    hints: [
      "¿Qué devuelve `FirstOrDefault` cuando el elemento es un objeto anónimo y nadie cumple?",
      "Compara `primera == null` antes de usar `primera.Hora`.",
      "`All` con dos condiciones: `t => t >= -10 && t <= 45`.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        visible: true,
        stdin: "12 15 21 25 24 18\n24\n",
        expectedStdout: "Primera hora >= 24: 3\nHoras >= 24: 2\nBajo cero: NO\nTodas entre -10 y 45: SI\n",
        description: "Día templado",
      },
      {
        visible: false,
        stdin: "-2 -5 0 3\n10\n",
        expectedStdout: "Primera hora >= 10: ninguna\nHoras >= 10: 0\nBajo cero: SI\nTodas entre -10 y 45: SI\n",
        description: "Nunca alcanza el límite",
      },
      {
        visible: false,
        stdin: "50 -12 30\n30\n",
        expectedStdout: "Primera hora >= 30: 0\nHoras >= 30: 2\nBajo cero: SI\nTodas entre -10 y 45: NO\n",
        description: "Hora 0 y valores fuera de rango",
      },
    ],
  },
  {
    slug: "pa2-linq-paginacion",
    title: "Paginación de resultados",
    description:
      "Ordena una lista y muestra sólo una página con `Skip` y `Take`.",
    prompt: `## Paginación de resultados

El sistema de control escolar muestra los alumnos por páginas. Lee los nombres, el tamaño de página \`k\` y la página pedida \`p\` (empieza en 1).

1. Ordena los nombres con \`StringComparer.Ordinal\`.
2. Calcula el total de páginas: \`(n + k - 1) / k\`.
3. Toma la página con \`Skip((p - 1) * k).Take(k)\`.

\`Skip(m)\` salta los primeros \`m\` elementos y \`Take(k)\` se queda con los siguientes \`k\` (o menos, si ya no hay).

**Entrada**: línea 1 nombres separados por espacio; línea 2 \`k\`; línea 3 \`p\`.

**Salida**: \`Página p de T\` y después un nombre por línea, o \`Página vacía\` si la página no tiene nombres.

\`\`\`
Página 2 de 3
Dani
Eli
Luis
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<string> nombres = Console.ReadLine()
            .Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries)
            .ToList();
        int k = int.Parse(Console.ReadLine());
        int p = int.Parse(Console.ReadLine());

        // TODO
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<string> nombres = Console.ReadLine()
            .Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries)
            .ToList();
        int k = int.Parse(Console.ReadLine());
        int p = int.Parse(Console.ReadLine());

        int total = (nombres.Count + k - 1) / k;
        List<string> pagina = nombres
            .OrderBy(nombre => nombre, StringComparer.Ordinal)
            .Skip((p - 1) * k)
            .Take(k)
            .ToList();

        Console.WriteLine("Página " + p + " de " + total);
        if (pagina.Count == 0) Console.WriteLine("Página vacía");
        foreach (string alumno in pagina) Console.WriteLine(alumno);
    }
}`,
    hints: [
      "¿Cuántos nombres hay que saltar para llegar al inicio de la página `p`?",
      "Ordena ANTES de paginar; si no, cada página tendría nombres al azar del orden de captura.",
      "Si `p` es mayor que el total, `Skip` deja la secuencia vacía: no lanza excepción.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        visible: true,
        stdin: "Rosa Ana Luis Beto Caro Dani Eli\n3\n2\n",
        expectedStdout: "Página 2 de 3\nDani\nEli\nLuis\n",
        description: "Página intermedia",
      },
      {
        visible: false,
        stdin: "Rosa Ana Luis Beto Caro Dani Eli\n3\n3\n",
        expectedStdout: "Página 3 de 3\nRosa\n",
        description: "Última página incompleta",
      },
      {
        visible: false,
        stdin: "Zoe\n5\n2\n",
        expectedStdout: "Página 2 de 1\nPágina vacía\n",
        description: "Página inexistente",
      },
      {
        visible: false,
        stdin: "b a C\n2\n1\n",
        expectedStdout: "Página 1 de 2\nC\na\n",
        description: "Orden ordinal con mayúsculas",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
