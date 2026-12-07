import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "pa2-asercion-cadenas",
    title: "Aserciones para iniciales",
    description:
      "Implementa una función de texto y un marco de aserciones que reporte con claridad lo esperado contra lo obtenido.",
    prompt: `## Aserciones para iniciales

1. \`Texto.Iniciales(string nombreCompleto)\` devuelve la primera letra de cada palabra en mayúscula, cada una seguida de punto: \`ana lopez\` → \`A.L.\`. Ignora espacios repetidos o al inicio y al final.
2. \`Asercion.IgualTexto(int caso, string esperado, string obtenido)\` imprime \`PASA caso i\` o \`FALLA caso i: esperado [E], obtenido [O]\` y lleva la cuenta.
3. Al final \`Resumen: pasadas/total\`.

**Entrada**: línea 1 \`n\`; luego \`n\` líneas \`nombre completo|esperado\` (separadas por \`|\`).

**Salida** (ejemplo)

\`\`\`
PASA caso 1
PASA caso 2
FALLA caso 3: esperado [M], obtenido [M.]
Resumen: 2/3
\`\`\``,
    starterCode: `using System;

class Texto
{
    public static string Iniciales(string nombreCompleto)
    {
        // TODO
        return "";
    }
}

class Asercion
{
    public static int Pasadas = 0;
    public static int Total = 0;

    public static void IgualTexto(int caso, string esperado, string obtenido)
    {
        // TODO
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 1; i <= n; i++)
        {
            string[] partes = Console.ReadLine().Split('|');
            // TODO
        }
        // TODO: resumen
    }
}`,
    solutionCode: `using System;

class Texto
{
    public static string Iniciales(string nombreCompleto)
    {
        string[] palabras = nombreCompleto.Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        string resultado = "";
        foreach (string palabra in palabras)
        {
            resultado += char.ToUpperInvariant(palabra[0]) + ".";
        }
        return resultado;
    }
}

class Asercion
{
    public static int Pasadas = 0;
    public static int Total = 0;

    public static void IgualTexto(int caso, string esperado, string obtenido)
    {
        Total++;
        if (esperado == obtenido)
        {
            Pasadas++;
            Console.WriteLine("PASA caso " + caso);
        }
        else
        {
            Console.WriteLine("FALLA caso " + caso + ": esperado [" + esperado + "], obtenido [" + obtenido + "]");
        }
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 1; i <= n; i++)
        {
            string[] partes = Console.ReadLine().Split('|');
            Asercion.IgualTexto(i, partes[1].Trim(), Texto.Iniciales(partes[0]));
        }
        Console.WriteLine("Resumen: " + Asercion.Pasadas + "/" + Asercion.Total);
    }
}`,
    hints: [
      "¿Por qué conviene encerrar los textos entre corchetes al reportar una falla?",
      "`Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries)` descarta las palabras vacías.",
      "`char.ToUpperInvariant(palabra[0]) + \".\"` produce una cadena: el `+` con un `string` convierte el `char`.",
    ],
    difficulty: "easy",
    xpReward: 25,
    structure: {
      classes: [
        { name: "Texto", methods: [{ name: "Iniciales", paramCount: 1, returnType: "string" }] },
        { name: "Asercion", methods: [{ name: "IgualTexto", paramCount: 3 }] },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "3\nana lopez|A.L.\nJuan Carlos Perez|J.C.P.\nmaria|M\n",
        expectedStdout: "PASA caso 1\nPASA caso 2\nFALLA caso 3: esperado [M], obtenido [M.]\nResumen: 2/3\n",
        description: "Un esperado sin punto",
      },
      {
        visible: false,
        stdin: "1\n  luis   gomez  |L.G.\n",
        expectedStdout: "PASA caso 1\nResumen: 1/1\n",
        description: "Espacios de sobra",
      },
      {
        visible: false,
        stdin: "2\nx y z|XYZ\nbeto|B.\n",
        expectedStdout: "FALLA caso 1: esperado [XYZ], obtenido [X.Y.Z.]\nPASA caso 2\nResumen: 1/2\n",
        description: "Formato distinto al esperado",
      },
    ],
  },
  {
    slug: "pa2-fake-repositorio",
    title: "Inscripciones con repositorio en memoria",
    description:
      "Prueba un servicio que depende de una base de datos sustituyéndola por un fake inyectado por constructor.",
    prompt: `## Inscripciones con repositorio en memoria

- \`interface IRepositorioAlumnos { bool Existe(string matricula); void Guardar(string matricula, string nombre); int Contar(); }\`
- \`RepositorioEnMemoria : IRepositorioAlumnos\`: un **fake** que guarda en un \`Dictionary<string, string>\`.
- \`ServicioInscripcion\` recibe un \`IRepositorioAlumnos\` en el constructor (no lo crea) y ofrece \`string Inscribir(string matricula, string nombre)\`:
  - si la matrícula no tiene exactamente 8 dígitos (\`0\` a \`9\`): \`RECHAZADA matricula: formato\`;
  - si ya existe: \`RECHAZADA matricula: duplicada\`;
  - si no, la guarda y devuelve \`OK matricula\`.

Imprime cada respuesta y al final \`Total: N\` (lo que diga \`Contar()\` del repositorio).

**Entrada**: línea 1 \`n\`; luego \`n\` líneas \`matricula nombre\`.

**Salida** (ejemplo)

\`\`\`
OK 24100001
RECHAZADA 24100001: duplicada
RECHAZADA 2410: formato
OK 24100002
Total: 2
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;

interface IRepositorioAlumnos
{
    bool Existe(string matricula);
    void Guardar(string matricula, string nombre);
    int Contar();
}

// TODO: RepositorioEnMemoria y ServicioInscripcion

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        // TODO
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

interface IRepositorioAlumnos
{
    bool Existe(string matricula);
    void Guardar(string matricula, string nombre);
    int Contar();
}

class RepositorioEnMemoria : IRepositorioAlumnos
{
    private Dictionary<string, string> datos = new Dictionary<string, string>();

    public bool Existe(string matricula) { return datos.ContainsKey(matricula); }
    public void Guardar(string matricula, string nombre) { datos[matricula] = nombre; }
    public int Contar() { return datos.Count; }
}

class ServicioInscripcion
{
    private IRepositorioAlumnos repositorio;

    public ServicioInscripcion(IRepositorioAlumnos repositorio) { this.repositorio = repositorio; }

    private static bool FormatoValido(string matricula)
    {
        if (matricula.Length != 8) return false;
        foreach (char c in matricula)
        {
            if (c < '0' || c > '9') return false;
        }
        return true;
    }

    public string Inscribir(string matricula, string nombre)
    {
        if (!FormatoValido(matricula)) return "RECHAZADA " + matricula + ": formato";
        if (repositorio.Existe(matricula)) return "RECHAZADA " + matricula + ": duplicada";
        repositorio.Guardar(matricula, nombre);
        return "OK " + matricula;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        IRepositorioAlumnos repositorio = new RepositorioEnMemoria();
        ServicioInscripcion servicio = new ServicioInscripcion(repositorio);
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            Console.WriteLine(servicio.Inscribir(partes[0], partes[1]));
        }
        Console.WriteLine("Total: " + repositorio.Contar());
    }
}`,
    hints: [
      "¿Quién decide qué repositorio usa el servicio: el servicio o quien lo construye?",
      "Valida el formato antes de consultar el repositorio.",
      "Compara cada carácter con `'0'` y `'9'` para aceptar sólo dígitos.",
    ],
    difficulty: "medium",
    xpReward: 28,
    structure: {
      classes: [
        {
          name: "IRepositorioAlumnos",
          methods: [{ name: "Existe" }, { name: "Guardar" }, { name: "Contar" }],
        },
        {
          name: "RepositorioEnMemoria",
          extends: "IRepositorioAlumnos",
          stores: [{ type: "Dictionary" }],
        },
        {
          name: "ServicioInscripcion",
          stores: [{ type: "IRepositorioAlumnos" }],
          notStores: [{ type: "RepositorioEnMemoria" }],
          constructors: [{ paramCount: 1 }],
          methods: [{ name: "Inscribir", paramCount: 2, returnType: "string" }],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "4\n24100001 Ana\n24100001 Beto\n2410 Caro\n24100002 Dani\n",
        expectedStdout: "OK 24100001\nRECHAZADA 24100001: duplicada\nRECHAZADA 2410: formato\nOK 24100002\nTotal: 2\n",
        description: "Duplicada y formato",
      },
      {
        visible: false,
        stdin: "1\nABCDEFGH Eva\n",
        expectedStdout: "RECHAZADA ABCDEFGH: formato\nTotal: 0\n",
        description: "Ocho caracteres que no son dígitos",
      },
      {
        visible: false,
        stdin: "3\n00000001 A\n00000002 B\n00000001 C\n",
        expectedStdout: "OK 00000001\nOK 00000002\nRECHAZADA 00000001: duplicada\nTotal: 2\n",
        description: "Ceros a la izquierda",
      },
    ],
  },
  {
    slug: "pa2-reflexion-comparar-objetos",
    title: "Comparador de cambios con reflexión",
    description:
      "Detecta qué propiedades cambiaron entre dos versiones de un objeto sin escribir código específico para cada clase.",
    prompt: `## Comparador de cambios con reflexión

Escribe \`Comparador.Diferencias(object antes, object despues)\` que devuelva una \`List<string>\` con una entrada \`Propiedad: valorAntes -> valorDespues\` por cada propiedad pública cuyo valor cambió, **ordenadas por nombre** (\`StringComparer.Ordinal\`). Compara valores con \`object.Equals(a, b)\`.

Si los objetos son de **tipos distintos**, lanza \`ArgumentException\` con el mensaje \`Tipos distintos: TipoA vs TipoB\`.

\`Diferencias\` no menciona las clases concretas. Ya existen \`Alumno\` (\`Matricula\`, \`Nombre\`, \`Semestre\`, \`Grupo\`) y \`Materia\` (\`Clave\`, \`Nombre\`, \`Creditos\`).

**Entrada**: dos líneas, cada una \`ALUMNO matricula nombre semestre grupo\` o \`MATERIA clave nombre creditos\`.

**Salida**: \`Sin cambios\`; o \`Cambios: k\` y las \`k\` líneas; o el mensaje de la excepción.

\`\`\`
Cambios: 2
Grupo: 3B -> 4B
Semestre: 3 -> 4
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;

class Alumno
{
    public string Matricula { get; set; }
    public string Nombre { get; set; }
    public int Semestre { get; set; }
    public string Grupo { get; set; }
}

class Materia
{
    public string Clave { get; set; }
    public string Nombre { get; set; }
    public int Creditos { get; set; }
}

class Comparador
{
    public static List<string> Diferencias(object antes, object despues)
    {
        // TODO
        return new List<string>();
    }
}

class Program
{
    static object Leer()
    {
        string[] p = Console.ReadLine().Split(' ');
        if (p[0] == "ALUMNO")
        {
            return new Alumno { Matricula = p[1], Nombre = p[2], Semestre = int.Parse(p[3]), Grupo = p[4] };
        }
        return new Materia { Clave = p[1], Nombre = p[2], Creditos = int.Parse(p[3]) };
    }

    static void Main()
    {
        object antes = Leer();
        object despues = Leer();
        // TODO: compara e imprime
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;

class Alumno
{
    public string Matricula { get; set; }
    public string Nombre { get; set; }
    public int Semestre { get; set; }
    public string Grupo { get; set; }
}

class Materia
{
    public string Clave { get; set; }
    public string Nombre { get; set; }
    public int Creditos { get; set; }
}

class Comparador
{
    public static List<string> Diferencias(object antes, object despues)
    {
        Type tipo = antes.GetType();
        if (tipo != despues.GetType())
        {
            throw new ArgumentException("Tipos distintos: " + tipo.Name + " vs " + despues.GetType().Name);
        }

        List<string> cambios = new List<string>();
        foreach (PropertyInfo prop in tipo.GetProperties().OrderBy(x => x.Name, StringComparer.Ordinal))
        {
            object valorAntes = prop.GetValue(antes);
            object valorDespues = prop.GetValue(despues);
            if (!object.Equals(valorAntes, valorDespues))
            {
                cambios.Add(prop.Name + ": " + valorAntes + " -> " + valorDespues);
            }
        }
        return cambios;
    }
}

class Program
{
    static object Leer()
    {
        string[] p = Console.ReadLine().Split(' ');
        if (p[0] == "ALUMNO")
        {
            return new Alumno { Matricula = p[1], Nombre = p[2], Semestre = int.Parse(p[3]), Grupo = p[4] };
        }
        return new Materia { Clave = p[1], Nombre = p[2], Creditos = int.Parse(p[3]) };
    }

    static void Main()
    {
        object antes = Leer();
        object despues = Leer();
        try
        {
            List<string> cambios = Comparador.Diferencias(antes, despues);
            if (cambios.Count == 0)
            {
                Console.WriteLine("Sin cambios");
            }
            else
            {
                Console.WriteLine("Cambios: " + cambios.Count);
                foreach (string cambio in cambios) Console.WriteLine(cambio);
            }
        }
        catch (ArgumentException ex)
        {
            Console.WriteLine(ex.Message);
        }
    }
}`,
    hints: [
      "¿Cómo sabes, sin conocer la clase, qué propiedades tiene un objeto?",
      "Compara los `Type` de ambos objetos antes de recorrer propiedades.",
      "`==` entre dos `object` compara referencias: un `int` en caja nunca sería igual. Usa `object.Equals(a, b)`.",
    ],
    difficulty: "hard",
    xpReward: 32,
    structure: {
      classes: [
        {
          name: "Comparador",
          methods: [{ name: "Diferencias", paramCount: 2, static: true }],
          requiresConstructs: ["GetProperties", "GetValue", "ArgumentException"],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "ALUMNO 24100001 Ana 3 3B\nALUMNO 24100001 Ana 4 4B\n",
        expectedStdout: "Cambios: 2\nGrupo: 3B -> 4B\nSemestre: 3 -> 4\n",
        description: "Cambio de semestre",
      },
      {
        visible: false,
        stdin: "MATERIA PA2 Programacion 8\nMATERIA PA2 Programacion 8\n",
        expectedStdout: "Sin cambios\n",
        description: "Objetos iguales",
      },
      {
        visible: false,
        stdin: "ALUMNO 1 Ana 3 3B\nMATERIA PA2 Programacion 8\n",
        expectedStdout: "Tipos distintos: Alumno vs Materia\n",
        description: "Tipos distintos",
      },
      {
        visible: false,
        stdin: "MATERIA M1 Algebra 6\nMATERIA M2 Calculo 6\n",
        expectedStdout: "Cambios: 2\nClave: M1 -> M2\nNombre: Algebra -> Calculo\n",
        description: "Varias propiedades de texto",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
