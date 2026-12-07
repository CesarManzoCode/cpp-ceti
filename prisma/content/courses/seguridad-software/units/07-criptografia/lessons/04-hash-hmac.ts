import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "hash-hmac",
  title: "Hash, integridad y HMAC",
  description:
    "Detecta alteraciones con SHA-256 y usa HMAC cuando el atacante también podría recalcular el hash.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Huellas de los datos

Un **hash** como SHA-256 produce una huella de 32 bytes (64 caracteres hexadecimales). Cambiar **un solo carácter** del mensaje cambia la huella por completo. Sirve para verificar **integridad**: si la huella recalculada coincide con la guardada, el dato no cambió.

Pero si el atacante puede modificar el mensaje **y** la huella, simplemente recalcula SHA-256. Para eso existe **HMAC**: un hash que mezcla una **clave secreta**. Sin la clave, nadie puede producir una etiqueta válida.

| Herramienta | Protege contra |
| --- | --- |
| SHA-256 | Corrupción accidental, cambios donde la huella está a salvo |
| HMAC-SHA256 | Cambios intencionales de quien no tiene la clave |

Y otra vez: no inventes tu propio esquema ("hash de la clave concatenada…"); usa \`HMACSHA256\`.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Security.Cryptography;
using System.Text;

class Program
{
    static string Hex(byte[] bytes)
    {
        return BitConverter.ToString(bytes).Replace("-", "");
    }

    static string Sha256(string texto)
    {
        using (SHA256 sha = SHA256.Create())
        {
            return Hex(sha.ComputeHash(Encoding.UTF8.GetBytes(texto)));
        }
    }

    static string Hmac(string clave, string texto)
    {
        using (HMACSHA256 hmac = new HMACSHA256(Encoding.UTF8.GetBytes(clave)))
        {
            return Hex(hmac.ComputeHash(Encoding.UTF8.GetBytes(texto)));
        }
    }

    static void Main()
    {
        string original = Sha256("acta 3A: ana 90");
        Console.WriteLine("Hash: " + original.Length + " hex");
        Console.WriteLine("Sin cambios: " + (Sha256("acta 3A: ana 90") == original ? "INTEGRO" : "ALTERADO"));
        Console.WriteLine("Con un cambio: " + (Sha256("acta 3A: ana 98") == original ? "INTEGRO" : "ALTERADO"));

        string etiqueta = Hmac("clave-del-plantel", "acta 3A: ana 90");
        Console.WriteLine("HMAC con la clave correcta: " + (Hmac("clave-del-plantel", "acta 3A: ana 90") == etiqueta ? "VALIDO" : "ALTERADO"));
        Console.WriteLine("HMAC con otra clave: " + (Hmac("adivinada", "acta 3A: ana 90") == etiqueta ? "VALIDO" : "ALTERADO"));
    }
}`,
      explanation:
        "No se imprimen las huellas, sólo las comparaciones: lo que importa es si coinciden. Con otra clave, aunque el mensaje sea el mismo, la etiqueta HMAC no coincide.",
      runnable: true,
      expectedOutput: `Hash: 64 hex
Sin cambios: INTEGRO
Con un cambio: ALTERADO
HMAC con la clave correcta: VALIDO
HMAC con otra clave: ALTERADO`,
    },
    {
      type: "quiz",
      question:
        "Un atacante intercepta un mensaje junto con su SHA-256, cambia el mensaje y recalcula el SHA-256. ¿Qué lo habría detectado?",
      options: [
        "Usar SHA-512 en lugar de SHA-256",
        "Usar HMAC con una clave secreta que el atacante no tiene",
        "Calcular el hash dos veces",
        "Nada puede detectarlo",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "El atacante también puede calcular SHA-512.",
        "",
        "Cualquiera puede calcularlo dos veces.",
        "HMAC existe justo para este caso.",
      ],
      explanation: "La seguridad de HMAC está en la clave: sin ella no hay etiqueta válida.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la creación del HMAC con la clave en bytes y el método que calcula la etiqueta.",
      template: `using ({{0}} hmac = new HMACSHA256(Encoding.UTF8.GetBytes(clave)))
{
    byte[] etiqueta = hmac.{{1}}(Encoding.UTF8.GetBytes(mensaje));
}`,
      blanks: [{ answer: "HMACSHA256" }, { answer: "ComputeHash" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Firmador de mensajes

Implementa la clase \`Firmador\`:

- su constructor recibe la clave compartida;
- \`Firmar(mensaje)\` regresa el HMAC-SHA256 del mensaje en hexadecimal;
- \`Verificar(mensaje, etiqueta)\` recalcula la etiqueta y la compara **en tiempo constante**.

**Entrada:** la clave; el mensaje original (el remitente lo firma); \`n\`; y \`n\` mensajes recibidos (líneas completas, sin recortar).

**Salida:** \`Etiqueta: <longitud> hex\` y, por cada mensaje recibido, \`VALIDO\` si su etiqueta coincide con la del original o \`ALTERADO\` si no.`,
        starterCode: `using System;
using System.Security.Cryptography;
using System.Text;

class Firmador
{
    private byte[] clave;

    public Firmador(string clave)
    {
        this.clave = Encoding.UTF8.GetBytes(clave);
    }

    public string Firmar(string mensaje)
    {
        // TODO: HMACSHA256 en hexadecimal
        return "";
    }

    public bool Verificar(string mensaje, string etiqueta)
    {
        // TODO: recalcula y compara en tiempo constante
        return false;
    }
}

class Program
{
    static void Main()
    {
        Firmador firmador = new Firmador(Console.ReadLine());
        string etiqueta = firmador.Firmar(Console.ReadLine());
        Console.WriteLine("Etiqueta: " + etiqueta.Length + " hex");
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string recibido = Console.ReadLine();
            Console.WriteLine(firmador.Verificar(recibido, etiqueta) ? "VALIDO" : "ALTERADO");
        }
    }
}`,
        solutionCode: `using System;
using System.Security.Cryptography;
using System.Text;

class Firmador
{
    private byte[] clave;

    public Firmador(string clave)
    {
        this.clave = Encoding.UTF8.GetBytes(clave);
    }

    public string Firmar(string mensaje)
    {
        using (HMACSHA256 hmac = new HMACSHA256(clave))
        {
            byte[] etiqueta = hmac.ComputeHash(Encoding.UTF8.GetBytes(mensaje));
            return BitConverter.ToString(etiqueta).Replace("-", "");
        }
    }

    public bool Verificar(string mensaje, string etiqueta)
    {
        string calculada = Firmar(mensaje);
        if (calculada.Length != etiqueta.Length) return false;
        int diferencia = 0;
        for (int i = 0; i < calculada.Length; i++)
        {
            diferencia |= calculada[i] ^ etiqueta[i];
        }
        return diferencia == 0;
    }
}

class Program
{
    static void Main()
    {
        Firmador firmador = new Firmador(Console.ReadLine());
        string etiqueta = firmador.Firmar(Console.ReadLine());
        Console.WriteLine("Etiqueta: " + etiqueta.Length + " hex");
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string recibido = Console.ReadLine();
            Console.WriteLine(firmador.Verificar(recibido, etiqueta) ? "VALIDO" : "ALTERADO");
        }
    }
}`,
        hints: [
          "¿Qué clase de `System.Security.Cryptography` mezcla una clave con SHA-256?",
          "`new HMACSHA256(clave)` y después `ComputeHash(bytesDelMensaje)`.",
          "Reutiliza la comparación en tiempo constante de la unidad de autenticación.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "Firmador",
              constructors: [{ paramCount: 1 }],
              methods: [
                { name: "Firmar", returnType: "string", paramCount: 1 },
                { name: "Verificar", returnType: "bool", paramCount: 2 },
              ],
              requiresConstructs: ["HMACSHA256"],
            },
          ],
        },
        testCases: [
          {
            stdin: "secreto-ceti\nPAGO 500 A CUENTA 123\n3\nPAGO 500 A CUENTA 123\nPAGO 900 A CUENTA 123\nPAGO 500 A CUENTA 999\n",
            expectedStdout: "Etiqueta: 64 hex\nVALIDO\nALTERADO\nALTERADO\n",
            visible: true,
            description: "Original, monto alterado y cuenta alterada",
          },
          {
            stdin: "k\nhola\n2\nHola\nhola\n",
            expectedStdout: "Etiqueta: 64 hex\nALTERADO\nVALIDO\n",
            visible: false,
            description: "Una mayúscula cambia todo",
          },
          {
            stdin: "llave\naviso\n1\naviso.\n",
            expectedStdout: "Etiqueta: 64 hex\nALTERADO\n",
            visible: false,
            description: "Un carácter agregado",
          },
        ],
      },
    },
  ],
});
