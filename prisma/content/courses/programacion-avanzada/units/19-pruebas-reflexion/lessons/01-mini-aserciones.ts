import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "mini-aserciones",
  title: "Pruebas unitarias con aserciones propias",
  description:
    "Entiende qué es una prueba unitaria construyendo un mini marco de aserciones que compara lo esperado contra lo obtenido.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# ¿Cómo sabes que tu código funciona?

Una **prueba unitaria** ejecuta una pieza pequeña (un método, una clase) con datos conocidos y **compara** el resultado con el valor que esperabas. Sigue el patrón **AAA**:

1. **Preparar** (*Arrange*): crea los objetos y datos.
2. **Actuar** (*Act*): llama al método que pruebas.
3. **Verificar** (*Assert*): compara esperado contra obtenido.

En proyectos reales se usan marcos como **NUnit**, **xUnit** o **MSTest** (\`Assert.AreEqual(esperado, obtenido)\`). El compilador en línea no los trae, así que construiremos uno mínimo: entender cómo funciona por dentro te hará usarlos mejor.

El valor esperado se escribe **a mano**, a partir de la especificación. Si lo calcularas con la misma función que pruebas, la prueba nunca fallaría.`,
    },
    {
      type: "code_example",
      code: `using System;

class Asercion
{
    public static int Pasadas = 0;
    public static int Total = 0;

    public static void Igual(string nombre, int esperado, int obtenido)
    {
        Total++;
        if (esperado == obtenido)
        {
            Pasadas++;
            Console.WriteLine("PASA " + nombre);
        }
        else
        {
            Console.WriteLine("FALLA " + nombre + ": esperado " + esperado + ", obtenido " + obtenido);
        }
    }
}

class Program
{
    static int Mayor(int a, int b) { return a > b ? a : b; }

    static int Redondear(double x) { return (int)x; }   // ¿correcto?

    static void Main()
    {
        Asercion.Igual("Mayor(3,5)", 5, Mayor(3, 5));
        Asercion.Igual("Mayor(-1,-4)", -1, Mayor(-1, -4));
        Asercion.Igual("Redondear(2.7)", 3, Redondear(2.7));
        Console.WriteLine("Resumen: " + Asercion.Pasadas + "/" + Asercion.Total);
    }
}`,
      explanation:
        "La tercera prueba descubre un error: convertir con `(int)` trunca en lugar de redondear. Para eso sirven las pruebas.",
      runnable: true,
      expectedOutput: `PASA Mayor(3,5)
PASA Mayor(-1,-4)
FALLA Redondear(2.7): esperado 3, obtenido 2
Resumen: 2/3`,
    },
    {
      type: "quiz",
      question: "¿Por qué no conviene escribir `Asercion.Igual(\"x\", Redondear(2.7), Redondear(2.7))`?",
      options: [
        "Porque no compila.",
        "Porque siempre pasa: compara la función consigo misma y no detecta errores.",
        "Porque es más lento.",
        "Porque las aserciones sólo aceptan constantes.",
      ],
      correctIndex: 1,
      explanation:
        "El esperado debe venir de la especificación, no del código que se está probando.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada fase del patrón AAA con su línea.",
      pairs: [
        { left: "Preparar", right: "Cuenta c = new Cuenta(100);" },
        { left: "Actuar", right: "c.Retirar(30);" },
        { left: "Verificar", right: "Asercion.Igual(\"retiro\", 70, c.Saldo);" },
      ],
      explanation: "Primero el escenario, luego la acción y al final la comparación.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la prueba de un retiro de 30 sobre un saldo inicial de 100.",
      template: `Cuenta c = new Cuenta(100);
c.{{0}}(30);
Asercion.Igual("retiro", {{1}}, c.Saldo);`,
      blanks: [{ answer: "Retirar" }, { answer: "70" }],
      explanation: "Se actúa con `Retirar` y se espera un saldo de 70.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Probar la tarifa del transporte escolar

Especificación de \`Tarifa.Calcular(int edad)\`:

| Edad | Tarifa |
| --- | --- |
| menos de 3 | 0 |
| 3 a 17 | 6 |
| 18 a 59 | 11 |
| 60 o más | 5 |

1. Implementa \`Tarifa.Calcular\` **según la tabla**.
2. Implementa \`Asercion.Igual(string nombre, int esperado, int obtenido)\` que cuente pruebas, imprima \`PASA nombre\` o \`FALLA nombre: esperado e, obtenido o\`.
3. Lee los casos de prueba (algunos traen un esperado equivocado: tu marco debe reportarlos) y ejecuta cada uno con nombre \`edad X\`.

Al final imprime \`Resumen: pasadas/total\`.

**Entrada**: línea 1 \`n\`; luego \`n\` líneas \`edad esperado\`.

**Salida** (ejemplo)

\`\`\`
PASA edad 2
PASA edad 17
PASA edad 18
FALLA edad 60: esperado 11, obtenido 5
Resumen: 3/4
\`\`\``,
        starterCode: `using System;

class Tarifa
{
    public static int Calcular(int edad)
    {
        // TODO: según la tabla
        return 0;
    }
}

class Asercion
{
    public static int Pasadas = 0;
    public static int Total = 0;

    public static void Igual(string nombre, int esperado, int obtenido)
    {
        // TODO
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            // TODO: ejecuta el caso
        }
        // TODO: resumen
    }
}`,
        solutionCode: `using System;

class Tarifa
{
    public static int Calcular(int edad)
    {
        if (edad < 3) return 0;
        if (edad <= 17) return 6;
        if (edad <= 59) return 11;
        return 5;
    }
}

class Asercion
{
    public static int Pasadas = 0;
    public static int Total = 0;

    public static void Igual(string nombre, int esperado, int obtenido)
    {
        Total++;
        if (esperado == obtenido)
        {
            Pasadas++;
            Console.WriteLine("PASA " + nombre);
        }
        else
        {
            Console.WriteLine("FALLA " + nombre + ": esperado " + esperado + ", obtenido " + obtenido);
        }
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            int edad = int.Parse(partes[0]);
            int esperado = int.Parse(partes[1]);
            Asercion.Igual("edad " + edad, esperado, Tarifa.Calcular(edad));
        }
        Console.WriteLine("Resumen: " + Asercion.Pasadas + "/" + Asercion.Total);
    }
}`,
        hints: [
          "¿Qué valor debe devolver `Calcular` en los bordes exactos: 3, 17, 18, 59 y 60?",
          "`Igual` incrementa `Total` siempre y `Pasadas` sólo si coinciden.",
          "Un caso que dice FALLA no significa que tu `Calcular` esté mal: el esperado del caso puede ser el equivocado.",
        ],
        difficulty: "easy",
        xpReward: 25,
        structure: {
          classes: [
            { name: "Tarifa", methods: [{ name: "Calcular", paramCount: 1, static: true }] },
            { name: "Asercion", methods: [{ name: "Igual", paramCount: 3, static: true }] },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "4\n2 0\n17 6\n18 11\n60 11\n",
            expectedStdout: "PASA edad 2\nPASA edad 17\nPASA edad 18\nFALLA edad 60: esperado 11, obtenido 5\nResumen: 3/4\n",
            description: "Bordes y un esperado equivocado",
          },
          {
            visible: false,
            stdin: "2\n3 0\n59 11\n",
            expectedStdout: "FALLA edad 3: esperado 0, obtenido 6\nPASA edad 59\nResumen: 1/2\n",
            description: "Borde de 3 años",
          },
          {
            visible: false,
            stdin: "1\n100 5\n",
            expectedStdout: "PASA edad 100\nResumen: 1/1\n",
            description: "Adulto mayor",
          },
        ],
      },
    },
  ],
});
