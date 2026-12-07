import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "aoc-decodificar-instrucciones",
    title: "Desensamblador de 3 cifras",
    description: "Traduce instrucciones numéricas a su mnemónico.",
    prompt: `## Desensamblador

Lee \`n\` instrucciones de 3 cifras (código × 100 + dirección) e imprime cada una en texto:

| Código | Texto |
| --- | --- |
| 0 | \`HALT\` (sin dirección) |
| 1 | \`LOAD x\` |
| 2 | \`STORE x\` |
| 3 | \`ADD x\` |
| 4 | \`SUB x\` |
| 5 | \`JMP x\` |
| 6 | \`JZ x\` |
| otro | \`INVALIDA\` |

**Entrada**
\`\`\`
4
105 207 604 0
\`\`\`

**Salida**
\`\`\`
LOAD 5
STORE 7
JZ 4
HALT
\`\`\``,
    starterCode: `#include <iostream>
using namespace std;

int main() {
  int n;
  cin >> n;
  for (int i = 0; i < n; i++) {
    int ir;
    cin >> ir;
    int op = ir / 100;
    int dir = ir % 100;
    // TODO: imprime el mnemónico
  }
  return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
  int n;
  cin >> n;
  for (int i = 0; i < n; i++) {
    int ir;
    cin >> ir;
    int op = ir / 100;
    int dir = ir % 100;
    if (op == 0) {
      cout << "HALT";
    } else if (op == 1) {
      cout << "LOAD " << dir;
    } else if (op == 2) {
      cout << "STORE " << dir;
    } else if (op == 3) {
      cout << "ADD " << dir;
    } else if (op == 4) {
      cout << "SUB " << dir;
    } else if (op == 5) {
      cout << "JMP " << dir;
    } else if (op == 6) {
      cout << "JZ " << dir;
    } else {
      cout << "INVALIDA";
    }
    cout << endl;
  }
  return 0;
}`,
    hints: [
      "¿Qué parte del número es el código y cuál la dirección?",
      "`ir / 100` es el código; `ir % 100`, la dirección.",
      "Los códigos 7, 8 y 9 no existen en esta CPU: INVALIDA.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      { stdin: "4\n105 207 604 0\n", expectedStdout: "LOAD 5\nSTORE 7\nJZ 4\nHALT\n", visible: true, description: "Ejemplo" },
      { stdin: "3\n399 450 801\n", expectedStdout: "ADD 99\nSUB 50\nINVALIDA\n", visible: false, description: "Con inválida" },
      { stdin: "2\n500 999\n", expectedStdout: "JMP 0\nINVALIDA\n", visible: false, description: "Salto a 0" },
      { stdin: "1\n0\n", expectedStdout: "HALT\n", visible: false, description: "Sólo HALT" },
    ],
  },
  {
    slug: "aoc-cpu-con-salida",
    title: "CPU con instrucción OUT",
    description: "Ejecuta programas con saltos e imprime lo que mandan a la salida.",
    prompt: `## CPU con salida

Memoria de 100 celdas en cero. Lee \`n\` y \`n\` enteros (direcciones 0 a n − 1). Ejecuta desde PC = 0, ACC = 0 con los códigos 0 HALT, 1 LOAD, 2 STORE, 3 ADD, 4 SUB, 5 JMP, 6 JZ y **9 OUT** (imprime el ACC en su propia línea).

Si ya se ejecutaron 20 instrucciones sin llegar a HALT, imprime \`LIMITE\` y termina.

**Entrada**
\`\`\`
12
110 900 411 605 501 0 0 0 0 0 3 1
\`\`\`

**Salida**
\`\`\`
3
2
1
\`\`\``,
    starterCode: `#include <iostream>
using namespace std;

int main() {
  int memoria[100] = {0};
  int n;
  cin >> n;
  for (int i = 0; i < n; i++) {
    cin >> memoria[i];
  }
  int pc = 0, acc = 0, pasos = 0;
  // TODO: ciclo de instrucción con límite de 20 pasos

  return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
  int memoria[100] = {0};
  int n;
  cin >> n;
  for (int i = 0; i < n; i++) {
    cin >> memoria[i];
  }
  int pc = 0, acc = 0, pasos = 0;
  while (true) {
    if (pasos == 20) {
      cout << "LIMITE" << endl;
      break;
    }
    int ir = memoria[pc];
    pc = pc + 1;
    pasos++;
    int op = ir / 100;
    int dir = ir % 100;
    if (op == 0) {
      break;
    } else if (op == 1) {
      acc = memoria[dir];
    } else if (op == 2) {
      memoria[dir] = acc;
    } else if (op == 3) {
      acc = acc + memoria[dir];
    } else if (op == 4) {
      acc = acc - memoria[dir];
    } else if (op == 5) {
      pc = dir;
    } else if (op == 6) {
      if (acc == 0) pc = dir;
    } else if (op == 9) {
      cout << acc << endl;
    }
  }
  return 0;
}`,
    hints: [
      "¿Dónde revisas el límite de pasos: antes o después de ejecutar?",
      "Revisa `pasos == 20` al inicio de cada vuelta, antes de la búsqueda.",
      "OUT no cambia el ACC ni el PC: sólo imprime.",
    ],
    difficulty: "medium",
    xpReward: 30,
    testCases: [
      { stdin: "12\n110 900 411 605 501 0 0 0 0 0 3 1\n", expectedStdout: "3\n2\n1\n", visible: true, description: "Cuenta regresiva" },
      { stdin: "8\n106 307 900 0 0 0 20 22\n", expectedStdout: "42\n", visible: false, description: "Suma e imprime" },
      { stdin: "6\n105 900 305 900 0 5\n", expectedStdout: "5\n10\n", visible: false, description: "Dos salidas" },
      { stdin: "2\n900 500\n", expectedStdout: "0\n0\n0\n0\n0\n0\n0\n0\n0\n0\nLIMITE\n", visible: false, description: "Ciclo infinito" },
    ],
  },
  {
    slug: "aoc-mapa-memoria",
    title: "Mapa de memoria",
    description: "Asigna rangos de direcciones contiguos a los dispositivos de un sistema.",
    prompt: `## Mapa de memoria

Un sistema tiene un bus de direcciones de \`a\` bits (8 a 32). Lee \`a\`, el número \`k\` de dispositivos y \`k\` líneas \`NOMBRE tamaño\` (tamaño ≥ 1, en celdas). Asígnalos en orden, uno tras otro, desde la dirección 0.

Si la suma de tamaños excede 2ᵃ imprime sólo \`NO CABE\`. Si no, imprime por dispositivo \`NOMBRE inicio-fin\` en hexadecimal mayúsculas con ⌈a/4⌉ dígitos, y al final \`Libre: x\` (celdas sin asignar, en decimal).

**Entrada**
\`\`\`
16
3
ROM 4096
RAM 8192
ES 256
\`\`\`

**Salida**
\`\`\`
ROM 0000-0FFF
RAM 1000-2FFF
ES 3000-30FF
Libre: 52992
\`\`\``,
    starterCode: `#include <iostream>
#include <iomanip>
#include <string>
#include <vector>
using namespace std;

int main() {
  int a, k;
  cin >> a >> k;
  vector<string> nombres(k);
  vector<unsigned long long> tam(k);
  unsigned long long total = 0;
  for (int i = 0; i < k; i++) {
    cin >> nombres[i] >> tam[i];
    total += tam[i];
  }
  // TODO: valida capacidad, imprime rangos y espacio libre

  return 0;
}`,
    solutionCode: `#include <iostream>
#include <iomanip>
#include <string>
#include <vector>
using namespace std;

int main() {
  int a, k;
  cin >> a >> k;
  vector<string> nombres(k);
  vector<unsigned long long> tam(k);
  unsigned long long total = 0;
  for (int i = 0; i < k; i++) {
    cin >> nombres[i] >> tam[i];
    total += tam[i];
  }
  unsigned long long capacidad = 1ULL << a;
  if (total > capacidad) {
    cout << "NO CABE" << endl;
    return 0;
  }
  int ancho = (a + 3) / 4;
  unsigned long long inicio = 0;
  for (int i = 0; i < k; i++) {
    unsigned long long fin = inicio + tam[i] - 1;
    cout << nombres[i] << " " << uppercase << hex << setfill('0')
         << setw(ancho) << inicio << "-" << setw(ancho) << fin << dec << endl;
    inicio = fin + 1;
  }
  cout << "Libre: " << capacidad - total << endl;
  return 0;
}`,
    hints: [
      "¿Dónde empieza cada dispositivo respecto al anterior?",
      "fin = inicio + tamaño − 1; el siguiente empieza en fin + 1.",
      "Usa `setw` antes de CADA número y regresa a `dec` antes de imprimir el espacio libre.",
    ],
    difficulty: "medium",
    xpReward: 30,
    testCases: [
      { stdin: "16\n3\nROM 4096\nRAM 8192\nES 256\n", expectedStdout: "ROM 0000-0FFF\nRAM 1000-2FFF\nES 3000-30FF\nLibre: 52992\n", visible: true, description: "Tres dispositivos" },
      { stdin: "8\n2\nA 128\nB 128\n", expectedStdout: "A 00-7F\nB 80-FF\nLibre: 0\n", visible: false, description: "Memoria llena" },
      { stdin: "8\n2\nA 200\nB 100\n", expectedStdout: "NO CABE\n", visible: false, description: "Excede" },
      { stdin: "12\n1\nRAM 1024\n", expectedStdout: "RAM 000-3FF\nLibre: 3072\n", visible: false, description: "Ancho de 3 dígitos" },
      { stdin: "16\n1\nROM 1\n", expectedStdout: "ROM 0000-0000\nLibre: 65535\n", visible: false, description: "Una celda" },
    ],
  },
] satisfies PracticeExerciseDefinition[];
