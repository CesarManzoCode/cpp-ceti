import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "rechazar-temprano",
  title: "Rechazar temprano y validar en el servidor",
  description:
    "Usa cláusulas de guarda en el servidor: la validación del navegador sólo mejora la experiencia.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# El cliente ayuda; el servidor decide

La validación en el navegador (JavaScript, \`required\`, \`maxlength\`) es cómoda para el usuario, pero **cualquiera la salta**: basta con enviar la petición a mano con otra herramienta.

Por eso el servidor valida **otra vez**, con **cláusulas de guarda**:

- cada regla es un \`if\` que **regresa** un error en cuanto falla;
- la lógica "feliz" queda al final, sin anidar;
- nada se guarda ni se procesa hasta pasar todas las guardas.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static string Procesar(string cantidadTexto)
    {
        int cantidad;
        if (!int.TryParse(cantidadTexto, out cantidad)) return "RECHAZADO: no numerica";
        if (cantidad <= 0) return "RECHAZADO: debe ser positiva";
        return "PROCESADO: " + cantidad;
    }

    static void Main()
    {
        // El formulario del navegador ya "valido", pero alguien envio la peticion a mano:
        Console.WriteLine(Procesar("250"));
        Console.WriteLine(Procesar("-250"));
        Console.WriteLine(Procesar("1e9"));
    }
}`,
      explanation:
        "Cada guarda corta en cuanto encuentra un problema. `1e9` no es un entero para `int.TryParse`, así que se rechaza sin llegar al procesamiento.",
      runnable: true,
      expectedOutput: `PROCESADO: 250
RECHAZADO: debe ser positiva
RECHAZADO: no numerica`,
    },
    {
      type: "quiz",
      question:
        "El formulario de transferencias tiene `min=\"1\"` en HTML. ¿Es suficiente para impedir cantidades negativas?",
      options: [
        "Sí, el navegador no deja escribir negativos",
        "No: alguien puede enviar la petición sin usar el formulario; el servidor debe validar",
        "Sí, si además se usa HTTPS",
        "No, hay que usar un `input` de tipo texto",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "El atacante no está obligado a usar tu formulario.",
        "",
        "HTTPS protege el viaje, no el contenido que el usuario decide mandar.",
        "Cambiar el tipo de `input` no cambia quién decide: sigue siendo el cliente.",
      ],
      explanation: "Todo lo que llega del cliente se trata como no confiable, incluso si \"ya se validó\".",
    },
    {
      type: "fill_blank",
      prompt: "Completa la guarda: si no es número, la función termina de inmediato con el error.",
      template: `int cantidad;
if (!int.TryParse(texto, out cantidad)) {{0}} "RECHAZADO: cantidad no numerica";
if (cantidad < 1 || cantidad > {{1}}) return "RECHAZADO: cantidad fuera de rango";`,
      blanks: [{ answer: "return" }, { answer: "500" }],
      explanation: "El rango permitido en el reto es de 1 a 500.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Transferencia de puntos

Lee \`n\` y después \`n\` peticiones \`origen destino cantidad\`. Aplica las guardas **en este orden**:

1. \`cantidad\` no es entero → \`RECHAZADO: cantidad no numerica\`
2. \`cantidad\` fuera de 1–500 → \`RECHAZADO: cantidad fuera de rango\`
3. \`origen\` igual a \`destino\` → \`RECHAZADO: misma cuenta\`

Si pasa las tres: \`ACEPTADO: <origen> -> <destino> (<cantidad>)\`.

Al final imprime \`Aceptadas: <k>\`.`,
        starterCode: `using System;

class Program
{
    static string Validar(string origen, string destino, string cantidadTexto)
    {
        // TODO: tres guardas y la respuesta de exito
        return "ACEPTADO";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int aceptadas = 0;
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string r = Validar(p[0], p[1], p[2]);
            Console.WriteLine(r);
            // TODO: cuenta las aceptadas
        }
        Console.WriteLine("Aceptadas: " + aceptadas);
    }
}`,
        solutionCode: `using System;

class Program
{
    static string Validar(string origen, string destino, string cantidadTexto)
    {
        int cantidad;
        if (!int.TryParse(cantidadTexto, out cantidad)) return "RECHAZADO: cantidad no numerica";
        if (cantidad < 1 || cantidad > 500) return "RECHAZADO: cantidad fuera de rango";
        if (origen == destino) return "RECHAZADO: misma cuenta";
        return "ACEPTADO: " + origen + " -> " + destino + " (" + cantidad + ")";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int aceptadas = 0;
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string r = Validar(p[0], p[1], p[2]);
            Console.WriteLine(r);
            if (r.StartsWith("ACEPTADO", StringComparison.Ordinal)) aceptadas++;
        }
        Console.WriteLine("Aceptadas: " + aceptadas);
    }
}`,
        hints: [
          "¿Qué guarda debe ir primero para que las siguientes puedan usar `cantidad` como entero?",
          "Cada guarda es `if (...) return \"RECHAZADO: ...\";`.",
          "Cuenta las respuestas que empiezan con `ACEPTADO`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "3\nana luis 100\nana ana 50\nluis ana 900\n",
            expectedStdout:
              "ACEPTADO: ana -> luis (100)\nRECHAZADO: misma cuenta\nRECHAZADO: cantidad fuera de rango\nAceptadas: 1\n",
            visible: true,
            description: "Aceptada, misma cuenta y fuera de rango",
          },
          {
            stdin: "3\nana luis -5\nana luis abc\nana luis 500\n",
            expectedStdout:
              "RECHAZADO: cantidad fuera de rango\nRECHAZADO: cantidad no numerica\nACEPTADO: ana -> luis (500)\nAceptadas: 1\n",
            visible: false,
            description: "Negativa, texto y frontera superior",
          },
          {
            stdin: "2\nx x abc\ny z 1\n",
            expectedStdout: "RECHAZADO: cantidad no numerica\nACEPTADO: y -> z (1)\nAceptadas: 1\n",
            visible: false,
            description: "El orden de las guardas importa",
          },
        ],
      },
    },
  ],
});
