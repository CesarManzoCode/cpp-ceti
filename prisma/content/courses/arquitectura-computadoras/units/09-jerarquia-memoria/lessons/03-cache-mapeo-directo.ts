import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "cache-mapeo-directo",
  title: "Caché de mapeo directo",
  description:
    "Parte una dirección en etiqueta, índice y desplazamiento para saber en qué línea de la caché le toca vivir.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Cada bloque tiene UNA línea posible

En una caché de **mapeo directo** con \`L\` líneas de \`B\` bytes, una dirección se divide en:

| Campo | Cálculo | Para qué sirve |
| --- | --- | --- |
| Desplazamiento | dirección % B | byte dentro del bloque |
| Índice | (dirección / B) % L | línea de la caché |
| Etiqueta | (dirección / B) / L | distingue bloques que comparten línea |

Ejemplo con B = 4 y L = 16: la dirección 423 está en el bloque 105 → desplazamiento 3, índice 9, etiqueta 6.

Como B y L son potencias de 2, en bits es sólo cortar: 423 = \`110 1001 11\` → etiqueta \`110\`, índice \`1001\`, desplazamiento \`11\`.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

int main() {
  int direccion = 423;
  int tamBloque = 4, lineas = 16;
  int desplazamiento = direccion % tamBloque;
  int bloque = direccion / tamBloque;
  int indice = bloque % lineas;
  int etiqueta = bloque / lineas;
  cout << "Bloque: " << bloque << endl;
  cout << "Etiqueta: " << etiqueta << endl;
  cout << "Índice: " << indice << endl;
  cout << "Desplazamiento: " << desplazamiento << endl;
  return 0;
}`,
      explanation:
        "Primero obtienes el número de bloque; el índice y la etiqueta salen de dividir ese bloque entre el número de líneas.",
      runnable: true,
      expectedOutput: `Bloque: 105
Etiqueta: 6
Índice: 9
Desplazamiento: 3`,
    },
    {
      type: "quiz",
      question: "Una caché de mapeo directo tiene 64 líneas de 16 bytes. ¿Cuántos bits de la dirección son de desplazamiento?",
      options: ["4", "6", "16", "64"],
      correctIndex: 0,
      feedbackPerOption: [
        "",
        "6 bits son los del índice (64 líneas).",
        "16 es el tamaño del bloque en bytes, no en bits.",
        "64 es el número de líneas.",
      ],
      explanation: "16 bytes por bloque = 2⁴: hacen falta 4 bits para elegir el byte.",
    },
    {
      type: "fill_blank",
      prompt:
        "Calcula los campos con aritmética: el primer hueco es la variable con el tamaño del bloque; el segundo, la del número de líneas.",
      template: `int bloque = direccion / {{0}};
int indice = bloque % {{1}};
int etiqueta = bloque / lineas;`,
      blanks: [
        { answer: "tamBloque", hint: "Bytes por bloque." },
        { answer: "lineas", hint: "Líneas de la caché." },
      ],
      explanation: "Dividir y sacar residuo entre potencias de 2 equivale a correr y enmascarar bits.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada campo con su propósito.",
      pairs: [
        { left: "Desplazamiento", right: "Byte dentro del bloque" },
        { left: "Índice", right: "Línea de la caché donde debe estar" },
        { left: "Etiqueta", right: "Distingue bloques que comparten línea" },
        { left: "Bit de validez", right: "Indica si la línea ya tiene datos" },
      ],
      explanation: "La caché guarda etiqueta y bit de validez junto a cada bloque.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Partir direcciones

Lee el tamaño de bloque \`B\` y el número de líneas \`L\` (potencias de 2), luego \`q\` y \`q\` direcciones (enteros ≥ 0). Para cada una imprime \`E=etiqueta I=índice D=desplazamiento\`.

**Entrada**
\`\`\`
4 16
3
423 0 64
\`\`\`

**Salida**
\`\`\`
E=6 I=9 D=3
E=0 I=0 D=0
E=1 I=0 D=0
\`\`\``,
        starterCode: `#include <iostream>
using namespace std;

int main() {
  long long b, l;
  int q;
  cin >> b >> l >> q;
  for (int i = 0; i < q; i++) {
    long long d;
    cin >> d;
    // TODO: calcula etiqueta, índice y desplazamiento
  }
  return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
  long long b, l;
  int q;
  cin >> b >> l >> q;
  for (int i = 0; i < q; i++) {
    long long d;
    cin >> d;
    long long bloque = d / b;
    long long desplazamiento = d % b;
    long long indice = bloque % l;
    long long etiqueta = bloque / l;
    cout << "E=" << etiqueta << " I=" << indice << " D=" << desplazamiento << endl;
  }
  return 0;
}`,
        hints: [
          "¿Qué número calculas primero para obtener índice y etiqueta?",
          "bloque = d / B; desplazamiento = d % B.",
          "índice = bloque % L; etiqueta = bloque / L.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          { stdin: "4 16\n3\n423 0 64\n", expectedStdout: "E=6 I=9 D=3\nE=0 I=0 D=0\nE=1 I=0 D=0\n", visible: true, description: "Ejemplo" },
          { stdin: "8 4\n2\n31 100\n", expectedStdout: "E=0 I=3 D=7\nE=3 I=0 D=4\n", visible: false, description: "Bloques de 8" },
          { stdin: "1 1\n1\n77\n", expectedStdout: "E=77 I=0 D=0\n", visible: false, description: "Caché de una línea" },
          { stdin: "16 8\n2\n255 4096\n", expectedStdout: "E=1 I=7 D=15\nE=32 I=0 D=0\n", visible: false, description: "Direcciones grandes" },
        ],
      },
    },
  ],
});
