import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "bitacoras-enmascarar",
  title: "Bitácoras sin datos sensibles",
  description:
    "Registra eventos de seguridad útiles y enmascara o redacta los datos que nunca deben quedar escritos.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Registrar lo útil, ocultar lo peligroso

Una bitácora de seguridad responde: **quién**, **qué**, **cuándo**, **desde dónde** y **con qué resultado** (inicios de sesión, fallos, cambios de permisos, accesos denegados).

Pero las bitácoras se copian, se respaldan y las leen muchas personas. Nunca deben contener:

- contraseñas (ni las incorrectas), tokens o llaves → **[REDACTADO]**;
- números de tarjeta completos → sólo los últimos 4: \`************1111\`;
- datos personales completos → enmascarados: \`a***@ceti.mx\`.

Enmascarar conserva lo suficiente para investigar sin exponer el dato.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static string Enmascarar(string valor, int visibles)
    {
        if (valor.Length <= visibles) return new string('*', valor.Length);
        return new string('*', valor.Length - visibles) + valor.Substring(valor.Length - visibles);
    }

    static void Main()
    {
        Console.WriteLine(Enmascarar("4111111111111111", 4));
        Console.WriteLine(Enmascarar("3312345678", 2));
        Console.WriteLine(Enmascarar("12", 4));
    }
}`,
      explanation:
        "`new string('*', k)` crea k asteriscos. Si el valor es tan corto que mostrar los últimos dígitos lo revelaría completo, se oculta todo.",
      runnable: true,
      expectedOutput: `************1111
********78
**`,
    },
    {
      type: "quiz",
      question: "¿Cuál línea de bitácora es adecuada?",
      options: [
        "LOGIN usuario=ana clave=gato123 resultado=FALLO",
        "LOGIN usuario=ana resultado=FALLO ip=10.0.0.5",
        "LOGIN token=8f3a...c91 resultado=OK",
        "No se debe registrar ningún inicio de sesión",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Nunca registres la contraseña, ni siquiera la incorrecta.",
        "",
        "El token es una llave: quien lea la bitácora podría usarlo.",
        "Los inicios de sesión son eventos de seguridad clave para detectar ataques.",
      ],
      explanation: "Quién, qué, resultado y desde dónde, sin secretos.",
    },
    {
      type: "fill_blank",
      prompt: "Completa el enmascarado: asteriscos para todo menos los últimos 4 caracteres.",
      template: `return new string('{{0}}', valor.Length - 4) + valor.{{1}}(valor.Length - 4);`,
      blanks: [{ answer: "*" }, { answer: "Substring" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Sanear líneas de bitácora

Lee \`n\` y después \`n\` líneas con el formato \`EVENTO campo=valor campo=valor ...\`. Reescribe cada línea aplicando, por campo:

- \`clave\`, \`password\` o \`token\` → \`[REDACTADO]\`
- \`tarjeta\` → asteriscos excepto los últimos 4 caracteres; si mide 4 o menos, todo asteriscos
- \`correo\` → primer carácter + \`***\` + desde la \`@\` en adelante (si no hay \`@\` o está al inicio, \`[REDACTADO]\`)
- cualquier otro campo → sin cambios

**Salida:** la línea saneada, con el evento y los campos en el mismo orden, separados por un espacio.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static string Sanear(string campo, string valor)
    {
        // TODO
        return valor;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            List<string> salida = new List<string>();
            salida.Add(partes[0]);
            for (int i = 1; i < partes.Length; i++)
            {
                int igual = partes[i].IndexOf('=');
                string campo = partes[i].Substring(0, igual);
                string valor = partes[i].Substring(igual + 1);
                salida.Add(campo + "=" + Sanear(campo, valor));
            }
            Console.WriteLine(string.Join(" ", salida));
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static string Sanear(string campo, string valor)
    {
        if (campo == "clave" || campo == "password" || campo == "token") return "[REDACTADO]";
        if (campo == "tarjeta")
        {
            if (valor.Length <= 4) return new string('*', valor.Length);
            return new string('*', valor.Length - 4) + valor.Substring(valor.Length - 4);
        }
        if (campo == "correo")
        {
            int arroba = valor.IndexOf('@');
            if (arroba <= 0) return "[REDACTADO]";
            return valor[0] + "***" + valor.Substring(arroba);
        }
        return valor;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            List<string> salida = new List<string>();
            salida.Add(partes[0]);
            for (int i = 1; i < partes.Length; i++)
            {
                int igual = partes[i].IndexOf('=');
                string campo = partes[i].Substring(0, igual);
                string valor = partes[i].Substring(igual + 1);
                salida.Add(campo + "=" + Sanear(campo, valor));
            }
            Console.WriteLine(string.Join(" ", salida));
        }
    }
}`,
        hints: [
          "¿Qué regresa `valor.IndexOf('@')` en `luis@ceti.mx`?",
          "4: `valor.Substring(4)` es `@ceti.mx`.",
          "`valor[0] + \"***\"` concatena un `char` con un `string` y da un `string`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "2\nLOGIN usuario=ana clave=gato123\nPAGO tarjeta=4111111111111111 monto=250\n",
            expectedStdout: "LOGIN usuario=ana clave=[REDACTADO]\nPAGO tarjeta=************1111 monto=250\n",
            visible: true,
            description: "Clave y tarjeta",
          },
          {
            stdin: "1\nRECUPERAR correo=luis@ceti.mx token=abc123\n",
            expectedStdout: "RECUPERAR correo=l***@ceti.mx token=[REDACTADO]\n",
            visible: false,
            description: "Correo y token",
          },
          {
            stdin: "2\nCONSULTA id=7\nPAGO tarjeta=123 monto=1\n",
            expectedStdout: "CONSULTA id=7\nPAGO tarjeta=*** monto=1\n",
            visible: false,
            description: "Sin datos sensibles y tarjeta corta",
          },
        ],
      },
    },
  ],
});
