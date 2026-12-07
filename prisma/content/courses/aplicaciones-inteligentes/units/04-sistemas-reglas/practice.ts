import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "ai-encadenamiento-atras",
    title: "Encadenamiento hacia atrás",
    description: "Prueba una meta buscando reglas que la concluyan y probando sus condiciones recursivamente.",
    prompt: `## ¿Se puede demostrar la meta?

En el **encadenamiento hacia atrás** se parte de la meta:

- Si la meta es un hecho → se demuestra.
- Si no, se buscan (en orden) las reglas cuya conclusión es la meta; basta una regla con **todas** sus condiciones demostrables (recursivamente).
- Para no ciclar: si al intentar demostrar algo vuelves a pedir esa misma meta mientras aún la estás probando, esa rama falla.

**Entrada**
- Línea 1: hechos.
- Línea 2: \`n\`.
- Siguientes \`n\` líneas: \`c1 c2 ... => conclusion\`.
- Última línea: la meta.

**Salida**
- \`Meta: SI\` o \`Meta: NO\`.`,
    starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static HashSet<string> hechos;
    static List<string[]> condiciones = new List<string[]>();
    static List<string> conclusiones = new List<string>();
    static HashSet<string> enProceso = new HashSet<string>();

    static bool Probar(string meta)
    {
        // TODO
        return false;
    }

    static void Main()
    {
        hechos = new HashSet<string>(
            Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(new string[] { "=>" }, StringSplitOptions.None);
            condiciones.Add(partes[0].Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
            conclusiones.Add(partes[1].Trim());
        }
        string meta = Console.ReadLine().Trim();
        Console.WriteLine("Meta: " + (Probar(meta) ? "SI" : "NO"));
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static HashSet<string> hechos;
    static List<string[]> condiciones = new List<string[]>();
    static List<string> conclusiones = new List<string>();
    static HashSet<string> enProceso = new HashSet<string>();

    static bool Probar(string meta)
    {
        if (hechos.Contains(meta)) return true;
        if (enProceso.Contains(meta)) return false;
        enProceso.Add(meta);
        bool demostrada = false;
        for (int i = 0; i < conclusiones.Count && !demostrada; i++)
        {
            if (conclusiones[i] != meta) continue;
            if (condiciones[i].All(c => Probar(c))) demostrada = true;
        }
        enProceso.Remove(meta);
        return demostrada;
    }

    static void Main()
    {
        hechos = new HashSet<string>(
            Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(new string[] { "=>" }, StringSplitOptions.None);
            condiciones.Add(partes[0].Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
            conclusiones.Add(partes[1].Trim());
        }
        string meta = Console.ReadLine().Trim();
        Console.WriteLine("Meta: " + (Probar(meta) ? "SI" : "NO"));
    }
}`,
    hints: [
      "¿Cuál es el caso base de la recursión?",
      "Recorre las reglas cuya conclusión es la meta y prueba `condiciones[i].All(c => Probar(c))`.",
      "Usa `enProceso` para cortar ciclos como `b => c` y `c => b`; quita la meta del conjunto al terminar.",
    ],
    difficulty: "hard",
    xpReward: 30,
    testCases: [
      {
        stdin: "fiebre tos\n3\nfiebre tos => gripe\ngripe => reposo\ncontacto => covid\nreposo\n",
        expectedStdout: "Meta: SI\n",
        visible: true,
        description: "Dos niveles de reglas",
      },
      {
        stdin: "a\n2\nb => c\nc => b\nc\n",
        expectedStdout: "Meta: NO\n",
        visible: false,
        description: "Ciclo entre reglas",
      },
      {
        stdin: "x\n0\nx\n",
        expectedStdout: "Meta: SI\n",
        visible: false,
        description: "La meta ya es un hecho",
      },
      {
        stdin: "a\n3\na b => d\nc => b\na => c\nd\n",
        expectedStdout: "Meta: SI\n",
        visible: false,
        description: "Las reglas útiles aparecen después",
      },
      {
        stdin: "a\n2\na x => g\na => y\ng\n",
        expectedStdout: "Meta: NO\n",
        visible: false,
        description: "Una condición imposible",
      },
    ],
  },
  {
    slug: "ai-reglas-prioridad",
    title: "Ciclo con prioridades",
    description: "Dispara una regla por ciclo eligiendo la de mayor prioridad entre las aplicables.",
    prompt: `## Sistema de alarmas con prioridades

Cada regla tiene una prioridad. En cada **ciclo**:
1. Las reglas aplicables son las que cumplen sus condiciones y cuya conclusión **aún no** es un hecho.
2. Se dispara **una sola**: la de mayor prioridad; empate → la que aparece primero.
3. Su conclusión se agrega a los hechos.

Repite hasta que no haya reglas aplicables.

**Entrada**
- Línea 1: hechos.
- Línea 2: \`n\`.
- Siguientes \`n\` líneas: \`prioridad: c1 c2 ... => conclusion\`.

**Salida**
- Una línea por disparo: \`k. conclusion\` (k empieza en 1).
- Si ninguna regla se dispara: \`Ninguna regla aplica\`.`,
    starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        HashSet<string> hechos = new HashSet<string>(
            Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
        int n = int.Parse(Console.ReadLine());
        int[] prioridad = new int[n];
        string[][] condiciones = new string[n][];
        string[] conclusiones = new string[n];
        for (int i = 0; i < n; i++)
        {
            string linea = Console.ReadLine();
            int dosPuntos = linea.IndexOf(':');
            prioridad[i] = int.Parse(linea.Substring(0, dosPuntos));
            string[] partes = linea.Substring(dosPuntos + 1).Split(new string[] { "=>" }, StringSplitOptions.None);
            condiciones[i] = partes[0].Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            conclusiones[i] = partes[1].Trim();
        }
        // TODO: ciclos de reconocer y actuar
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        HashSet<string> hechos = new HashSet<string>(
            Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
        int n = int.Parse(Console.ReadLine());
        int[] prioridad = new int[n];
        string[][] condiciones = new string[n][];
        string[] conclusiones = new string[n];
        for (int i = 0; i < n; i++)
        {
            string linea = Console.ReadLine();
            int dosPuntos = linea.IndexOf(':');
            prioridad[i] = int.Parse(linea.Substring(0, dosPuntos));
            string[] partes = linea.Substring(dosPuntos + 1).Split(new string[] { "=>" }, StringSplitOptions.None);
            condiciones[i] = partes[0].Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            conclusiones[i] = partes[1].Trim();
        }

        int disparos = 0;
        while (true)
        {
            int elegida = -1;
            for (int i = 0; i < n; i++)
            {
                bool aplica = condiciones[i].All(c => hechos.Contains(c)) && !hechos.Contains(conclusiones[i]);
                if (aplica && (elegida == -1 || prioridad[i] > prioridad[elegida])) elegida = i;
            }
            if (elegida == -1) break;
            hechos.Add(conclusiones[elegida]);
            disparos++;
            Console.WriteLine(disparos + ". " + conclusiones[elegida]);
        }
        if (disparos == 0) Console.WriteLine("Ninguna regla aplica");
    }
}`,
    hints: [
      "¿En qué se diferencia de una pasada del encadenamiento normal? Aquí sólo se dispara UNA regla por ciclo.",
      "En cada ciclo recorre todas las reglas y quédate con la aplicable de mayor prioridad (usa `>` para respetar el empate).",
      "Separa la prioridad con `IndexOf(':')` y `Substring`.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: "humo\n3\n1: humo => abrir_ventanas\n5: humo => activar_alarma\n3: activar_alarma => llamar_bomberos\n",
        expectedStdout: "1. activar_alarma\n2. llamar_bomberos\n3. abrir_ventanas\n",
        visible: true,
        description: "La regla derivada gana a la de baja prioridad",
      },
      {
        stdin: "a\n2\n2: a => b\n2: a => c\n",
        expectedStdout: "1. b\n2. c\n",
        visible: false,
        description: "Empate de prioridad",
      },
      {
        stdin: "a\n1\n1: z => b\n",
        expectedStdout: "Ninguna regla aplica\n",
        visible: false,
        description: "Nada aplica",
      },
      {
        stdin: "a\n3\n1: a => b\n9: b => c\n4: a => d\n",
        expectedStdout: "1. d\n2. b\n3. c\n",
        visible: false,
        description: "La prioridad alta espera a su condición",
      },
    ],
  },
  {
    slug: "ai-explicacion-meta",
    title: "¿Por qué concluiste eso?",
    description: "Registra qué regla derivó cada hecho y explica una meta como un árbol de razones.",
    prompt: `## Módulo de explicación

Ejecuta el encadenamiento hacia adelante (pasadas en orden; cada hecho nuevo cuenta de inmediato) guardando, para cada hecho derivado, las condiciones de la regla que lo derivó. Después explica la meta.

**Explicar(h)**: si \`h\` es un hecho inicial o ya fue explicado, no imprime nada. Si no, imprime \`h <- c1, c2\` (condiciones de su regla separadas por \`, \`) y luego explica cada condición en orden.

**Entrada**
- Línea 1: hechos iniciales.
- Línea 2: \`n\`.
- Siguientes \`n\` líneas: \`c1 c2 ... => conclusion\`.
- Última línea: la meta.

**Salida**
- Si la meta es un hecho inicial: \`<meta> es un hecho inicial\`.
- Si la meta no se dedujo: \`NO SE DEDUJO <meta>\`.
- Si se dedujo: las líneas de la explicación.`,
    starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static HashSet<string> iniciales;
    static Dictionary<string, string[]> razon = new Dictionary<string, string[]>();
    static HashSet<string> explicados = new HashSet<string>();

    static void Explicar(string h)
    {
        // TODO
    }

    static void Main()
    {
        iniciales = new HashSet<string>(
            Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
        HashSet<string> hechos = new HashSet<string>(iniciales);
        int n = int.Parse(Console.ReadLine());
        List<string[]> condiciones = new List<string[]>();
        List<string> conclusiones = new List<string>();
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(new string[] { "=>" }, StringSplitOptions.None);
            condiciones.Add(partes[0].Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
            conclusiones.Add(partes[1].Trim());
        }
        string meta = Console.ReadLine().Trim();
        // TODO
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static HashSet<string> iniciales;
    static Dictionary<string, string[]> razon = new Dictionary<string, string[]>();
    static HashSet<string> explicados = new HashSet<string>();

    static void Explicar(string h)
    {
        if (iniciales.Contains(h) || explicados.Contains(h)) return;
        explicados.Add(h);
        string[] conds = razon[h];
        Console.WriteLine(h + " <- " + string.Join(", ", conds));
        foreach (string c in conds) Explicar(c);
    }

    static void Main()
    {
        iniciales = new HashSet<string>(
            Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
        HashSet<string> hechos = new HashSet<string>(iniciales);
        int n = int.Parse(Console.ReadLine());
        List<string[]> condiciones = new List<string[]>();
        List<string> conclusiones = new List<string>();
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(new string[] { "=>" }, StringSplitOptions.None);
            condiciones.Add(partes[0].Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
            conclusiones.Add(partes[1].Trim());
        }
        string meta = Console.ReadLine().Trim();

        bool cambio = true;
        while (cambio)
        {
            cambio = false;
            for (int i = 0; i < n; i++)
            {
                if (condiciones[i].All(c => hechos.Contains(c)) && !hechos.Contains(conclusiones[i]))
                {
                    hechos.Add(conclusiones[i]);
                    razon[conclusiones[i]] = condiciones[i];
                    cambio = true;
                }
            }
        }

        if (iniciales.Contains(meta)) Console.WriteLine(meta + " es un hecho inicial");
        else if (!hechos.Contains(meta)) Console.WriteLine("NO SE DEDUJO " + meta);
        else Explicar(meta);
    }
}`,
    hints: [
      "¿Qué estructura relaciona cada hecho derivado con las condiciones que lo produjeron?",
      "Usa `Dictionary<string, string[]> razon` y llénalo en el momento del disparo.",
      "`Explicar` es recursiva: imprime la línea del hecho y después llama a `Explicar` para cada condición.",
    ],
    difficulty: "hard",
    xpReward: 32,
    testCases: [
      {
        stdin: "fiebre tos contacto\n3\nfiebre tos => gripe\ngripe contacto => aislamiento\naislamiento => justificante\njustificante\n",
        expectedStdout: "justificante <- aislamiento\naislamiento <- gripe, contacto\ngripe <- fiebre, tos\n",
        visible: true,
        description: "Cadena de tres reglas",
      },
      {
        stdin: "a\n1\nb => c\nc\n",
        expectedStdout: "NO SE DEDUJO c\n",
        visible: false,
        description: "Meta no deducida",
      },
      {
        stdin: "a b\n3\na => c\nb => d\nc d => e\ne\n",
        expectedStdout: "e <- c, d\nc <- a\nd <- b\n",
        visible: false,
        description: "Dos ramas",
      },
      {
        stdin: "a\n1\na => b\na\n",
        expectedStdout: "a es un hecho inicial\n",
        visible: false,
        description: "Meta inicial",
      },
      {
        stdin: "p\n3\np => q\nq => r\nq r => s\ns\n",
        expectedStdout: "s <- q, r\nq <- p\nr <- q\n",
        visible: false,
        description: "Una razón compartida se explica una sola vez",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
