import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "dependencias-secretos-config",
  title: "Dependencias, secretos y configuración",
  description:
    "Detecta dependencias con versiones vulnerables, saca los secretos del código y revisa la configuración antes de liberar.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Lo que no escribiste también es tu responsabilidad

- **Dependencias:** tu programa usa bibliotecas (paquetes NuGet, npm…). Si una tiene una vulnerabilidad publicada, tu programa también. Herramientas como \`dotnet list package --vulnerable\` o \`npm audit\` comparan tus versiones contra avisos de seguridad. La corrección suele ser **actualizar a la versión segura mínima**.
- **Secretos fuera del código:** contraseñas de base de datos y llaves de API no van en el código ni en el repositorio (Git recuerda todo). Se leen de **variables de entorno** o de un gestor de secretos.
- **Configuración segura:** \`Debug\` apagado en producción, HTTPS obligatorio, cookies con \`Secure\`, cuentas por defecto deshabilitadas.

Ojo al comparar versiones: \`"2.10.0"\` es **mayor** que \`"2.9.0"\`, aunque como texto parezca menor. Compara cada número por separado.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string clave = Environment.GetEnvironmentVariable("DB_PASSWORD_CETI_DEMO");
        if (string.IsNullOrEmpty(clave))
        {
            Console.WriteLine("DB_PASSWORD_CETI_DEMO no configurada: se detiene el arranque");
        }
        else
        {
            Console.WriteLine("Clave cargada desde el entorno");
        }
        Console.WriteLine(string.CompareOrdinal("2.10.0", "2.9.0") < 0 ? "Como texto: 2.10.0 < 2.9.0 (incorrecto)" : "Como texto: 2.10.0 >= 2.9.0");
    }
}`,
      explanation:
        "Si el secreto no está configurado, el programa se detiene en lugar de usar un valor escrito en el código. La última línea muestra por qué comparar versiones como texto engaña: `'1'` es menor que `'9'`.",
      runnable: true,
      expectedOutput: `DB_PASSWORD_CETI_DEMO no configurada: se detiene el arranque
Como texto: 2.10.0 < 2.9.0 (incorrecto)`,
    },
    {
      type: "quiz",
      question: "Encontraste una llave de API escrita en el código y ya está en el historial de Git. ¿Qué haces?",
      options: [
        "Borrarla del código en el siguiente commit y listo",
        "Revocar la llave, generar una nueva, guardarla fuera del código y después limpiar el repositorio",
        "Cambiar el nombre de la variable",
        "Hacer el repositorio privado",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "El historial conserva la llave: cualquiera con acceso al repositorio puede recuperarla.",
        "",
        "La llave sigue siendo la misma.",
        "Quien ya clonó el repositorio conserva la llave.",
      ],
      explanation: "Un secreto expuesto se considera comprometido: lo único seguro es revocarlo.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la lectura del secreto desde el entorno y la comprobación de que exista.",
      template: `string clave = Environment.{{0}}("DB_PASSWORD");
if (string.{{1}}(clave))
{
    throw new InvalidOperationException("Falta DB_PASSWORD");
}`,
      blanks: [{ answer: "GetEnvironmentVariable" }, { answer: "IsNullOrEmpty" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Auditoría de dependencias

Lee \`n\` y después \`n\` dependencias \`nombre version\`. Luego \`m\` y \`m\` avisos de seguridad \`nombre versionSegura\` (la versión mínima sin la vulnerabilidad). Todas las versiones tienen la forma \`mayor.menor.parche\`.

Por cada dependencia, en el orden de entrada:

- Si tiene aviso y su versión es **menor** que la segura → \`ACTUALIZAR <nombre> <version> -> <versionSegura>\`
- Si no → \`OK <nombre>\`

Al final: \`Por actualizar: <k>\`.

Compara las versiones **numéricamente**, parte por parte, no como texto.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static int Comparar(string a, string b)
    {
        // TODO: -1 si a < b, 0 si son iguales, 1 si a > b
        return 0;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<string[]> dependencias = new List<string[]>();
        for (int k = 0; k < n; k++)
        {
            dependencias.Add(Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
        }
        Dictionary<string, string> avisos = new Dictionary<string, string>();
        int m = int.Parse(Console.ReadLine());
        for (int k = 0; k < m; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            avisos[p[0]] = p[1];
        }
        // TODO: revisa cada dependencia
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static int Comparar(string a, string b)
    {
        string[] x = a.Split('.');
        string[] y = b.Split('.');
        for (int i = 0; i < 3; i++)
        {
            int ai = int.Parse(x[i]);
            int bi = int.Parse(y[i]);
            if (ai != bi) return ai < bi ? -1 : 1;
        }
        return 0;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<string[]> dependencias = new List<string[]>();
        for (int k = 0; k < n; k++)
        {
            dependencias.Add(Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
        }
        Dictionary<string, string> avisos = new Dictionary<string, string>();
        int m = int.Parse(Console.ReadLine());
        for (int k = 0; k < m; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            avisos[p[0]] = p[1];
        }

        int pendientes = 0;
        foreach (string[] d in dependencias)
        {
            string nombre = d[0];
            string version = d[1];
            if (avisos.ContainsKey(nombre) && Comparar(version, avisos[nombre]) < 0)
            {
                Console.WriteLine("ACTUALIZAR " + nombre + " " + version + " -> " + avisos[nombre]);
                pendientes++;
            }
            else
            {
                Console.WriteLine("OK " + nombre);
            }
        }
        Console.WriteLine("Por actualizar: " + pendientes);
    }
}`,
        hints: [
          "¿Por qué no sirve `string.CompareOrdinal` para comparar versiones?",
          "Porque compara carácter por carácter: `\"10\"` queda antes que `\"9\"`.",
          "Separa con `Split('.')` y compara mayor, menor y parche como enteros; la primera diferencia decide.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "3\nNewtonsoft.Json 12.0.1\nSerilog 2.10.0\nDapper 2.0.4\n2\nNewtonsoft.Json 13.0.1\nSerilog 2.9.0\n",
            expectedStdout:
              "ACTUALIZAR Newtonsoft.Json 12.0.1 -> 13.0.1\nOK Serilog\nOK Dapper\nPor actualizar: 1\n",
            visible: true,
            description: "Una vulnerable; 2.10.0 es mayor que 2.9.0",
          },
          {
            stdin: "2\nA 1.2.3\nB 0.9.9\n2\nA 1.2.3\nB 0.10.0\n",
            expectedStdout: "OK A\nACTUALIZAR B 0.9.9 -> 0.10.0\nPor actualizar: 1\n",
            visible: false,
            description: "Versión igual a la segura y menor por la parte menor",
          },
          {
            stdin: "1\nX 3.0.0\n1\nX 2.99.99\n",
            expectedStdout: "OK X\nPor actualizar: 0\n",
            visible: false,
            description: "La versión mayor decide",
          },
        ],
      },
    },
  ],
});
