import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "artefactos-compromisos",
  title: "Artefactos y sus compromisos",
  description:
    "Relaciona cada artefacto con su compromiso y modela la Definition of Done como una clase.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `Scrum tiene tres **artefactos** y cada uno tiene un **compromiso** que le da dirección:

| Artefacto | Compromiso | Para qué sirve |
| --- | --- | --- |
| Product Backlog | **Objetivo del producto** | Hacia dónde va el producto a largo plazo |
| Sprint Backlog | **Objetivo del sprint** | Por qué vale la pena este sprint |
| Incremento | **Definition of Done (DoD)** | Cuándo algo está realmente terminado |

La **DoD** es una lista de criterios de calidad (código revisado, pruebas en verde, integrado…). Un elemento sólo forma parte del incremento cuando cumple **todos** los criterios.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Artefacto
{
    public string Nombre { get; private set; }
    public string Compromiso { get; private set; }

    public Artefacto(string nombre, string compromiso)
    {
        Nombre = nombre;
        Compromiso = compromiso;
    }
}

class Program
{
    static void Main()
    {
        List<Artefacto> artefactos = new List<Artefacto>();
        artefactos.Add(new Artefacto("Product Backlog", "Objetivo del producto"));
        artefactos.Add(new Artefacto("Sprint Backlog", "Objetivo del sprint"));
        artefactos.Add(new Artefacto("Incremento", "Definition of Done"));

        foreach (Artefacto a in artefactos)
        {
            Console.WriteLine(a.Nombre + " -> " + a.Compromiso);
        }
    }
}`,
      explanation: "Cada objeto guarda el artefacto junto con su compromiso: nunca viajan separados.",
      runnable: true,
      expectedOutput: `Product Backlog -> Objetivo del producto
Sprint Backlog -> Objetivo del sprint
Incremento -> Definition of Done`,
    },
    {
      type: "matching",
      prompt: "Empareja cada artefacto con su compromiso.",
      pairs: [
        { left: "Product Backlog", right: "Objetivo del producto" },
        { left: "Sprint Backlog", right: "Objetivo del sprint" },
        { left: "Incremento", right: "Definition of Done" },
      ],
      explanation: "El compromiso es la vara con la que se mide cada artefacto.",
    },
    {
      type: "quiz",
      question: "¿Cuándo un elemento del backlog pasa a formar parte del incremento?",
      options: [
        "Cuando el código compila",
        "Cuando cumple todos los criterios de la Definition of Done",
        "Cuando el Scrum Master lo aprueba",
        "Cuando termina el sprint, sin importar su estado",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Compilar es sólo uno de los criterios posibles.",
        "",
        "La DoD no depende de la opinión de una persona.",
        "Lo que no cumple la DoD regresa al Product Backlog.",
      ],
      explanation: "La DoD es el umbral de calidad compartido: o se cumple completa, o no está terminado.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el método `Cumple`: busca cada criterio en la lista de hechos con el método de `List<string>` adecuado y devuelve el resultado correcto.",
      template: `public bool Cumple(List<string> hechos)
{
    foreach (string criterio in criterios)
    {
        if (!hechos.{{0}}(criterio))
        {
            return {{1}};
        }
    }
    return {{2}};
}`,
      blanks: [{ answer: "Contains" }, { answer: "false" }, { answer: "true" }],
      explanation: "Basta un criterio faltante para devolver `false`; sólo si se revisan todos se devuelve `true`.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## La Definition of Done como clase

Implementa la clase \`DefinicionDeTerminado\`:
- un campo privado \`List<string> criterios\`;
- un constructor que recibe la lista de criterios;
- el método \`public bool Cumple(List<string> hechos)\`, que devuelve \`true\` sólo si **todos** los criterios están en \`hechos\`.

**Entrada:**
1. Una línea con los criterios de la DoD separados por coma.
2. Una línea con \`n\`.
3. \`n\` líneas \`ID|hecho1,hecho2,...\` (la parte después de \`|\` puede estar vacía).

**Salida:** una línea por elemento: \`ID: INCREMENTO\` si cumple la DoD, o \`ID: NO TERMINADO\` si no.`,
        starterCode: `using System;
using System.Collections.Generic;

class DefinicionDeTerminado
{
    private List<string> criterios;

    public DefinicionDeTerminado(List<string> criterios)
    {
        this.criterios = criterios;
    }

    public bool Cumple(List<string> hechos)
    {
        // TODO: revisa que cada criterio esté en hechos
        return false;
    }
}

class Program
{
    static void Main()
    {
        List<string> criterios = new List<string>(Console.ReadLine().Split(','));
        DefinicionDeTerminado dod = new DefinicionDeTerminado(criterios);
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split('|');
            List<string> hechos = new List<string>(partes[1].Split(','));
            // TODO: imprime ID: INCREMENTO o ID: NO TERMINADO
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class DefinicionDeTerminado
{
    private List<string> criterios;

    public DefinicionDeTerminado(List<string> criterios)
    {
        this.criterios = criterios;
    }

    public bool Cumple(List<string> hechos)
    {
        foreach (string criterio in criterios)
        {
            if (!hechos.Contains(criterio))
            {
                return false;
            }
        }
        return true;
    }
}

class Program
{
    static void Main()
    {
        List<string> criterios = new List<string>(Console.ReadLine().Split(','));
        DefinicionDeTerminado dod = new DefinicionDeTerminado(criterios);
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split('|');
            List<string> hechos = new List<string>(partes[1].Split(','));
            string resultado = dod.Cumple(hechos) ? "INCREMENTO" : "NO TERMINADO";
            Console.WriteLine(partes[0] + ": " + resultado);
        }
    }
}`,
        hints: [
          "¿Basta con que falte un solo criterio para que algo no esté terminado?",
          "Recorre `criterios` (no `hechos`): lo que importa es que cada criterio aparezca.",
          "Un hecho extra que no está en la DoD no estorba.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "DefinicionDeTerminado",
              fields: [{ name: "criterios", visibility: "private" }],
              constructors: [{ paramCount: 1 }],
              methods: [{ name: "Cumple", returnType: "bool", paramCount: 1 }],
            },
          ],
        },
        testCases: [
          {
            stdin: "codigo,pruebas,revision\n2\nH1|codigo,revision,pruebas\nH2|codigo,pruebas\n",
            expectedStdout: "H1: INCREMENTO\nH2: NO TERMINADO\n",
            visible: true,
            description: "Orden distinto y un criterio faltante",
          },
          {
            stdin: "pruebas\n3\nH7|pruebas\nH8|\nH9|codigo\n",
            expectedStdout: "H7: INCREMENTO\nH8: NO TERMINADO\nH9: NO TERMINADO\n",
            visible: false,
            description: "Sin hechos registrados",
          },
          {
            stdin: "codigo,documentacion\n1\nA1|documentacion,codigo,extra\n",
            expectedStdout: "A1: INCREMENTO\n",
            visible: false,
            description: "Hechos de más no estorban",
          },
        ],
      },
    },
  ],
});
