import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "sistema-experto-diagnostico",
  title: "Sistema experto de diagnóstico",
  description:
    "Arma un sistema experto pequeño para el laboratorio de cómputo: base de conocimiento, motor, traza de reglas y diagnóstico final.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Un experto en código

Un **sistema experto** captura el conocimiento de una persona experta (el técnico del laboratorio) en reglas. Sus partes:

- **Base de conocimiento**: las reglas, con nombre (\`R1\`, \`R2\`…).
- **Motor de inferencia**: el encadenamiento hacia adelante que ya programaste.
- **Módulo de explicación**: muestra **qué reglas** se dispararon, para que el usuario confíe (o detecte un error).

Además hay que distinguir **conclusiones intermedias** (\`falla_energia\`, que sirve para deducir otra cosa) de **diagnósticos finales** (\`fuente_danada\`). Criterio del curso: un hecho derivado es diagnóstico si **ninguna regla disparada lo usó como condición**.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Regla
{
    public string Nombre;
    public string[] Condiciones;
    public string Conclusion;

    public Regla(string nombre, string[] condiciones, string conclusion)
    {
        Nombre = nombre;
        Condiciones = condiciones;
        Conclusion = conclusion;
    }
}

class Program
{
    static void Main()
    {
        List<Regla> reglas = new List<Regla>();
        reglas.Add(new Regla("R1", new string[] { "no_enciende", "sin_luces" }, "falla_energia"));
        reglas.Add(new Regla("R2", new string[] { "falla_energia", "cable_ok" }, "fuente_danada"));
        reglas.Add(new Regla("R3", new string[] { "enciende", "sin_video" }, "falla_video"));

        foreach (Regla r in reglas)
        {
            Console.WriteLine(r.Nombre + ": SI " + string.Join(" Y ", r.Condiciones) + " ENTONCES " + r.Conclusion);
        }
    }
}`,
      explanation:
        "La base de conocimiento son datos, no `if` anidados: agregar una regla nueva no toca al motor. Imprimirla en lenguaje SI–ENTONCES es el primer paso del módulo de explicación.",
      runnable: true,
      expectedOutput: `R1: SI no_enciende Y sin_luces ENTONCES falla_energia
R2: SI falla_energia Y cable_ok ENTONCES fuente_danada
R3: SI enciende Y sin_video ENTONCES falla_video`,
    },
    {
      type: "quiz",
      question: "¿Para qué sirve el módulo de explicación de un sistema experto?",
      options: [
        "Para que el sistema corra más rápido.",
        "Para mostrar qué reglas llevaron a la conclusión y así poder confiar en ella o corregirla.",
        "Para generar reglas nuevas automáticamente.",
        "Para ocultar la base de conocimiento al usuario.",
      ],
      correctIndex: 1,
      explanation:
        "Un diagnóstico sin explicación es difícil de auditar. La traza de reglas permite detectar una regla mal escrita.",
    },
    {
      type: "fill_blank",
      prompt:
        "Agrega la regla R1 a la base y, al dispararse una regla, imprime su nombre y su **conclusión**.",
      template: `reglas.Add(new Regla("R1", new string[] { "no_enciende", "sin_luces" }, {{0}}));

Console.WriteLine(r.Nombre + ": " + r.{{1}});`,
      blanks: [
        { answer: "\"falla_energia\"", hint: "La conclusión de R1, entre comillas." },
        { answer: "Conclusion", hint: "Campo de la clase Regla." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Diagnóstico de computadoras del laboratorio

La base de conocimiento ya está en el código inicial (R1 a R6). Lee los síntomas, ejecuta el encadenamiento hacia adelante (pasadas en orden, cada hecho nuevo cuenta de inmediato) y explica el resultado.

**Entrada**
- Una línea con los síntomas separados por espacio.

**Salida**
- Por cada regla disparada, en orden: \`Rk: conclusion\`.
- Al final: \`Diagnósticos: d1, d2\` con los hechos derivados que **ninguna regla disparada** usó como condición, en orden de derivación y separados por \`, \`. Si no hay ninguno: \`Diagnósticos: sin conclusión\`.`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Regla
{
    public string Nombre;
    public string[] Condiciones;
    public string Conclusion;

    public Regla(string nombre, string[] condiciones, string conclusion)
    {
        Nombre = nombre;
        Condiciones = condiciones;
        Conclusion = conclusion;
    }
}

class Program
{
    static void Main()
    {
        List<Regla> reglas = new List<Regla>();
        reglas.Add(new Regla("R1", new string[] { "no_enciende", "sin_luces" }, "falla_energia"));
        reglas.Add(new Regla("R2", new string[] { "falla_energia", "cable_ok" }, "fuente_danada"));
        reglas.Add(new Regla("R3", new string[] { "enciende", "sin_video" }, "falla_video"));
        reglas.Add(new Regla("R4", new string[] { "falla_video", "pitidos" }, "ram_mal_colocada"));
        reglas.Add(new Regla("R5", new string[] { "lento", "ventilador_ruidoso" }, "sobrecalentamiento"));
        reglas.Add(new Regla("R6", new string[] { "sobrecalentamiento", "polvo" }, "limpiar_disipador"));

        HashSet<string> hechos = new HashSet<string>(
            Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
        List<Regla> disparadas = new List<Regla>();

        // TODO: encadenamiento hacia adelante con traza
        // TODO: diagnósticos finales
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Linq;

class Regla
{
    public string Nombre;
    public string[] Condiciones;
    public string Conclusion;

    public Regla(string nombre, string[] condiciones, string conclusion)
    {
        Nombre = nombre;
        Condiciones = condiciones;
        Conclusion = conclusion;
    }
}

class Program
{
    static void Main()
    {
        List<Regla> reglas = new List<Regla>();
        reglas.Add(new Regla("R1", new string[] { "no_enciende", "sin_luces" }, "falla_energia"));
        reglas.Add(new Regla("R2", new string[] { "falla_energia", "cable_ok" }, "fuente_danada"));
        reglas.Add(new Regla("R3", new string[] { "enciende", "sin_video" }, "falla_video"));
        reglas.Add(new Regla("R4", new string[] { "falla_video", "pitidos" }, "ram_mal_colocada"));
        reglas.Add(new Regla("R5", new string[] { "lento", "ventilador_ruidoso" }, "sobrecalentamiento"));
        reglas.Add(new Regla("R6", new string[] { "sobrecalentamiento", "polvo" }, "limpiar_disipador"));

        HashSet<string> hechos = new HashSet<string>(
            Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
        List<Regla> disparadas = new List<Regla>();

        bool cambio = true;
        while (cambio)
        {
            cambio = false;
            foreach (Regla r in reglas)
            {
                if (r.Condiciones.All(c => hechos.Contains(c)) && !hechos.Contains(r.Conclusion))
                {
                    hechos.Add(r.Conclusion);
                    disparadas.Add(r);
                    cambio = true;
                    Console.WriteLine(r.Nombre + ": " + r.Conclusion);
                }
            }
        }

        List<string> diagnosticos = new List<string>();
        foreach (Regla r in disparadas)
        {
            bool usada = disparadas.Any(o => o.Condiciones.Contains(r.Conclusion));
            if (!usada) diagnosticos.Add(r.Conclusion);
        }
        if (diagnosticos.Count == 0) Console.WriteLine("Diagnósticos: sin conclusión");
        else Console.WriteLine("Diagnósticos: " + string.Join(", ", diagnosticos));
    }
}`,
        hints: [
          "¿Qué lista te permite, al final, saber qué conclusiones se usaron como condición?",
          "Guarda cada regla disparada en `disparadas` en el orden en que se dispara.",
          "Una conclusión es intermedia si `disparadas.Any(o => o.Condiciones.Contains(conclusion))`.",
        ],
        difficulty: "hard",
        xpReward: 32,
        testCases: [
          {
            stdin: "no_enciende sin_luces cable_ok\n",
            expectedStdout: "R1: falla_energia\nR2: fuente_danada\nDiagnósticos: fuente_danada\n",
            visible: true,
            description: "Cadena de dos reglas",
          },
          {
            stdin: "enciende sin_video\n",
            expectedStdout: "R3: falla_video\nDiagnósticos: falla_video\n",
            visible: false,
            description: "Una sola regla",
          },
          {
            stdin: "polvo ventilador_ruidoso lento\n",
            expectedStdout: "R5: sobrecalentamiento\nR6: limpiar_disipador\nDiagnósticos: limpiar_disipador\n",
            visible: false,
            description: "Síntomas en desorden",
          },
          {
            stdin: "enciende\n",
            expectedStdout: "Diagnósticos: sin conclusión\n",
            visible: false,
            description: "Ninguna regla aplica",
          },
          {
            stdin: "enciende sin_video pitidos lento ventilador_ruidoso\n",
            expectedStdout: "R3: falla_video\nR4: ram_mal_colocada\nR5: sobrecalentamiento\nDiagnósticos: ram_mal_colocada, sobrecalentamiento\n",
            visible: false,
            description: "Dos diagnósticos a la vez",
          },
          {
            stdin: "no_enciende sin_luces\n",
            expectedStdout: "R1: falla_energia\nDiagnósticos: falla_energia\n",
            visible: false,
            description: "Falta un dato para concluir más",
          },
        ],
      },
    },
  ],
});
