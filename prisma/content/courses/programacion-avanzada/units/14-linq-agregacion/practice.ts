import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "pa2-linq-ventas-por-dia",
    title: "Ventas por día",
    description:
      "Agrupa ventas por día, resume cada grupo y elige el mejor día con desempate.",
    prompt: `## Ventas por día

La cooperativa registra ventas \`dia monto\` (el día es un entero). Con LINQ:

1. Agrupa por día y muestra cada día **en orden numérico ascendente**: \`Día d: total=T, ventas=k\`.
2. Muestra \`Mejor día: d (T)\`: el de mayor total; si hay empate, el día menor.

**Entrada**: línea 1 \`n\` (al menos 1); luego \`n\` líneas \`dia monto\`.

**Salida** (ejemplo)

\`\`\`
Día 1: total=250, ventas=2
Día 2: total=300, ventas=1
Día 3: total=450, ventas=2
Mejor día: 3 (450)
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Venta
{
    public int Dia { get; set; }
    public int Monto { get; set; }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Venta> ventas = new List<Venta>();
        for (int i = 0; i < n; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            ventas.Add(new Venta { Dia = int.Parse(campos[0]), Monto = int.Parse(campos[1]) });
        }
        // TODO
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Venta
{
    public int Dia { get; set; }
    public int Monto { get; set; }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Venta> ventas = new List<Venta>();
        for (int i = 0; i < n; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            ventas.Add(new Venta { Dia = int.Parse(campos[0]), Monto = int.Parse(campos[1]) });
        }

        var resumen = ventas
            .GroupBy(v => v.Dia)
            .Select(g => new { Dia = g.Key, Total = g.Sum(v => v.Monto), Cantidad = g.Count() })
            .OrderBy(r => r.Dia)
            .ToList();

        foreach (var dia in resumen)
        {
            Console.WriteLine("Día " + dia.Dia + ": total=" + dia.Total + ", ventas=" + dia.Cantidad);
        }

        var mejor = resumen.OrderByDescending(r => r.Total).ThenBy(r => r.Dia).First();
        Console.WriteLine("Mejor día: " + mejor.Dia + " (" + mejor.Total + ")");
    }
}`,
    hints: [
      "¿Qué tipo tiene la clave si agrupas por `Dia`, y cómo afecta eso al orden (10 contra 2)?",
      "Proyecta cada grupo a un objeto anónimo con `Dia`, `Total` y `Cantidad` para no recalcular.",
      "Mejor día: `OrderByDescending(r => r.Total).ThenBy(r => r.Dia).First()`.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        visible: true,
        stdin: "5\n3 200\n1 150\n3 250\n2 300\n1 100\n",
        expectedStdout:
          "Día 1: total=250, ventas=2\nDía 2: total=300, ventas=1\nDía 3: total=450, ventas=2\nMejor día: 3 (450)\n",
        description: "Tres días",
      },
      {
        visible: false,
        stdin: "4\n10 100\n2 50\n2 50\n10 0\n",
        expectedStdout: "Día 2: total=100, ventas=2\nDía 10: total=100, ventas=2\nMejor día: 2 (100)\n",
        description: "Orden numérico y empate",
      },
      {
        visible: false,
        stdin: "1\n15 0\n",
        expectedStdout: "Día 15: total=0, ventas=1\nMejor día: 15 (0)\n",
        description: "Una venta de cero",
      },
    ],
  },
  {
    slug: "pa2-linq-boleta",
    title: "Boleta: alumnos y calificaciones",
    description:
      "Relaciona dos listas por matrícula, incluye a los alumnos sin calificaciones y detecta registros huérfanos.",
    prompt: `## Boleta del grupo

Lee alumnos (\`matricula nombre\`) y calificaciones (\`matricula materia nota\`). Para **cada alumno**, ordenados por nombre con \`StringComparer.Ordinal\`, imprime:

- \`nombre: promedio=x.xx, materias=k\` si tiene calificaciones (promedio con \`F2\` e \`InvariantCulture\`);
- \`nombre: sin calificaciones\` si no tiene ninguna.

Al final imprime \`Calificaciones huérfanas: h\`: calificaciones cuya matrícula no corresponde a ningún alumno.

Puedes usar \`GroupJoin\` o, para cada alumno, \`Where\` sobre las calificaciones.

**Entrada**: línea 1 \`a\`; \`a\` alumnos; línea \`c\`; \`c\` calificaciones.

**Salida** (ejemplo)

\`\`\`
Ana: promedio=91.50, materias=2
Caro: sin calificaciones
Luis: promedio=85.50, materias=2
Calificaciones huérfanas: 1
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Alumno
{
    public string Matricula { get; set; }
    public string Nombre { get; set; }
}

class Calificacion
{
    public string Matricula { get; set; }
    public string Materia { get; set; }
    public int Nota { get; set; }
}

class Program
{
    static void Main()
    {
        int a = int.Parse(Console.ReadLine());
        List<Alumno> alumnos = new List<Alumno>();
        for (int i = 0; i < a; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            alumnos.Add(new Alumno { Matricula = campos[0], Nombre = campos[1] });
        }
        int c = int.Parse(Console.ReadLine());
        List<Calificacion> calificaciones = new List<Calificacion>();
        for (int i = 0; i < c; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            calificaciones.Add(new Calificacion { Matricula = campos[0], Materia = campos[1], Nota = int.Parse(campos[2]) });
        }
        // TODO
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Alumno
{
    public string Matricula { get; set; }
    public string Nombre { get; set; }
}

class Calificacion
{
    public string Matricula { get; set; }
    public string Materia { get; set; }
    public int Nota { get; set; }
}

class Program
{
    static void Main()
    {
        int a = int.Parse(Console.ReadLine());
        List<Alumno> alumnos = new List<Alumno>();
        for (int i = 0; i < a; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            alumnos.Add(new Alumno { Matricula = campos[0], Nombre = campos[1] });
        }
        int c = int.Parse(Console.ReadLine());
        List<Calificacion> calificaciones = new List<Calificacion>();
        for (int i = 0; i < c; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            calificaciones.Add(new Calificacion { Matricula = campos[0], Materia = campos[1], Nota = int.Parse(campos[2]) });
        }

        var boletas = alumnos
            .GroupJoin(
                calificaciones,
                al => al.Matricula,
                cal => cal.Matricula,
                (al, notas) => new { al.Nombre, Notas = notas.ToList() })
            .OrderBy(b => b.Nombre, StringComparer.Ordinal);

        foreach (var boleta in boletas)
        {
            if (boleta.Notas.Count == 0)
            {
                Console.WriteLine(boleta.Nombre + ": sin calificaciones");
            }
            else
            {
                string promedio = boleta.Notas.Average(x => x.Nota).ToString("F2", CultureInfo.InvariantCulture);
                Console.WriteLine(boleta.Nombre + ": promedio=" + promedio + ", materias=" + boleta.Notas.Count);
            }
        }

        int huerfanas = calificaciones.Count(cal => !alumnos.Any(al => al.Matricula == cal.Matricula));
        Console.WriteLine("Calificaciones huérfanas: " + huerfanas);
    }
}`,
    hints: [
      "Un `Join` normal dejaría fuera a Caro. ¿Qué operador conserva a los alumnos sin pareja?",
      "`GroupJoin(calificaciones, al => al.Matricula, cal => cal.Matricula, (al, notas) => ...)` entrega todas las notas de cada alumno, aunque sean cero.",
      "Revisa `Count == 0` antes de llamar a `Average`.",
    ],
    difficulty: "hard",
    xpReward: 35,
    testCases: [
      {
        visible: true,
        stdin: "3\nA1 Luis\nA2 Ana\nA3 Caro\n5\nA1 Mate 80\nA2 Mate 95\nA1 Fisica 91\nA9 Mate 70\nA2 Quimica 88\n",
        expectedStdout:
          "Ana: promedio=91.50, materias=2\nCaro: sin calificaciones\nLuis: promedio=85.50, materias=2\nCalificaciones huérfanas: 1\n",
        description: "Alumno sin notas y nota huérfana",
      },
      {
        visible: false,
        stdin: "1\nX Zoe\n0\n",
        expectedStdout: "Zoe: sin calificaciones\nCalificaciones huérfanas: 0\n",
        description: "Sin calificaciones capturadas",
      },
      {
        visible: false,
        stdin: "2\nB2 beto\nB1 Beto\n3\nB1 Mate 70\nB2 Mate 71\nB2 Fisica 72\n",
        expectedStdout: "Beto: promedio=70.00, materias=1\nbeto: promedio=71.50, materias=2\nCalificaciones huérfanas: 0\n",
        description: "Nombres que difieren sólo en mayúscula",
      },
    ],
  },
  {
    slug: "pa2-linq-palabras-frecuentes",
    title: "Palabras más frecuentes",
    description:
      "Cuenta palabras con `GroupBy`, ordénalas por frecuencia y nombre, y toma las primeras con `Take`.",
    prompt: `## Palabras más frecuentes

Lee una línea de texto en minúsculas (palabras separadas por espacio) y un entero \`k\`. Imprime las \`k\` palabras más frecuentes como \`palabra: n\`, ordenadas por frecuencia **descendente** y, si empatan, por palabra con \`StringComparer.Ordinal\`. Si hay menos de \`k\` palabras distintas, imprime todas.

**Entrada**: línea 1 el texto; línea 2 \`k\`.

**Salida** (ejemplo)

\`\`\`
el: 3
y: 2
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        string[] palabras = Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int k = int.Parse(Console.ReadLine());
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
        string[] palabras = Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int k = int.Parse(Console.ReadLine());

        var top = palabras
            .GroupBy(w => w)
            .Select(g => new { Palabra = g.Key, Veces = g.Count() })
            .OrderByDescending(x => x.Veces)
            .ThenBy(x => x.Palabra, StringComparer.Ordinal)
            .Take(k);

        foreach (var item in top)
        {
            Console.WriteLine(item.Palabra + ": " + item.Veces);
        }
    }
}`,
    hints: [
      "¿Qué agrupas para contar cuántas veces aparece cada palabra?",
      "Primero ordena (frecuencia descendente y palabra ascendente) y después aplica `Take(k)`.",
      "`Take` no falla si pides más elementos de los que hay.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        visible: true,
        stdin: "el gato y el perro y el raton\n2\n",
        expectedStdout: "el: 3\ny: 2\n",
        description: "Las dos más frecuentes",
      },
      {
        visible: false,
        stdin: "b a c a b\n5\n",
        expectedStdout: "a: 2\nb: 2\nc: 1\n",
        description: "Empate y k mayor que las distintas",
      },
      {
        visible: false,
        stdin: "uno\n1\n",
        expectedStdout: "uno: 1\n",
        description: "Una palabra",
      },
      {
        visible: false,
        stdin: "x y z\n2\n",
        expectedStdout: "x: 1\ny: 1\n",
        description: "Todas empatadas",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
