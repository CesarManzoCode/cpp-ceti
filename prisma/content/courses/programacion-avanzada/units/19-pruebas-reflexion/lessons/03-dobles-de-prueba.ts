import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "dobles-de-prueba",
  title: "Dobles de prueba e inyección de dependencias",
  description:
    "Aísla la clase que pruebas sustituyendo sus dependencias (reloj, correo, base de datos) por stubs, fakes y espías que recibe en el constructor.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Probar sin reloj, sin red y sin base de datos

\`Cafeteria.EstaAbierta()\` depende de la hora actual. Si usa \`DateTime.Now\` por dentro, la prueba da un resultado distinto según cuándo la corras.

La solución: que la clase **reciba** sus dependencias como interfaces (**inyección de dependencias** por constructor):

\`\`\`csharp
public Cafeteria(IReloj reloj) { this.reloj = reloj; }
\`\`\`

En producción le pasas el reloj real; en la prueba, un **doble**:

| Doble | Qué hace |
| --- | --- |
| **Stub** | devuelve datos fijos (\`RelojFijo(10)\`) |
| **Fake** | implementación simple pero funcional (repositorio en memoria) |
| **Espía** | registra cómo lo llamaron para verificarlo después |

La clase probada no sabe si habla con el real o con el doble: sólo conoce la interfaz. Es el mismo principio de inversión de dependencias que ya usaste con Strategy.`,
    },
    {
      type: "code_example",
      code: `using System;

interface IReloj
{
    int Hora();
}

class RelojFijo : IReloj
{
    private int hora;
    public RelojFijo(int hora) { this.hora = hora; }
    public int Hora() { return hora; }
}

class Cafeteria
{
    private IReloj reloj;

    public Cafeteria(IReloj reloj) { this.reloj = reloj; }

    public bool EstaAbierta()
    {
        int h = reloj.Hora();
        return h >= 7 && h < 15;
    }
}

class Program
{
    static void Main()
    {
        Console.WriteLine(new Cafeteria(new RelojFijo(6)).EstaAbierta());
        Console.WriteLine(new Cafeteria(new RelojFijo(10)).EstaAbierta());
        Console.WriteLine(new Cafeteria(new RelojFijo(15)).EstaAbierta());
    }
}`,
      explanation:
        "Con un stub probamos las 6, las 10 y las 15 en cualquier momento del día; el resultado siempre es el mismo.",
      runnable: true,
      expectedOutput: `False
True
False`,
    },
    {
      type: "quiz",
      question: "¿Qué cambio hace que `Cafeteria` se pueda probar con un `RelojFijo`?",
      options: [
        "Declarar `EstaAbierta` como `static`.",
        "Recibir un `IReloj` en el constructor en lugar de leer `DateTime.Now` adentro.",
        "Heredar de `RelojFijo`.",
        "Usar un `try/catch` alrededor de la hora.",
      ],
      correctIndex: 1,
      explanation:
        "Si la clase crea o consulta su dependencia por su cuenta, no hay forma de sustituirla.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada doble con su uso.",
      pairs: [
        { left: "Stub", right: "RelojFijo que siempre dice las 10" },
        { left: "Fake", right: "Repositorio guardado en un Dictionary" },
        { left: "Espía", right: "Notificador que anota cada mensaje enviado" },
      ],
      explanation: "Los tres sustituyen dependencias reales; cambian en lo que ofrecen a la prueba.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la clase para que reciba su dependencia por constructor.",
      template: `class Recordatorio
{
    private {{0}} notificador;

    public Recordatorio(INotificador notificador)
    {
        {{1}}.notificador = notificador;
    }
}`,
      blanks: [{ answer: "INotificador" }, { answer: "this" }],
      explanation: "El campo es de tipo interfaz y se llena con lo que llega al constructor.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Verificar avisos de adeudo con un espía

- \`interface INotificador { void Enviar(string destino, string mensaje); }\`
- \`NotificadorEspia : INotificador\` no envía nada: guarda cada llamada como \`destino | mensaje\` en una lista pública \`Llamadas\`.
- \`ServicioAdeudos\` recibe un \`INotificador\` en el constructor (no crea el espía) y tiene \`Revisar(string matricula, int adeudo)\`:
  - si \`adeudo > 0\` envía a la matrícula \`Adeudo: X\`;
  - si además \`adeudo > 1000\` envía a \`TESORERIA\` el mensaje con la matrícula.

Revisa a todos los alumnos usando el espía y después **verifica** lo que registró: imprime \`Llamadas: N\` y cada llamada en orden.

**Entrada**: línea 1 \`n\`; luego \`n\` líneas \`matricula adeudo\`.

**Salida** (ejemplo)

\`\`\`
Llamadas: 3
A2 | Adeudo: 1500
TESORERIA | A2
A3 | Adeudo: 200
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;

interface INotificador
{
    void Enviar(string destino, string mensaje);
}

// TODO: NotificadorEspia y ServicioAdeudos

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        // TODO: crea el espía, inyéctalo, revisa y verifica
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

interface INotificador
{
    void Enviar(string destino, string mensaje);
}

class NotificadorEspia : INotificador
{
    public List<string> Llamadas = new List<string>();

    public void Enviar(string destino, string mensaje)
    {
        Llamadas.Add(destino + " | " + mensaje);
    }
}

class ServicioAdeudos
{
    private INotificador notificador;

    public ServicioAdeudos(INotificador notificador) { this.notificador = notificador; }

    public void Revisar(string matricula, int adeudo)
    {
        if (adeudo <= 0) return;
        notificador.Enviar(matricula, "Adeudo: " + adeudo);
        if (adeudo > 1000) notificador.Enviar("TESORERIA", matricula);
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        NotificadorEspia espia = new NotificadorEspia();
        ServicioAdeudos servicio = new ServicioAdeudos(espia);
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            servicio.Revisar(partes[0], int.Parse(partes[1]));
        }

        Console.WriteLine("Llamadas: " + espia.Llamadas.Count);
        foreach (string llamada in espia.Llamadas) Console.WriteLine(llamada);
    }
}`,
        hints: [
          "¿Qué tipo debe tener el campo de `ServicioAdeudos` para aceptar tanto el espía como un notificador real?",
          "`Main` conserva una referencia al espía para consultar `Llamadas` después.",
          "1000 exacto no avisa a tesorería: la condición es `> 1000`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            { name: "INotificador", methods: [{ name: "Enviar", paramCount: 2 }] },
            { name: "NotificadorEspia", extends: "INotificador" },
            {
              name: "ServicioAdeudos",
              stores: [{ type: "INotificador" }],
              notStores: [{ type: "NotificadorEspia" }],
              constructors: [{ paramCount: 1 }],
              methods: [{ name: "Revisar", paramCount: 2 }],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "3\nA1 0\nA2 1500\nA3 200\n",
            expectedStdout: "Llamadas: 3\nA2 | Adeudo: 1500\nTESORERIA | A2\nA3 | Adeudo: 200\n",
            description: "Sin adeudo, adeudo grande y adeudo chico",
          },
          {
            visible: false,
            stdin: "2\nB1 0\nB2 0\n",
            expectedStdout: "Llamadas: 0\n",
            description: "Nadie debe",
          },
          {
            visible: false,
            stdin: "2\nC1 1000\nC2 1001\n",
            expectedStdout: "Llamadas: 3\nC1 | Adeudo: 1000\nC2 | Adeudo: 1001\nTESORERIA | C2\n",
            description: "Borde de 1000",
          },
        ],
      },
    },
  ],
});
