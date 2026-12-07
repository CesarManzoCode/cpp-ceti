import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "lista-blanca",
  title: "Lista blanca contra lista negra",
  description:
    "Acepta sólo lo que sabes que es válido en vez de intentar adivinar todo lo malo.",
  estimatedMinutes: 13,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Permitir lo conocido, no prohibir lo imaginado

- **Lista negra:** "rechaza si contiene \`<script>\`". Siempre hay una variante que no pensaste: \`<SCRIPT>\`, \`<scr<script>ipt>\`, \`<img onerror=...>\`.
- **Lista blanca:** "acepta sólo letras minúsculas, dígitos y guion bajo". Todo lo demás queda fuera, aunque no lo hayas imaginado.

Para un nombre de usuario la pregunta correcta no es *¿qué caracteres son peligrosos?*, sino *¿qué caracteres necesito?*`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static bool ListaNegra(string s)
    {
        return !s.Contains("<script>");
    }

    static bool ListaBlanca(string s)
    {
        foreach (char c in s)
        {
            bool permitido = (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9') || c == '_';
            if (!permitido) return false;
        }
        return s.Length > 0;
    }

    static void Main()
    {
        string[] entradas = { "ana_23", "<script>", "<SCRIPT>" };
        foreach (string e in entradas)
        {
            Console.WriteLine(e + " | negra: " + (ListaNegra(e) ? "pasa" : "bloquea")
                + " | blanca: " + (ListaBlanca(e) ? "pasa" : "bloquea"));
        }
    }
}`,
      explanation:
        "`Contains` distingue mayúsculas, así que `<SCRIPT>` se cuela por la lista negra. La lista blanca lo bloquea sin haberlo previsto.",
      runnable: true,
      expectedOutput: `ana_23 | negra: pasa | blanca: pasa
<script> | negra: bloquea | blanca: bloquea
<SCRIPT> | negra: pasa | blanca: bloquea`,
    },
    {
      type: "quiz",
      question: "¿Por qué la lista blanca es la opción por defecto para validar?",
      options: [
        "Porque es más corta de escribir",
        "Porque rechaza también los ataques que todavía no conoces",
        "Porque permite cualquier carácter Unicode",
        "Porque ya no hace falta codificar la salida",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "A veces es más larga; su ventaja es otra.",
        "",
        "Es justo lo contrario: restringe a lo necesario.",
        "Validar entrada y codificar salida son defensas distintas; necesitas ambas.",
      ],
      explanation: "La lista negra depende de tu imaginación; la blanca, de lo que realmente necesitas.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la lista blanca: letras minúsculas de la `a` a la `z`, dígitos del `0` al `9` y el guion bajo.",
      template: `bool permitido = (c >= 'a' && c <= '{{0}}')
    || (c >= '0' && c <= '{{1}}')
    || c == '{{2}}';`,
      blanks: [{ answer: "z" }, { answer: "9" }, { answer: "_" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Usuarios con lista blanca

Lee \`n\` y después \`n\` nombres de usuario. Un nombre se **acepta** sólo si no está vacío y **todos** sus caracteres son letras minúsculas \`a\`–\`z\`, dígitos \`0\`–\`9\` o \`_\`.

**Salida:** por cada nombre, \`ACEPTADO: <nombre>\` o \`RECHAZADO: <nombre>\`.

No uses \`char.IsLetter\`: acepta letras de cualquier alfabeto (como \`ñ\` o \`é\`) y aquí queremos sólo las de la lista.`,
        starterCode: `using System;

class Program
{
    static bool EsValido(string s)
    {
        // TODO: lista blanca de caracteres
        return false;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string usuario = Console.ReadLine();
            Console.WriteLine((EsValido(usuario) ? "ACEPTADO: " : "RECHAZADO: ") + usuario);
        }
    }
}`,
        solutionCode: `using System;

class Program
{
    static bool EsValido(string s)
    {
        if (s.Length == 0) return false;
        foreach (char c in s)
        {
            bool permitido = (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9') || c == '_';
            if (!permitido) return false;
        }
        return true;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string usuario = Console.ReadLine();
            Console.WriteLine((EsValido(usuario) ? "ACEPTADO: " : "RECHAZADO: ") + usuario);
        }
    }
}`,
        hints: [
          "¿Qué debe pasar en cuanto encuentras un carácter fuera de la lista?",
          "Regresa `false` dentro del `foreach` al primer carácter no permitido.",
          "Revisa también el caso del texto vacío antes del ciclo.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: "3\nana_23\nAna\nlu-is\n",
            expectedStdout: "ACEPTADO: ana_23\nRECHAZADO: Ana\nRECHAZADO: lu-is\n",
            visible: true,
            description: "Mayúscula y guion quedan fuera",
          },
          {
            stdin: "3\n<script>\nroot\n__\n",
            expectedStdout: "RECHAZADO: <script>\nACEPTADO: root\nACEPTADO: __\n",
            visible: false,
            description: "Etiqueta HTML rechazada",
          },
          {
            stdin: "2\nx y\na.b\n",
            expectedStdout: "RECHAZADO: x y\nRECHAZADO: a.b\n",
            visible: false,
            description: "Espacio y punto",
          },
        ],
      },
    },
  ],
});
