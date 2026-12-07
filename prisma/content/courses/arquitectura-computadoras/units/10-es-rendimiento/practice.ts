import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "aoc-tiempo-cpu",
    title: "Tiempo de CPU por mezcla de instrucciones",
    description: "Calcula ciclos, CPI promedio y tiempo de ejecución a partir de una mezcla de instrucciones.",
    prompt: `## Tiempo de CPU

Lee \`k\` (tipos de instrucción) y la frecuencia en MHz. Luego \`k\` líneas, cada una con la cantidad de instrucciones de ese tipo y su CPI (enteros).

Imprime los ciclos totales, el CPI promedio y el tiempo en microsegundos (ciclos ÷ MHz), ambos con 2 decimales.

**Entrada**
\`\`\`
3 1000
500 1
300 2
200 3
\`\`\`

**Salida**
\`\`\`
Ciclos: 1700
CPI: 1.70
Tiempo: 1.70 us
\`\`\``,
    starterCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
  int k;
  long long mhz;
  cin >> k >> mhz;
  long long ciclos = 0, instrucciones = 0;
  for (int i = 0; i < k; i++) {
    long long cantidad, cpi;
    cin >> cantidad >> cpi;
    // TODO: acumula ciclos e instrucciones
  }
  // TODO: imprime ciclos, CPI y tiempo
  return 0;
}`,
    solutionCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
  int k;
  long long mhz;
  cin >> k >> mhz;
  long long ciclos = 0, instrucciones = 0;
  for (int i = 0; i < k; i++) {
    long long cantidad, cpi;
    cin >> cantidad >> cpi;
    ciclos += cantidad * cpi;
    instrucciones += cantidad;
  }
  double cpiPromedio = (double)ciclos / instrucciones;
  double tiempo = (double)ciclos / mhz;
  cout << "Ciclos: " << ciclos << endl;
  cout << fixed << setprecision(2);
  cout << "CPI: " << cpiPromedio << endl;
  cout << "Tiempo: " << tiempo << " us" << endl;
  return 0;
}`,
    hints: [
      "¿Cuántos ciclos aporta cada tipo de instrucción?",
      "Ciclos = Σ cantidad · CPI; CPI promedio = ciclos / Σ cantidad.",
      "Con la frecuencia en MHz, ciclos / MHz da microsegundos.",
    ],
    difficulty: "easy",
    xpReward: 25,
    testCases: [
      { stdin: "3 1000\n500 1\n300 2\n200 3\n", expectedStdout: "Ciclos: 1700\nCPI: 1.70\nTiempo: 1.70 us\n", visible: true, description: "Ejemplo" },
      { stdin: "1 500\n1000 4\n", expectedStdout: "Ciclos: 4000\nCPI: 4.00\nTiempo: 8.00 us\n", visible: false, description: "Un solo tipo" },
      { stdin: "2 2000\n100 1\n100 2\n", expectedStdout: "Ciclos: 300\nCPI: 1.50\nTiempo: 0.15 us\n", visible: false, description: "Reloj rápido" },
      { stdin: "2 100\n7 3\n3 1\n", expectedStdout: "Ciclos: 24\nCPI: 2.40\nTiempo: 0.24 us\n", visible: false, description: "Pocas instrucciones" },
    ],
  },
  {
    slug: "aoc-comparar-procesadores",
    title: "¿Qué procesador es más rápido?",
    description: "Compara dos procesadores con la ecuación del tiempo de CPU y calcula cuántas veces es más rápido uno que otro.",
    prompt: `## Comparar procesadores

Lee dos líneas, una por procesador (A y B), cada una con: instrucciones, CPI (decimal) y frecuencia en MHz. El tiempo en microsegundos es instrucciones × CPI ÷ MHz.

Imprime ambos tiempos con 2 decimales y quién es más rápido con cuántas veces (tiempo lento ÷ tiempo rápido, 2 decimales). Si los tiempos son iguales imprime \`Empate\`.

**Entrada**
\`\`\`
1000 2.0 500
1000 1.5 250
\`\`\`

**Salida**
\`\`\`
A: 4.00 us
B: 6.00 us
Más rápido: A (1.50 veces)
\`\`\``,
    starterCode: `#include <iostream>
#include <iomanip>
#include <cmath>
using namespace std;

int main() {
  double instA, cpiA, mhzA, instB, cpiB, mhzB;
  cin >> instA >> cpiA >> mhzA >> instB >> cpiB >> mhzB;
  // TODO: calcula los tiempos y compáralos

  return 0;
}`,
    solutionCode: `#include <iostream>
#include <iomanip>
#include <cmath>
using namespace std;

int main() {
  double instA, cpiA, mhzA, instB, cpiB, mhzB;
  cin >> instA >> cpiA >> mhzA >> instB >> cpiB >> mhzB;
  double tA = instA * cpiA / mhzA;
  double tB = instB * cpiB / mhzB;
  cout << fixed << setprecision(2);
  cout << "A: " << tA << " us" << endl;
  cout << "B: " << tB << " us" << endl;
  if (fabs(tA - tB) < 1e-9) {
    cout << "Empate" << endl;
  } else if (tA < tB) {
    cout << "Más rápido: A (" << tB / tA << " veces)" << endl;
  } else {
    cout << "Más rápido: B (" << tA / tB << " veces)" << endl;
  }
  return 0;
}`,
    hints: [
      "¿Qué dato decide quién es más rápido: la frecuencia, el CPI o el tiempo?",
      "Calcula el tiempo de cada uno con instrucciones × CPI ÷ MHz.",
      "Compara los tiempos con una tolerancia pequeña (`fabs(tA - tB) < 1e-9`).",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      { stdin: "1000 2.0 500\n1000 1.5 250\n", expectedStdout: "A: 4.00 us\nB: 6.00 us\nMás rápido: A (1.50 veces)\n", visible: true, description: "Más MHz gana" },
      { stdin: "2000 1.0 1000\n2000 1.0 2000\n", expectedStdout: "A: 2.00 us\nB: 1.00 us\nMás rápido: B (2.00 veces)\n", visible: false, description: "Gana B" },
      { stdin: "100 1.0 100\n100 2.0 200\n", expectedStdout: "A: 1.00 us\nB: 1.00 us\nEmpate\n", visible: false, description: "Empate por CPI y frecuencia" },
      { stdin: "500 4 1000\n1000 1 500\n", expectedStdout: "A: 2.00 us\nB: 2.00 us\nEmpate\n", visible: false, description: "Empate con distintas instrucciones" },
    ],
  },
  {
    slug: "aoc-pipeline-saltos",
    title: "Pipeline con saltos mal predichos",
    description: "Agrega al pipeline la penalización de los saltos mal predichos y calcula el CPI efectivo.",
    prompt: `## Penalización por saltos

Lee \`k\` (etapas), \`n\` (instrucciones), \`s\` (saltos mal predichos) y \`p\` (ciclos perdidos por cada uno). Los ciclos totales son k + n − 1 + s · p.

Imprime los ciclos y el CPI efectivo (ciclos ÷ n) con 2 decimales.

**Entrada**
\`\`\`
5 100 10 2
\`\`\`

**Salida**
\`\`\`
Ciclos: 124
CPI: 1.24
\`\`\``,
    starterCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
  long long k, n, s, p;
  cin >> k >> n >> s >> p;
  // TODO: ciclos con penalización y CPI efectivo

  return 0;
}`,
    solutionCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
  long long k, n, s, p;
  cin >> k >> n >> s >> p;
  long long ciclos = k + n - 1 + s * p;
  double cpi = (double)ciclos / n;
  cout << "Ciclos: " << ciclos << endl;
  cout << "CPI: " << fixed << setprecision(2) << cpi << endl;
  return 0;
}`,
    hints: [
      "¿Cuántos ciclos tardaría el pipeline si no hubiera saltos?",
      "Súmale s · p burbujas de control.",
      "Un pipeline ideal tiende a CPI 1; cada fallo de predicción lo sube.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      { stdin: "5 100 10 2\n", expectedStdout: "Ciclos: 124\nCPI: 1.24\n", visible: true, description: "Ejemplo" },
      { stdin: "5 1 0 3\n", expectedStdout: "Ciclos: 5\nCPI: 5.00\n", visible: false, description: "Una instrucción" },
      { stdin: "5 20 5 1\n", expectedStdout: "Ciclos: 29\nCPI: 1.45\n", visible: false, description: "Penalización de un ciclo" },
      { stdin: "3 1000 100 2\n", expectedStdout: "Ciclos: 1202\nCPI: 1.20\n", visible: false, description: "Programa largo" },
    ],
  },
] satisfies PracticeExerciseDefinition[];
