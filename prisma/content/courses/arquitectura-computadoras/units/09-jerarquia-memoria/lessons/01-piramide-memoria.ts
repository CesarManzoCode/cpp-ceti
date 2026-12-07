import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "piramide-memoria",
  title: "La pirámide: registros, caché, RAM y disco",
  description:
    "Compara capacidad, velocidad y costo de cada nivel de memoria y calcula el costo en ciclos de una serie de accesos.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# Rápida, grande y barata: escoge dos

| Nivel | Latencia aproximada | Capacidad típica |
| --- | --- | --- |
| Registros | 1 ciclo | cientos de bytes |
| Caché L1 | ~4 ciclos | decenas de KiB |
| Caché L2 | ~12 ciclos | cientos de KiB a MiB |
| RAM | ~200 ciclos | GiB |
| Disco SSD | ~100 000 ciclos o más | cientos de GiB |

Hacia abajo crecen la capacidad y la latencia y baja el costo por byte. La jerarquía funciona porque los programas reutilizan casi siempre los mismos datos: se mantienen arriba, cerca de la CPU. (Las cifras son órdenes de magnitud; varían por procesador.)`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string niveles[4] = {"Registro", "L1", "L2", "RAM"};
  int ciclos[4] = {1, 4, 12, 200};
  cout << "Latencia en ciclos" << endl;
  for (int i = 0; i < 4; i++) {
    cout << niveles[i] << ": " << ciclos[i] << endl;
  }
  cout << "RAM / L1 = " << ciclos[3] / ciclos[1] << endl;
  return 0;
}`,
      explanation:
        "Ir a RAM cuesta unas 50 veces más que encontrar el dato en L1. Por eso un fallo de caché se nota tanto en el rendimiento.",
      runnable: true,
      expectedOutput: `Latencia en ciclos
Registro: 1
L1: 4
L2: 12
RAM: 200
RAM / L1 = 50`,
    },
    {
      type: "quiz",
      question: "Al bajar en la pirámide de memoria (de registros hacia disco)…",
      options: [
        "aumentan la capacidad y la latencia, y baja el costo por byte",
        "aumentan la velocidad y el costo por byte",
        "todo se mantiene igual salvo la capacidad",
        "baja la capacidad y sube la velocidad",
      ],
      correctIndex: 0,
      feedbackPerOption: [
        "",
        "Es al revés: abajo es más lento y más barato.",
        "La latencia cambia varios órdenes de magnitud.",
        "Abajo hay MÁS capacidad.",
      ],
      explanation: "Los niveles bajos son grandes, lentos y baratos; los altos, pequeños, rápidos y caros.",
    },
    {
      type: "fill_blank",
      prompt:
        "Convierte una capacidad en KiB a bytes y a bits: el primer hueco es el operador; el segundo, los bits por byte.",
      template: `long long bytes = kib {{0}} 1024;
long long bits = bytes * {{1}};`,
      blanks: [
        { answer: "*", hint: "1 KiB son 1024 bytes." },
        { answer: "8", hint: "Bits en un byte." },
      ],
      explanation: "32 KiB de L1 = 32 768 bytes = 262 144 bits.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada nivel con su descripción.",
      pairs: [
        { left: "Registros", right: "Dentro de la CPU, ~1 ciclo" },
        { left: "Caché", right: "SRAM pequeña junto a los núcleos" },
        { left: "RAM", right: "DRAM principal, volátil" },
        { left: "Disco", right: "Almacenamiento persistente y lento" },
      ],
      explanation: "Sólo el disco conserva los datos sin energía.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Costo de una serie de accesos

Latencias en ciclos: \`REG\` = 1, \`L1\` = 4, \`L2\` = 12, \`RAM\` = 200, \`DISCO\` = 100000.

Lee \`n\` y luego \`n\` nombres de nivel (donde se encontró cada dato). Imprime el total de ciclos y el promedio por acceso con 2 decimales.

**Entrada**
\`\`\`
5
L1 L1 RAM REG L2
\`\`\`

**Salida**
\`\`\`
Total: 221
Promedio: 44.20
\`\`\``,
        starterCode: `#include <iostream>
#include <iomanip>
#include <string>
using namespace std;

int main() {
  int n;
  cin >> n;
  long long total = 0;
  for (int i = 0; i < n; i++) {
    string nivel;
    cin >> nivel;
    // TODO: suma la latencia del nivel
  }
  // TODO: imprime total y promedio
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <iomanip>
#include <string>
using namespace std;

int main() {
  int n;
  cin >> n;
  long long total = 0;
  for (int i = 0; i < n; i++) {
    string nivel;
    cin >> nivel;
    if (nivel == "REG") total += 1;
    else if (nivel == "L1") total += 4;
    else if (nivel == "L2") total += 12;
    else if (nivel == "RAM") total += 200;
    else if (nivel == "DISCO") total += 100000;
  }
  double promedio = (double)total / n;
  cout << "Total: " << total << endl;
  cout << "Promedio: " << fixed << setprecision(2) << promedio << endl;
  return 0;
}`,
        hints: [
          "¿Cómo traduces cada nombre a su latencia?",
          "Una cadena de `if / else if` por nombre.",
          "Convierte a `double` antes de dividir para no perder los decimales.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          { stdin: "5\nL1 L1 RAM REG L2\n", expectedStdout: "Total: 221\nPromedio: 44.20\n", visible: true, description: "Mezcla" },
          { stdin: "1\nDISCO\n", expectedStdout: "Total: 100000\nPromedio: 100000.00\n", visible: false, description: "Sólo disco" },
          { stdin: "4\nREG REG REG REG\n", expectedStdout: "Total: 4\nPromedio: 1.00\n", visible: false, description: "Sólo registros" },
          { stdin: "3\nL2 RAM L1\n", expectedStdout: "Total: 216\nPromedio: 72.00\n", visible: false, description: "Tres niveles" },
        ],
      },
    },
  ],
});
