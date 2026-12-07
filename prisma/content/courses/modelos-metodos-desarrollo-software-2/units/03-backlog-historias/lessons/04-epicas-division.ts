import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "epicas-division",
  title: "Épicas y cómo dividirlas",
  description:
    "Divide una épica en historias verticales que quepan en un sprint y detecta las que siguen siendo grandes.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `Una **épica** es una historia demasiado grande para un sprint: *"Como alumno, quiero pedir y pagar mi comida desde el celular…"*.

Se divide en historias **verticales**: cada una atraviesa pantalla, lógica y datos, y entrega algo usable. Patrones comunes:

- **Por pasos del flujo:** registrar pedido → pagar → recoger.
- **Por reglas de negocio:** pagar en efectivo / pagar con tarjeta.
- **Por variaciones de datos:** un producto / varios productos.
- **Por operaciones:** consultar / modificar / cancelar.

Evita la división **horizontal** ("hacer la base de datos", "hacer las pantallas"): ninguna parte entrega valor por sí sola.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string[] historias = {
            "Registrar pedido en cafetería",
            "Pagar pedido en efectivo",
            "Pagar pedido con tarjeta",
            "Ver pedido listo"
        };
        int[] puntos = { 5, 2, 3, 2 };

        int total = 0;
        for (int i = 0; i < historias.Length; i++)
        {
            Console.WriteLine("- " + historias[i] + " (" + puntos[i] + ")");
            total += puntos[i];
        }
        Console.WriteLine("Épica: " + total + " puntos en " + historias.Length + " historias");
    }
}`,
      explanation: "La épica se vuelve cuatro historias pequeñas; cada una se puede entregar y demostrar sola.",
      runnable: true,
      expectedOutput: `- Registrar pedido en cafetería (5)
- Pagar pedido en efectivo (2)
- Pagar pedido con tarjeta (3)
- Ver pedido listo (2)
Épica: 12 puntos en 4 historias`,
    },
    {
      type: "quiz",
      question: "¿Cuál es una división vertical de la épica \"inscripción en línea\"?",
      options: [
        "Historia 1: crear tablas; Historia 2: crear pantallas; Historia 3: conectar todo",
        "Historia 1: inscribirse a una materia; Historia 2: inscribirse a varias; Historia 3: dar de baja una materia",
        "Historia 1: el backend; Historia 2: el frontend",
        "Historia 1: análisis; Historia 2: diseño; Historia 3: pruebas",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Es una división por capas: nada funciona hasta la última historia.",
        "",
        "Backend y frontend separados no entregan valor por sí solos.",
        "Eso son fases de cascada, no historias.",
      ],
      explanation: "Cada historia entrega una capacidad completa que un alumno puede usar.",
    },
    {
      type: "matching",
      prompt: "Empareja cada patrón de división con su ejemplo.",
      pairs: [
        { left: "Pasos del flujo", right: "Registrar pedido / Pagar pedido / Recoger pedido" },
        { left: "Reglas de negocio", right: "Pagar en efectivo / Pagar con tarjeta" },
        { left: "Variaciones de datos", right: "Un producto / Varios productos" },
        { left: "Operaciones", right: "Consultar horario / Cambiar horario" },
      ],
      explanation: "Todos producen historias verticales, cada una con valor propio.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el recorrido: una historia con más puntos que `maximo` se reporta para dividir; las demás suman al contador `listas`.",
      template: `for (int i = 0; i < n; i++)
{
    if (puntos[i] > {{0}})
    {
        Console.WriteLine("DIVIDIR: " + titulos[i]);
    }
    else
    {
        {{1}}++;
    }
}`,
      blanks: [{ answer: "maximo" }, { answer: "listas" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿La épica ya está lista?

**Entrada:**
1. Una línea con el nombre de la épica.
2. Una línea con el máximo de puntos por historia \`m\`.
3. Una línea con \`n\`.
4. \`n\` líneas \`titulo|puntos\`.

**Salida:**
1. \`Épica: NOMBRE\`
2. Por cada historia con más de \`m\` puntos, en orden: \`DIVIDIR: titulo (puntos)\`
3. \`Listas para sprint: k de n\`
4. \`Puntos totales: S\` (suma de todas las historias)`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        string epica = Console.ReadLine();
        int maximo = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());

        Console.WriteLine("Épica: " + epica);
        int listas = 0;
        int total = 0;
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split('|');
            string titulo = partes[0];
            int puntos = int.Parse(partes[1]);
            // TODO: decide si se divide y acumula
        }

        // TODO: imprime el resumen
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        string epica = Console.ReadLine();
        int maximo = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());

        Console.WriteLine("Épica: " + epica);
        int listas = 0;
        int total = 0;
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split('|');
            string titulo = partes[0];
            int puntos = int.Parse(partes[1]);
            total += puntos;

            if (puntos > maximo)
            {
                Console.WriteLine("DIVIDIR: " + titulo + " (" + puntos + ")");
            }
            else
            {
                listas++;
            }
        }

        Console.WriteLine("Listas para sprint: " + listas + " de " + n);
        Console.WriteLine("Puntos totales: " + total);
    }
}`,
        hints: [
          "¿Una historia con exactamente `m` puntos se divide?",
          "Suma todos los puntos, pero cuenta como lista sólo la que no excede el máximo.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "Control de asistencia\n8\n3\nPasar lista desde celular|5\nReporte mensual por grupo|13\nJustificar falta|3\n",
            expectedStdout:
              "Épica: Control de asistencia\nDIVIDIR: Reporte mensual por grupo (13)\nListas para sprint: 2 de 3\nPuntos totales: 21\n",
            visible: true,
            description: "Una historia demasiado grande",
          },
          {
            stdin: "Tienda escolar\n5\n2\nCatalogo|5\nCarrito|5\n",
            expectedStdout: "Épica: Tienda escolar\nListas para sprint: 2 de 2\nPuntos totales: 10\n",
            visible: false,
            description: "Justo en el máximo",
          },
          {
            stdin: "Biblioteca\n3\n2\nPrestamo|8\nDevolucion|20\n",
            expectedStdout:
              "Épica: Biblioteca\nDIVIDIR: Prestamo (8)\nDIVIDIR: Devolucion (20)\nListas para sprint: 0 de 2\nPuntos totales: 28\n",
            visible: false,
            description: "Nada está listo",
          },
        ],
      },
    },
  ],
});
