import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "casos-abusivos",
  title: "Casos de abuso: pensar como quien rompe",
  description:
    "Junto a cada caso de uso escribe su caso de abuso y conviértelo en una regla que el servidor verifica.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Caso de uso vs. caso de abuso

Un **caso de uso** dice qué hace el usuario honesto: *"el alumno agrega 2 cuadernos al carrito de la papelería"*.

Un **caso de abuso** dice qué haría alguien que quiere aprovecharse de esa misma función:

| Caso de uso | Caso de abuso | Regla defensiva |
|---|---|---|
| Agregar cuadernos al carrito | Mandar \`precio=1\` desde el navegador | El precio sale del **catálogo del servidor** |
| Elegir la cantidad | Pedir \`-5\` cuadernos para que el total baje | Cantidad entera entre 1 y 99 |
| Comprar un producto | Pedir un producto que no existe | Rechazar lo que no esté en el catálogo |

Cada caso de abuso se vuelve una **prueba**: si mañana alguien quita la regla, la prueba falla.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, int> catalogo = new Dictionary<string, int>();
        catalogo["cuaderno"] = 35;

        // Pedido manipulado: el navegador manda su propio precio
        int cantidad = 2;
        int precioCliente = 1;

        Console.WriteLine("Confiando en el cliente: " + (cantidad * precioCliente));
        Console.WriteLine("Precio del servidor: " + (cantidad * catalogo["cuaderno"]));
    }
}`,
      explanation:
        "El navegador está en manos del usuario: cualquier campo que mande se puede editar. El precio correcto sólo lo conoce el servidor.",
      runnable: true,
      expectedOutput: `Confiando en el cliente: 2
Precio del servidor: 70`,
    },
    {
      type: "quiz",
      question:
        "El formulario de inscripción a talleres oculta el campo `costo` con `type=\"hidden\"`. ¿Qué caso de abuso hay que considerar?",
      options: [
        "Ninguno: un campo oculto no se puede modificar",
        "Que el usuario edite el campo oculto y mande `costo=0`",
        "Que el navegador no muestre el campo",
        "Que el taller se llene",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Oculto no es protegido: se edita con las herramientas del navegador en segundos.",
        "",
        "Eso es justo lo que hace `hidden`; no es un riesgo.",
        "Es una regla de negocio, no un caso de abuso.",
      ],
      explanation:
        "Todo lo que viene del cliente es entrada no confiable, aunque la interfaz no lo muestre. El costo se consulta en el servidor.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada caso de abuso con la regla que lo detiene.",
      pairs: [
        { left: "Mandar un precio menor al del catálogo", right: "Usar el precio guardado en el servidor" },
        { left: "Pedir cantidad negativa", right: "Validar cantidad entre 1 y 99" },
        { left: "Usar el mismo cupón diez veces", right: "Registrar cada cupón usado por usuario" },
        { left: "Comprar un producto inventado", right: "Rechazar lo que no está en el catálogo" },
      ],
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la validación: la cantidad debe ser al menos `1`, y el precio se toma del diccionario `catalogo`, no del cliente.",
      template: `if (!int.TryParse(p[1], out cantidad) || cantidad < {{0}} || cantidad > 99)
{
    Console.WriteLine(producto + ": RECHAZADO (cantidad)");
    continue;
}
int precio = {{1}}[producto];`,
      blanks: [{ answer: "1" }, { answer: "catalogo" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Carrito que no se deja engañar

Primero lee el **catálogo del servidor**: \`n\` y después \`n\` líneas \`producto precio\` (enteros).

Luego lee el **carrito que mandó el navegador**: \`m\` y después \`m\` líneas \`producto cantidad precioCliente\`. Para cada línea, en este orden:

1. Si el producto no está en el catálogo → \`<producto>: RECHAZADO (no existe)\`
2. Si \`cantidad\` no es entero o está fuera de 1..99 → \`<producto>: RECHAZADO (cantidad)\`
3. Si no → \`<producto>: <cantidad> x <precio> = <subtotal>\`, usando el precio **del catálogo**. Si \`precioCliente\` no es entero o es distinto del precio del catálogo, agrega al final \` (precio del cliente ignorado)\`.

Al final: \`Total: <suma de subtotales aceptados>\`.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, int> catalogo = new Dictionary<string, int>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            catalogo[p[0]] = int.Parse(p[1]);
        }

        int m = int.Parse(Console.ReadLine());
        int total = 0;
        for (int k = 0; k < m; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string producto = p[0];
            // TODO: existe, cantidad valida, precio del servidor
        }
        Console.WriteLine("Total: " + total);
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, int> catalogo = new Dictionary<string, int>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            catalogo[p[0]] = int.Parse(p[1]);
        }

        int m = int.Parse(Console.ReadLine());
        int total = 0;
        for (int k = 0; k < m; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string producto = p[0];
            if (!catalogo.ContainsKey(producto))
            {
                Console.WriteLine(producto + ": RECHAZADO (no existe)");
                continue;
            }

            int cantidad;
            if (!int.TryParse(p[1], out cantidad) || cantidad < 1 || cantidad > 99)
            {
                Console.WriteLine(producto + ": RECHAZADO (cantidad)");
                continue;
            }

            int precio = catalogo[producto];
            int subtotal = cantidad * precio;
            total += subtotal;

            string linea = producto + ": " + cantidad + " x " + precio + " = " + subtotal;
            int precioCliente;
            if (!int.TryParse(p[2], out precioCliente) || precioCliente != precio)
            {
                linea += " (precio del cliente ignorado)";
            }
            Console.WriteLine(linea);
        }
        Console.WriteLine("Total: " + total);
    }
}`,
        hints: [
          "¿De dónde debe salir el precio que multiplicas: del carrito o del catálogo?",
          "Del catálogo. El precio del cliente sólo sirve para avisar que no coincide.",
          "Usa `int.TryParse` para la cantidad: `abc` no debe tumbar el programa.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "2\ncuaderno 35\npluma 12\n3\ncuaderno 2 35\npluma 3 1\nlapiz 1 5\n",
            expectedStdout:
              "cuaderno: 2 x 35 = 70\npluma: 3 x 12 = 36 (precio del cliente ignorado)\nlapiz: RECHAZADO (no existe)\nTotal: 106\n",
            visible: true,
            description: "Precio manipulado y producto inexistente",
          },
          {
            stdin: "1\nmochila 400\n3\nmochila -1 400\nmochila 100 400\nmochila 1 400\n",
            expectedStdout:
              "mochila: RECHAZADO (cantidad)\nmochila: RECHAZADO (cantidad)\nmochila: 1 x 400 = 400\nTotal: 400\n",
            visible: false,
            description: "Cantidades fuera de rango",
          },
          {
            stdin: "1\ngoma 5\n1\ngoma abc 5\n",
            expectedStdout: "goma: RECHAZADO (cantidad)\nTotal: 0\n",
            visible: false,
            description: "Cantidad que no es número",
          },
        ],
      },
    },
  ],
});
