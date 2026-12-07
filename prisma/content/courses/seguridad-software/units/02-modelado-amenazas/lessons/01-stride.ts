import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "stride",
  title: "STRIDE: seis preguntas para encontrar amenazas",
  description:
    "Usa STRIDE para nombrar amenazas y saber qué propiedad de seguridad rompe cada una.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# STRIDE

Modelar amenazas es preguntarse **qué puede salir mal** antes de escribir el código. STRIDE da seis preguntas:

| Letra | Amenaza | Propiedad que rompe |
| --- | --- | --- |
| **S** | Suplantación (*Spoofing*) | Autenticación |
| **T** | Manipulación (*Tampering*) | Integridad |
| **R** | Repudio (*Repudiation*) | No repudio |
| **I** | Divulgación de información | Confidencialidad |
| **D** | Denegación de servicio | Disponibilidad |
| **E** | Elevación de privilegios | Autorización |

Ejemplo: en el portal de calificaciones, "¿alguien puede entrar como otro docente?" es **S**; "¿alguien puede cambiar la calificación en tránsito?" es **T**.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static string Categoria(char letra)
    {
        switch (letra)
        {
            case 'S': return "SUPLANTACION";
            case 'T': return "MANIPULACION";
            case 'R': return "REPUDIO";
            case 'I': return "DIVULGACION DE INFORMACION";
            case 'D': return "DENEGACION DE SERVICIO";
            case 'E': return "ELEVACION DE PRIVILEGIOS";
            default: return "LETRA INVALIDA";
        }
    }

    static void Main()
    {
        foreach (char c in "TIE")
        {
            Console.WriteLine(c + ": " + Categoria(c));
        }
    }
}`,
      explanation:
        "Un `switch` clásico sobre `char` traduce cada letra. Recorrer un `string` con `foreach` entrega sus caracteres uno por uno.",
      runnable: true,
      expectedOutput: `T: MANIPULACION
I: DIVULGACION DE INFORMACION
E: ELEVACION DE PRIVILEGIOS`,
    },
    {
      type: "matching",
      prompt: "Relaciona cada escenario con su letra de STRIDE.",
      pairs: [
        { left: "Alguien inicia sesión con la cuenta de otro docente", right: "S" },
        { left: "Se modifica el monto de un pago mientras viaja por la red", right: "T" },
        { left: "Un usuario niega haber borrado un registro y no hay bitácora", right: "R" },
        { left: "Un error muestra la cadena de conexión a la base", right: "I" },
        { left: "Miles de peticiones tumban el portal", right: "D" },
        { left: "Un alumno ejecuta funciones de administrador", right: "E" },
      ],
      explanation: "Cada letra apunta a una propiedad distinta, y por eso a un control distinto.",
    },
    {
      type: "quiz",
      question: "¿Qué control responde mejor a la amenaza R (repudio)?",
      options: [
        "Cifrar la base de datos",
        "Bitácoras confiables que registran quién hizo qué y cuándo",
        "Agregar más servidores",
        "Pedir contraseñas más largas",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Cifrar protege la confidencialidad, no prueba quién actuó.",
        "",
        "Más servidores atacan la denegación de servicio (D).",
        "Eso fortalece la autenticación (S), pero no deja evidencia de las acciones.",
      ],
      explanation: "Contra el repudio necesitas evidencia: registros que no se puedan negar ni alterar.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la propiedad que rompe cada amenaza (en mayúsculas, sin acentos).",
      template: `switch (letra)
{
    case 'S': return "SUPLANTACION -> AUTENTICACION";
    case 'T': return "MANIPULACION -> {{0}}";
    case 'D': return "DENEGACION DE SERVICIO -> {{1}}";
    case 'E': return "ELEVACION DE PRIVILEGIOS -> {{2}}";
}`,
      blanks: [
        { answer: "INTEGRIDAD" },
        { answer: "DISPONIBILIDAD" },
        { answer: "AUTORIZACION" },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Traductor STRIDE

Lee **una línea** con letras de STRIDE (por ejemplo \`STD\`). Puede venir en minúsculas: normalízala con \`Trim()\` y \`ToUpperInvariant()\`.

Por cada letra imprime una línea \`<letra>: <AMENAZA> -> <PROPIEDAD>\`:

| Letra | Texto después de \`: \` |
| --- | --- |
| S | \`SUPLANTACION -> AUTENTICACION\` |
| T | \`MANIPULACION -> INTEGRIDAD\` |
| R | \`REPUDIO -> NO REPUDIO\` |
| I | \`DIVULGACION DE INFORMACION -> CONFIDENCIALIDAD\` |
| D | \`DENEGACION DE SERVICIO -> DISPONIBILIDAD\` |
| E | \`ELEVACION DE PRIVILEGIOS -> AUTORIZACION\` |

Cualquier otra letra imprime \`<letra>: LETRA INVALIDA\`.`,
        starterCode: `using System;

class Program
{
    static string Describir(char letra)
    {
        // TODO: un switch con las seis letras y un default
        return "LETRA INVALIDA";
    }

    static void Main()
    {
        string letras = Console.ReadLine().Trim().ToUpperInvariant();
        foreach (char c in letras)
        {
            Console.WriteLine(c + ": " + Describir(c));
        }
    }
}`,
        solutionCode: `using System;

class Program
{
    static string Describir(char letra)
    {
        switch (letra)
        {
            case 'S': return "SUPLANTACION -> AUTENTICACION";
            case 'T': return "MANIPULACION -> INTEGRIDAD";
            case 'R': return "REPUDIO -> NO REPUDIO";
            case 'I': return "DIVULGACION DE INFORMACION -> CONFIDENCIALIDAD";
            case 'D': return "DENEGACION DE SERVICIO -> DISPONIBILIDAD";
            case 'E': return "ELEVACION DE PRIVILEGIOS -> AUTORIZACION";
            default: return "LETRA INVALIDA";
        }
    }

    static void Main()
    {
        string letras = Console.ReadLine().Trim().ToUpperInvariant();
        foreach (char c in letras)
        {
            Console.WriteLine(c + ": " + Describir(c));
        }
    }
}`,
        hints: [
          "¿Qué estructura de C# elige una rama según el valor de un `char`?",
          "Cada `case 'X': return \"...\";` no necesita `break` porque `return` sale de la función.",
          "El `default` cubre todas las letras que no son de STRIDE.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: "STD\n",
            expectedStdout:
              "S: SUPLANTACION -> AUTENTICACION\nT: MANIPULACION -> INTEGRIDAD\nD: DENEGACION DE SERVICIO -> DISPONIBILIDAD\n",
            visible: true,
            description: "Tres letras",
          },
          {
            stdin: "eri\n",
            expectedStdout:
              "E: ELEVACION DE PRIVILEGIOS -> AUTORIZACION\nR: REPUDIO -> NO REPUDIO\nI: DIVULGACION DE INFORMACION -> CONFIDENCIALIDAD\n",
            visible: false,
            description: "Minúsculas",
          },
          {
            stdin: "SX\n",
            expectedStdout: "S: SUPLANTACION -> AUTENTICACION\nX: LETRA INVALIDA\n",
            visible: false,
            description: "Letra fuera de STRIDE",
          },
        ],
      },
    },
  ],
});
