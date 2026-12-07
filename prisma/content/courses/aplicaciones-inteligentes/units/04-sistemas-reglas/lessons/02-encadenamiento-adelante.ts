import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "encadenamiento-hacia-adelante",
  title: "Encadenamiento hacia adelante",
  description:
    "Programa el motor que dispara reglas en pasadas sucesivas hasta que ya no aparece ningún hecho nuevo.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# De los datos a las conclusiones

En el **encadenamiento hacia adelante** el motor parte de los hechos y deriva todo lo que pueda:

1. Recorre las reglas **en orden** (una **pasada**).
2. Si una regla se cumple y su conclusión **aún no** es un hecho, agrégala. El hecho nuevo **ya cuenta** para las reglas siguientes de esa misma pasada.
3. Repite pasadas mientras alguna haya agregado algo. Termina cuando una pasada completa no agrega nada (**punto fijo**).

Así, \`a\` + (\`a => b\`, \`b => c\`) produce \`b\` y luego \`c\`: las conclusiones se **encadenan**.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;
using System.Linq;

class Regla
{
    public string[] Condiciones;
    public string Conclusion;

    public Regla(string[] condiciones, string conclusion)
    {
        Condiciones = condiciones;
        Conclusion = conclusion;
    }
}

class Program
{
    static void Main()
    {
        HashSet<string> hechos = new HashSet<string> { "a" };
        List<Regla> reglas = new List<Regla>();
        reglas.Add(new Regla(new string[] { "b" }, "c"));
        reglas.Add(new Regla(new string[] { "a" }, "b"));
        reglas.Add(new Regla(new string[] { "c", "a" }, "d"));

        int pasada = 0;
        bool cambio = true;
        while (cambio)
        {
            cambio = false;
            pasada++;
            foreach (Regla r in reglas)
            {
                if (r.Condiciones.All(c => hechos.Contains(c)) && !hechos.Contains(r.Conclusion))
                {
                    hechos.Add(r.Conclusion);
                    cambio = true;
                    Console.WriteLine("+ " + r.Conclusion + " (pasada " + pasada + ")");
                }
            }
        }
        Console.WriteLine("Hechos finales: " + hechos.Count);
    }
}`,
      explanation:
        "En la pasada 1 la regla `b => c` todavía no puede dispararse; `a => b` sí. En la pasada 2, ya con `b`, salen `c` y enseguida `d`. La pasada 3 no agrega nada y el ciclo termina.",
      runnable: true,
      expectedOutput: `+ b (pasada 1)
+ c (pasada 2)
+ d (pasada 2)
Hechos finales: 4`,
    },
    {
      type: "quiz",
      question: "¿Cuándo se detiene el encadenamiento hacia adelante?",
      options: [
        "Cuando se dispara la primera regla.",
        "Cuando una pasada completa sobre todas las reglas no agrega ningún hecho nuevo.",
        "Después de exactamente tantas pasadas como reglas haya.",
        "Cuando la base de hechos tiene más elementos que reglas.",
      ],
      correctIndex: 1,
      explanation:
        "Ese es el punto fijo: ninguna regla puede aportar algo que no se sepa ya. Como cada pasada útil agrega al menos un hecho, el ciclo siempre termina.",
    },
    {
      type: "code_completion",
      prompt: "Ordena el motor de encadenamiento hacia adelante.",
      lines: [
        "bool cambio = true;",
        "while (cambio)",
        "{",
        "    cambio = false;",
        "    foreach (Regla r in reglas) if (Aplica(r)) { hechos.Add(r.Conclusion); cambio = true; }",
        "}",
      ],
      explanation: "`cambio` se reinicia al inicio de cada pasada y se enciende si alguna regla aportó algo.",
    },
    {
      type: "fill_blank",
      prompt:
        "Una regla aplica si se cumplen sus condiciones y su conclusión **no** es ya un hecho. Al dispararla, marca que hubo cambio.",
      template: `if (r.Condiciones.All(c => hechos.Contains(c)) && {{0}}hechos.Contains(r.Conclusion))
{
    hechos.Add(r.Conclusion);
    cambio = {{1}};
}`,
      blanks: [
        { answer: "!", hint: "Negación lógica." },
        { answer: "true", hint: "Sí hubo cambio." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Motor de inferencia del taller mecánico

Implementa el encadenamiento hacia adelante exactamente como en la teoría: pasadas en orden; un hecho nuevo cuenta de inmediato para las reglas siguientes; repetir hasta que una pasada no agregue nada.

**Entrada**
- Línea 1: hechos iniciales separados por espacio.
- Línea 2: \`n\`.
- Siguientes \`n\` líneas: reglas \`c1 c2 ... => conclusion\`.

**Salida**
- Cada hecho nuevo, en el orden en que se deriva: \`+ hecho\`.
- Al final: \`Total: k\` (hechos iniciales + derivados).`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Regla
{
    public string[] Condiciones;
    public string Conclusion;

    public Regla(string linea)
    {
        string[] partes = linea.Split(new string[] { "=>" }, StringSplitOptions.None);
        Condiciones = partes[0].Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        Conclusion = partes[1].Trim();
    }
}

class Program
{
    static void Main()
    {
        HashSet<string> hechos = new HashSet<string>(
            Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
        int n = int.Parse(Console.ReadLine());
        List<Regla> reglas = new List<Regla>();
        for (int i = 0; i < n; i++) reglas.Add(new Regla(Console.ReadLine()));

        // TODO: encadenamiento hacia adelante
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Regla
{
    public string[] Condiciones;
    public string Conclusion;

    public Regla(string linea)
    {
        string[] partes = linea.Split(new string[] { "=>" }, StringSplitOptions.None);
        Condiciones = partes[0].Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        Conclusion = partes[1].Trim();
    }
}

class Program
{
    static void Main()
    {
        HashSet<string> hechos = new HashSet<string>(
            Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
        int n = int.Parse(Console.ReadLine());
        List<Regla> reglas = new List<Regla>();
        for (int i = 0; i < n; i++) reglas.Add(new Regla(Console.ReadLine()));

        bool cambio = true;
        while (cambio)
        {
            cambio = false;
            foreach (Regla r in reglas)
            {
                if (r.Condiciones.All(c => hechos.Contains(c)) && !hechos.Contains(r.Conclusion))
                {
                    hechos.Add(r.Conclusion);
                    cambio = true;
                    Console.WriteLine("+ " + r.Conclusion);
                }
            }
        }
        Console.WriteLine("Total: " + hechos.Count);
    }
}`,
        hints: [
          "¿Qué variable te dice si vale la pena hacer otra pasada?",
          "Agrega el hecho en cuanto la regla dispara; no esperes al final de la pasada.",
          "Una regla cuya conclusión ya es un hecho no se vuelve a imprimir.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: "motor_no_arranca luces_debiles\n4\nbateria_baja => cargar_bateria\nmotor_no_arranca luces_debiles => bateria_baja\ncargar_bateria => revisar_alternador\nmotor_no_arranca gasolina_vacia => cargar_gasolina\n",
            expectedStdout: "+ bateria_baja\n+ cargar_bateria\n+ revisar_alternador\nTotal: 5\n",
            visible: true,
            description: "Dos pasadas útiles",
          },
          {
            stdin: "a\n1\nb => c\n",
            expectedStdout: "Total: 1\n",
            visible: false,
            description: "Nada se dispara",
          },
          {
            stdin: "a\n3\na => b\nb => c\nc => d\n",
            expectedStdout: "+ b\n+ c\n+ d\nTotal: 4\n",
            visible: false,
            description: "Cadena en una sola pasada",
          },
          {
            stdin: "a\n3\nc => d\na => c\na => b\n",
            expectedStdout: "+ c\n+ b\n+ d\nTotal: 4\n",
            visible: false,
            description: "El orden de las reglas define el orden de derivación",
          },
          {
            stdin: "x y\n2\nx => y\ny => z\n",
            expectedStdout: "+ z\nTotal: 3\n",
            visible: false,
            description: "Conclusión que ya era hecho",
          },
        ],
      },
    },
  ],
});
