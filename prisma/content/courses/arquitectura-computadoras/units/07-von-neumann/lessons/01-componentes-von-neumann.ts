import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "componentes-von-neumann",
  title: "CPU, memoria y buses",
  description:
    "Identifica las piezas de la arquitectura de von Neumann y calcula cuánta memoria puede direccionar un bus.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# Programa almacenado

La idea de **von Neumann**: las instrucciones y los datos viven en la **misma memoria** y la CPU las lee igual. Para cambiar de programa no recableas nada: cargas otros números.

- **CPU**: unidad de control (decide qué hacer), ALU (calcula) y registros (memoria rapidísima interna).
- **Memoria**: celdas numeradas por una **dirección**.
- **Buses**: el de **direcciones** dice qué celda; el de **datos** lleva el valor; el de **control** indica leer/escribir y el ritmo.

Con un bus de direcciones de n bits hay **2ⁿ** celdas: con 16 bits, 65 536.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

int main() {
  int anchos[4] = {8, 16, 20, 32};
  for (int i = 0; i < 4; i++) {
    unsigned long long celdas = 1ULL << anchos[i];
    cout << anchos[i] << " bits -> " << celdas << " direcciones" << endl;
  }
  return 0;
}`,
      explanation:
        "Cada bit extra en el bus de direcciones DUPLICA la memoria direccionable. 20 bits (el 8086) dan 1 MiB; 32 bits, 4 GiB.",
      runnable: true,
      expectedOutput: `8 bits -> 256 direcciones
16 bits -> 65536 direcciones
20 bits -> 1048576 direcciones
32 bits -> 4294967296 direcciones`,
    },
    {
      type: "quiz",
      question: "¿Qué caracteriza a la arquitectura de von Neumann?",
      options: [
        "Tiene dos memorias: una para instrucciones y otra para datos",
        "Instrucciones y datos comparten la misma memoria",
        "No tiene registros",
        "Ejecuta varias instrucciones en el mismo ciclo",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Ésa es la arquitectura Harvard (común en microcontroladores).",
        "",
        "Los registros son parte esencial de la CPU.",
        "Eso es paralelismo, no la definición de von Neumann.",
      ],
      explanation:
        "Una sola memoria para todo; por eso instrucciones y datos compiten por el mismo bus (el famoso \"cuello de botella de von Neumann\").",
    },
    {
      type: "fill_blank",
      prompt:
        "Calcula la capacidad: el primer hueco es el operador que da 2 elevado a `bitsDireccion`; el segundo, cuántos bits tiene un byte.",
      template: `unsigned long long celdas = 1ULL {{0}} bitsDireccion;
unsigned long long bytes = celdas * (bitsDato / {{1}});`,
      blanks: [
        { answer: "<<", hint: "Corrimiento a la izquierda." },
        { answer: "8", hint: "Bits por byte." },
      ],
      explanation: "Si cada celda guarda 32 bits, cada celda son 4 bytes.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada componente con su función.",
      pairs: [
        { left: "Bus de direcciones", right: "Indica qué celda se lee o escribe" },
        { left: "Bus de datos", right: "Transporta el valor leído o escrito" },
        { left: "Bus de control", right: "Señales de lectura, escritura y reloj" },
        { left: "Unidad de control", right: "Decodifica la instrucción y da órdenes" },
        { left: "ALU", right: "Hace las operaciones aritméticas y lógicas" },
      ],
      explanation: "La unidad de control dirige; la ALU calcula; los buses comunican.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Capacidad de memoria

Lee el ancho del bus de direcciones \`a\` (1 a 32) y el ancho de cada celda en bits \`d\` (8, 16, 32 o 64). Imprime cuántas celdas se pueden direccionar y la capacidad total en bytes.

**Entrada**
\`\`\`
16 8
\`\`\`

**Salida**
\`\`\`
Celdas: 65536
Bytes: 65536
\`\`\``,
        starterCode: `#include <iostream>
using namespace std;

int main() {
  int a, d;
  cin >> a >> d;
  // TODO: celdas = 2^a, bytes = celdas * (d / 8)

  return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
  int a, d;
  cin >> a >> d;
  unsigned long long celdas = 1ULL << a;
  unsigned long long bytes = celdas * (d / 8);
  cout << "Celdas: " << celdas << endl;
  cout << "Bytes: " << bytes << endl;
  return 0;
}`,
        hints: [
          "¿Cuántas direcciones distintas forman a bits?",
          "Celdas = `1ULL << a` (usa `unsigned long long`).",
          "Cada celda ocupa d / 8 bytes.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          { stdin: "16 8\n", expectedStdout: "Celdas: 65536\nBytes: 65536\n", visible: true, description: "64 KiB" },
          { stdin: "10 32\n", expectedStdout: "Celdas: 1024\nBytes: 4096\n", visible: false, description: "Palabras de 32 bits" },
          { stdin: "20 16\n", expectedStdout: "Celdas: 1048576\nBytes: 2097152\n", visible: false, description: "Bus de 20 bits" },
          { stdin: "32 64\n", expectedStdout: "Celdas: 4294967296\nBytes: 34359738368\n", visible: false, description: "Grande" },
          { stdin: "1 8\n", expectedStdout: "Celdas: 2\nBytes: 2\n", visible: false, description: "Un bit" },
        ],
      },
    },
  ],
});
