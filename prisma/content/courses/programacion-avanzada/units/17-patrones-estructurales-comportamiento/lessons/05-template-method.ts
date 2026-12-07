import { defineLesson } from "../../../../../authoring";

export const leccion05 = defineLesson({
  slug: "template-method",
  title: "Template Method: el esqueleto fijo",
  description:
    "Define en la clase base el orden de los pasos de un algoritmo y deja que cada subclase complete sólo los pasos que cambian.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Mismo proceso, pasos distintos

Varios reportes se generan igual: encabezado, cuerpo y pie. Lo que cambia es **qué** dice cada parte.

**Template Method** pone ese orden en un método de la clase base (el **método plantilla**) que **no** es \`virtual\`:

\`\`\`csharp
public void Generar()
{
    Console.WriteLine(Encabezado());
    Cuerpo();
    if (IncluirPie()) Console.WriteLine("-- fin --");
}
\`\`\`

- Los pasos **obligatorios** son \`abstract\`: cada subclase debe escribirlos.
- Los pasos **opcionales** (*hooks*, ganchos) son \`virtual\` con un comportamiento por defecto.

Las subclases rellenan huecos; nunca cambian el orden. A diferencia de Strategy (que **compone** un objeto), aquí la variación llega por **herencia**.`,
    },
    {
      type: "code_example",
      code: `using System;

abstract class Reporte
{
    public void Generar()
    {
        Console.WriteLine(Encabezado());
        Cuerpo();
        if (IncluirPie()) Console.WriteLine("-- fin --");
    }

    protected abstract string Encabezado();
    protected abstract void Cuerpo();
    protected virtual bool IncluirPie() { return true; }
}

class ReporteAsistencia : Reporte
{
    protected override string Encabezado() { return "ASISTENCIA 3B"; }

    protected override void Cuerpo()
    {
        Console.WriteLine("Ana: 18/20");
        Console.WriteLine("Beto: 20/20");
    }
}

class ReporteRapido : Reporte
{
    protected override string Encabezado() { return "AVISO"; }
    protected override void Cuerpo() { Console.WriteLine("Sin clases el viernes"); }
    protected override bool IncluirPie() { return false; }
}

class Program
{
    static void Main()
    {
        Reporte[] reportes = { new ReporteAsistencia(), new ReporteRapido() };
        foreach (Reporte r in reportes)
        {
            r.Generar();
        }
    }
}`,
      explanation:
        "Ambos reportes siguen el mismo esqueleto. `ReporteRapido` usa el gancho `IncluirPie` para omitir el pie.",
      runnable: true,
      expectedOutput: `ASISTENCIA 3B
Ana: 18/20
Beto: 20/20
-- fin --
AVISO
Sin clases el viernes`,
    },
    {
      type: "quiz",
      question: "¿Por qué `Generar` **no** se declara `virtual`?",
      options: [
        "Porque los métodos públicos no pueden ser virtuales.",
        "Para que ninguna subclase altere el orden de los pasos; sólo los completa.",
        "Porque así se ejecuta más rápido.",
        "Para poder llamarlo sin crear objetos.",
      ],
      correctIndex: 1,
      explanation:
        "El método plantilla es el contrato del proceso. Si fuera `virtual`, una subclase podría saltarse pasos.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada pieza del patrón con su ejemplo.",
      pairs: [
        { left: "Método plantilla", right: "Generar (no virtual)" },
        { left: "Paso obligatorio", right: "abstract Cuerpo" },
        { left: "Gancho opcional", right: "virtual IncluirPie" },
        { left: "Subclase concreta", right: "ReporteRapido" },
      ],
      explanation: "Lo fijo vive en la base; lo variable, en las subclases.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la receta: el paso `Mezclar` es obligatorio y `Quesadilla` lo implementa.",
      template: `abstract class Receta
{
    public void Preparar()
    {
        Console.WriteLine("Calentar comal");
        {{0}}();
        Console.WriteLine("Servir");
    }

    protected {{1}} void Mezclar();
}

class Quesadilla : Receta
{
    protected {{2}} void Mezclar() { Console.WriteLine("Queso y tortilla"); }
}`,
      blanks: [{ answer: "Mezclar" }, { answer: "abstract" }, { answer: "override" }],
      explanation:
        "La plantilla llama al paso; la base lo declara `abstract` y la subclase lo implementa con `override`.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Procesador de archivos de calificaciones

Implementa Template Method:

\`\`\`csharp
abstract class Procesador
{
    public void Procesar(List<string> lineas) { ... }   // plantilla, NO virtual
    protected abstract string Titulo();
    protected abstract bool EsValida(string linea);
    protected abstract int Convertir(string linea);
    protected virtual int Resumir(List<int> valores) { ... } // por defecto: suma
}
\`\`\`

\`Procesar\` recorre las líneas: si \`EsValida\`, guarda \`Convertir(linea)\`; si no, cuenta una inválida. Al final imprime:

\`\`\`
TITULO: validas=v, invalidas=i, resultado=R
\`\`\`

donde \`R = Resumir(valores)\`.

- \`ProcesadorCsv\`: título \`CSV\`. Válida si al separar por \`,\` hay exactamente 2 partes y la segunda es entero (\`int.TryParse\`). Valor: la segunda parte. Usa el \`Resumir\` por defecto.
- \`ProcesadorAncho\`: título \`ANCHO\`. Válida si mide exactamente 8 caracteres y los últimos 3 son entero. Valor: esos 3 caracteres. **Sobrescribe** \`Resumir\`: el máximo, o \`0\` si no hay valores.

**Entrada**: línea 1 \`CSV\` o \`ANCHO\`; línea 2 \`n\`; luego \`n\` líneas.

**Salida** (ejemplo)

\`\`\`
CSV: validas=2, invalidas=2, resultado=165
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;

abstract class Procesador
{
    public void Procesar(List<string> lineas)
    {
        // TODO: recorre, clasifica e imprime el resumen
    }

    protected abstract string Titulo();
    protected abstract bool EsValida(string linea);
    protected abstract int Convertir(string linea);

    protected virtual int Resumir(List<int> valores)
    {
        // TODO: suma
        return 0;
    }
}

// TODO: ProcesadorCsv y ProcesadorAncho

class Program
{
    static void Main()
    {
        string tipo = Console.ReadLine().Trim();
        int n = int.Parse(Console.ReadLine());
        List<string> lineas = new List<string>();
        for (int i = 0; i < n; i++) lineas.Add(Console.ReadLine());
        // TODO: elige el procesador y llama a Procesar
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

abstract class Procesador
{
    public void Procesar(List<string> lineas)
    {
        List<int> valores = new List<int>();
        int invalidas = 0;
        foreach (string linea in lineas)
        {
            if (EsValida(linea)) valores.Add(Convertir(linea));
            else invalidas++;
        }
        Console.WriteLine(Titulo() + ": validas=" + valores.Count + ", invalidas=" + invalidas
            + ", resultado=" + Resumir(valores));
    }

    protected abstract string Titulo();
    protected abstract bool EsValida(string linea);
    protected abstract int Convertir(string linea);

    protected virtual int Resumir(List<int> valores)
    {
        int suma = 0;
        foreach (int v in valores) suma += v;
        return suma;
    }
}

class ProcesadorCsv : Procesador
{
    protected override string Titulo() { return "CSV"; }

    protected override bool EsValida(string linea)
    {
        string[] partes = linea.Split(',');
        int numero;
        return partes.Length == 2 && int.TryParse(partes[1], out numero);
    }

    protected override int Convertir(string linea)
    {
        return int.Parse(linea.Split(',')[1]);
    }
}

class ProcesadorAncho : Procesador
{
    protected override string Titulo() { return "ANCHO"; }

    protected override bool EsValida(string linea)
    {
        int numero;
        return linea.Length == 8 && int.TryParse(linea.Substring(5), out numero);
    }

    protected override int Convertir(string linea)
    {
        return int.Parse(linea.Substring(5));
    }

    protected override int Resumir(List<int> valores)
    {
        int maximo = 0;
        foreach (int v in valores)
        {
            if (v > maximo) maximo = v;
        }
        return maximo;
    }
}

class Program
{
    static void Main()
    {
        string tipo = Console.ReadLine().Trim();
        int n = int.Parse(Console.ReadLine());
        List<string> lineas = new List<string>();
        for (int i = 0; i < n; i++) lineas.Add(Console.ReadLine());

        Procesador procesador;
        if (tipo == "CSV") procesador = new ProcesadorCsv();
        else procesador = new ProcesadorAncho();
        procesador.Procesar(lineas);
    }
}`,
        hints: [
          "¿Qué parte del proceso es igual para los dos formatos y qué parte cambia?",
          "`Procesar` sólo llama a `EsValida`, `Convertir`, `Titulo` y `Resumir`; no sabe nada de comas ni de anchos.",
          "En `ProcesadorAncho`, `linea.Substring(5)` son los últimos 3 caracteres de una línea de 8.",
        ],
        difficulty: "medium",
        xpReward: 32,
        structure: {
          classes: [
            {
              name: "Procesador",
              abstract: true,
              methods: [
                { name: "Procesar", paramCount: 1 },
                { name: "Titulo", abstract: true },
                { name: "EsValida", abstract: true, paramCount: 1 },
                { name: "Convertir", abstract: true, paramCount: 1 },
                { name: "Resumir", virtual: true, paramCount: 1 },
              ],
            },
            {
              name: "ProcesadorCsv",
              extends: "Procesador",
              methods: [
                { name: "EsValida", override: true },
                { name: "Convertir", override: true },
              ],
            },
            {
              name: "ProcesadorAncho",
              extends: "Procesador",
              methods: [
                { name: "EsValida", override: true },
                { name: "Convertir", override: true },
                { name: "Resumir", override: true },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "CSV\n4\nAna,90\nBeto;80\nCaro,75\nDani,x\n",
            expectedStdout: "CSV: validas=2, invalidas=2, resultado=165\n",
            description: "CSV con líneas inválidas",
          },
          {
            visible: false,
            stdin: "ANCHO\n3\nANA00090\nBETO0100\nCARO99\n",
            expectedStdout: "ANCHO: validas=2, invalidas=1, resultado=100\n",
            description: "Ancho fijo usa el máximo",
          },
          {
            visible: false,
            stdin: "ANCHO\n1\nXXXXXabc\n",
            expectedStdout: "ANCHO: validas=0, invalidas=1, resultado=0\n",
            description: "Sin valores válidos",
          },
          {
            visible: false,
            stdin: "CSV\n1\n,5\n",
            expectedStdout: "CSV: validas=1, invalidas=0, resultado=5\n",
            description: "Nombre vacío sigue siendo válido",
          },
        ],
      },
    },
  ],
});
