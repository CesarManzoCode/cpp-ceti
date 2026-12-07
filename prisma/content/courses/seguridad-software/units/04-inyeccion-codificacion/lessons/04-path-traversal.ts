import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "path-traversal",
  title: "Path traversal: no salir de la carpeta",
  description:
    "Normaliza la ruta que pide el usuario y comprueba que siga dentro de la carpeta permitida.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# \`..\` sube un nivel

El portal sirve tareas desde \`/srv/archivos\` y arma la ruta así: \`"/srv/archivos/" + pedido\`.

Si \`pedido\` es \`../../etc/passwd\`, cada \`..\` sube una carpeta y el archivo entregado es \`/etc/passwd\`. Eso es **path traversal**.

Defensa:

1. Rechaza rutas absolutas (que empiezan con \`/\`).
2. **Normaliza**: recorre los segmentos; \`.\` y vacíos se ignoran, \`..\` quita el último segmento.
3. Si un \`..\` intenta subir más allá de la carpeta base, **rechaza**.
4. Mejor aún: sirve archivos por **identificador** (\`/tareas/17\`) y no por nombre.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string baseDir = "/srv/archivos";
        string pedido = "../../etc/passwd";
        Console.WriteLine("Concatenado: " + baseDir + "/" + pedido);

        List<string> partes = new List<string>(baseDir.Substring(1).Split('/'));
        foreach (string s in pedido.Split('/'))
        {
            if (s == "..") partes.RemoveAt(partes.Count - 1);
            else if (s != "" && s != ".") partes.Add(s);
        }
        Console.WriteLine("Ruta real: /" + string.Join("/", partes));
    }
}`,
      explanation:
        "Al normalizar se ve a dónde apunta de verdad la ruta: dos `..` se comen `archivos` y `srv`, y el resultado queda fuera de la carpeta base.",
      runnable: true,
      expectedOutput: `Concatenado: /srv/archivos/../../etc/passwd
Ruta real: /etc/passwd`,
    },
    {
      type: "quiz",
      question:
        "¿Por qué no basta con reemplazar `../` por una cadena vacía antes de usar la ruta?",
      options: [
        "Porque `Replace` es lento",
        "Porque `....//` se convierte en `../` después del reemplazo y el ataque sobrevive",
        "Porque Windows no usa `/`",
        "Sí basta",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "El rendimiento no es el problema.",
        "",
        "Es un detalle adicional, pero el problema principal está en el reemplazo mismo.",
        "Es una lista negra con un hueco clásico.",
      ],
      explanation: "Limpiar el texto es frágil; normalizar la ruta y verificar el resultado es robusto.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la normalización: si llega `..` con la pila vacía la ruta intenta salir; si no, se quita el último segmento.",
      template: `if (s == "..")
{
    if (pila.Count == {{0}}) return "BLOQUEADO: sale de la carpeta";
    pila.{{1}}(pila.Count - 1);
}`,
      blanks: [{ answer: "0" }, { answer: "RemoveAt" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Resolver rutas dentro de /srv/archivos

Lee \`n\` y después \`n\` rutas relativas pedidas por usuarios. Para cada una:

1. Si empieza con \`/\` → \`BLOQUEADO: ruta absoluta\`.
2. Separa por \`/\` y recorre los segmentos con una pila: ignora \`""\` y \`.\`; con \`..\` quita el último, pero si la pila está vacía → \`BLOQUEADO: sale de la carpeta\`; cualquier otro segmento se agrega.
3. Si al final la pila está vacía → \`BLOQUEADO: ruta vacia\`.
4. Si no → \`PERMITIDO: /srv/archivos/\` + segmentos unidos con \`/\`.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    const string Base = "/srv/archivos";

    static string Resolver(string pedido)
    {
        List<string> pila = new List<string>();
        // TODO: ruta absoluta, normalizacion, ruta vacia
        return "PERMITIDO: " + Base + "/" + string.Join("/", pila);
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            Console.WriteLine(Resolver(Console.ReadLine()));
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    const string Base = "/srv/archivos";

    static string Resolver(string pedido)
    {
        if (pedido.StartsWith("/", StringComparison.Ordinal)) return "BLOQUEADO: ruta absoluta";

        List<string> pila = new List<string>();
        foreach (string s in pedido.Split('/'))
        {
            if (s == "" || s == ".") continue;
            if (s == "..")
            {
                if (pila.Count == 0) return "BLOQUEADO: sale de la carpeta";
                pila.RemoveAt(pila.Count - 1);
            }
            else
            {
                pila.Add(s);
            }
        }

        if (pila.Count == 0) return "BLOQUEADO: ruta vacia";
        return "PERMITIDO: " + Base + "/" + string.Join("/", pila);
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            Console.WriteLine(Resolver(Console.ReadLine()));
        }
    }
}`,
        hints: [
          "¿Qué significa que llegue `..` cuando todavía no hay ningún segmento en la pila?",
          "Que la ruta intenta subir por encima de `/srv/archivos`: se rechaza de inmediato.",
          "`string.Join(\"/\", pila)` vuelve a unir los segmentos normalizados.",
        ],
        difficulty: "hard",
        xpReward: 32,
        testCases: [
          {
            stdin: "3\ntareas/u1.pdf\n../../etc/passwd\ntareas/../avisos.txt\n",
            expectedStdout:
              "PERMITIDO: /srv/archivos/tareas/u1.pdf\nBLOQUEADO: sale de la carpeta\nPERMITIDO: /srv/archivos/avisos.txt\n",
            visible: true,
            description: "Normal, escape y .. que se queda dentro",
          },
          {
            stdin: "3\n/etc/shadow\n./a/./b.txt\na/../../x\n",
            expectedStdout:
              "BLOQUEADO: ruta absoluta\nPERMITIDO: /srv/archivos/a/b.txt\nBLOQUEADO: sale de la carpeta\n",
            visible: false,
            description: "Absoluta, puntos y escape tardío",
          },
          {
            stdin: "2\na//b\n.\n",
            expectedStdout: "PERMITIDO: /srv/archivos/a/b\nBLOQUEADO: ruta vacia\n",
            visible: false,
            description: "Segmento vacío y ruta que no apunta a nada",
          },
        ],
      },
    },
  ],
});
