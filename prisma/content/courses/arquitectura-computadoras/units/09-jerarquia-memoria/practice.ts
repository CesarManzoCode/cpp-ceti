import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "aoc-cache-amat",
    title: "AMAT medido con simulación",
    description: "Simula una caché de mapeo directo y calcula el tiempo promedio de acceso real de la secuencia.",
    prompt: `## AMAT de una secuencia

Lee \`B\` (bytes por bloque), \`L\` (líneas), el tiempo de acierto, la penalización por fallo, \`n\` y luego \`n\` direcciones. Simula una caché de mapeo directo que empieza vacía.

Imprime aciertos, fallos y el AMAT = acierto + (fallos / n) × penalización, con 2 decimales.

**Entrada**
\`\`\`
4 4 1 100 6
0 4 0 16 0 4
\`\`\`

**Salida**
\`\`\`
Aciertos: 2
Fallos: 4
AMAT: 67.67
\`\`\``,
    starterCode: `#include <iostream>
#include <iomanip>
#include <vector>
using namespace std;

int main() {
  long long b;
  int l, tAcierto, penalizacion, n;
  cin >> b >> l >> tAcierto >> penalizacion >> n;
  vector<bool> valido(l, false);
  vector<long long> etiqueta(l, 0);
  int aciertos = 0;
  // TODO: simula los n accesos y calcula el AMAT

  return 0;
}`,
    solutionCode: `#include <iostream>
#include <iomanip>
#include <vector>
using namespace std;

int main() {
  long long b;
  int l, tAcierto, penalizacion, n;
  cin >> b >> l >> tAcierto >> penalizacion >> n;
  vector<bool> valido(l, false);
  vector<long long> etiqueta(l, 0);
  int aciertos = 0;
  for (int k = 0; k < n; k++) {
    long long d;
    cin >> d;
    long long bloque = d / b;
    int indice = bloque % l;
    long long e = bloque / l;
    if (valido[indice] && etiqueta[indice] == e) {
      aciertos++;
    } else {
      valido[indice] = true;
      etiqueta[indice] = e;
    }
  }
  int fallos = n - aciertos;
  double amat = tAcierto + (double)fallos / n * penalizacion;
  cout << "Aciertos: " << aciertos << endl;
  cout << "Fallos: " << fallos << endl;
  cout << "AMAT: " << fixed << setprecision(2) << amat << endl;
  return 0;
}`,
    hints: [
      "¿Qué parte ya resolviste en la lección del simulador de caché?",
      "Reutiliza la simulación; sólo cambia lo que imprimes.",
      "La tasa de fallos es `(double)fallos / n`.",
    ],
    difficulty: "medium",
    xpReward: 30,
    testCases: [
      { stdin: "4 4 1 100 6\n0 4 0 16 0 4\n", expectedStdout: "Aciertos: 2\nFallos: 4\nAMAT: 67.67\n", visible: true, description: "Conflictos" },
      { stdin: "16 2 1 100 6\n0 4 8 12 16 0\n", expectedStdout: "Aciertos: 4\nFallos: 2\nAMAT: 34.33\n", visible: false, description: "Bloques grandes" },
      { stdin: "8 8 2 50 4\n100 100 100 100\n", expectedStdout: "Aciertos: 3\nFallos: 1\nAMAT: 14.50\n", visible: false, description: "Reutilización" },
      { stdin: "4 1 1 10 3\n0 64 0\n", expectedStdout: "Aciertos: 0\nFallos: 3\nAMAT: 11.00\n", visible: false, description: "Todo falla" },
    ],
  },
  {
    slug: "aoc-campos-bits",
    title: "Bits de etiqueta, índice y desplazamiento",
    description: "Calcula cuántos bits de la dirección usa cada campo de una caché.",
    prompt: `## Formato de dirección

Lee el ancho de la dirección \`A\` en bits, la capacidad de la caché \`C\` en bytes y el tamaño de bloque \`B\` en bytes (C y B potencias de 2, B ≤ C). La caché es de mapeo directo con C / B líneas.

Imprime cuántos bits ocupa cada campo.

**Entrada**
\`\`\`
32 1024 16
\`\`\`

**Salida**
\`\`\`
Etiqueta: 22
Índice: 6
Desplazamiento: 4
\`\`\``,
    starterCode: `#include <iostream>
using namespace std;

int log2Entero(long long x) {
  // TODO: cuántas veces puedes dividir entre 2 hasta llegar a 1
  return 0;
}

int main() {
  int a;
  long long c, b;
  cin >> a >> c >> b;
  // TODO
  return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int log2Entero(long long x) {
  int k = 0;
  while (x > 1) {
    x /= 2;
    k++;
  }
  return k;
}

int main() {
  int a;
  long long c, b;
  cin >> a >> c >> b;
  int desplazamiento = log2Entero(b);
  int indice = log2Entero(c / b);
  int etiqueta = a - indice - desplazamiento;
  cout << "Etiqueta: " << etiqueta << endl;
  cout << "Índice: " << indice << endl;
  cout << "Desplazamiento: " << desplazamiento << endl;
  return 0;
}`,
    hints: [
      "¿Cuántos bits necesitas para numerar B bytes?",
      "Desplazamiento = log₂ B; índice = log₂ (C / B).",
      "La etiqueta se queda con los bits restantes.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      { stdin: "32 1024 16\n", expectedStdout: "Etiqueta: 22\nÍndice: 6\nDesplazamiento: 4\n", visible: true, description: "1 KiB" },
      { stdin: "16 256 4\n", expectedStdout: "Etiqueta: 8\nÍndice: 6\nDesplazamiento: 2\n", visible: false, description: "Direcciones de 16 bits" },
      { stdin: "32 65536 64\n", expectedStdout: "Etiqueta: 16\nÍndice: 10\nDesplazamiento: 6\n", visible: false, description: "64 KiB" },
      { stdin: "8 8 8\n", expectedStdout: "Etiqueta: 5\nÍndice: 0\nDesplazamiento: 3\n", visible: false, description: "Una sola línea" },
    ],
  },
  {
    slug: "aoc-recorrido-matriz",
    title: "Filas contra columnas en la caché",
    description: "Compara los aciertos de recorrer una matriz por filas y por columnas.",
    prompt: `## ¿Por filas o por columnas?

Una matriz de \`R\` × \`C\` enteros de 4 bytes empieza en la dirección 0 y se guarda por filas: \`m[i][j]\` está en \`(i · C + j) · 4\`. Se recorre completa con una caché de mapeo directo de \`L\` líneas y bloques de \`B\` bytes, que empieza vacía en cada recorrido.

Lee \`R C B L\` e imprime los aciertos al recorrer por filas (i afuera, j adentro) y por columnas (j afuera, i adentro).

**Entrada**
\`\`\`
2 4 16 1
\`\`\`

**Salida**
\`\`\`
Filas: 6
Columnas: 0
\`\`\``,
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int aciertos(const vector<long long>& dirs, long long b, int l) {
  // TODO: simula la caché sobre dirs
  return 0;
}

int main() {
  int r, c, l;
  long long b;
  cin >> r >> c >> b >> l;
  vector<long long> porFilas, porColumnas;
  // TODO: arma las dos secuencias de direcciones

  cout << "Filas: " << aciertos(porFilas, b, l) << endl;
  cout << "Columnas: " << aciertos(porColumnas, b, l) << endl;
  return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int aciertos(const vector<long long>& dirs, long long b, int l) {
  vector<bool> valido(l, false);
  vector<long long> etiqueta(l, 0);
  int h = 0;
  for (long long d : dirs) {
    long long bloque = d / b;
    int i = bloque % l;
    long long e = bloque / l;
    if (valido[i] && etiqueta[i] == e) {
      h++;
    } else {
      valido[i] = true;
      etiqueta[i] = e;
    }
  }
  return h;
}

int main() {
  int r, c, l;
  long long b;
  cin >> r >> c >> b >> l;
  vector<long long> porFilas, porColumnas;
  for (int i = 0; i < r; i++) {
    for (int j = 0; j < c; j++) {
      porFilas.push_back((long long)(i * c + j) * 4);
    }
  }
  for (int j = 0; j < c; j++) {
    for (int i = 0; i < r; i++) {
      porColumnas.push_back((long long)(i * c + j) * 4);
    }
  }
  cout << "Filas: " << aciertos(porFilas, b, l) << endl;
  cout << "Columnas: " << aciertos(porColumnas, b, l) << endl;
  return 0;
}`,
    hints: [
      "¿Puedes separar \"generar direcciones\" de \"simular la caché\"?",
      "Escribe una función que reciba un `vector` de direcciones y regrese los aciertos.",
      "Las dos secuencias usan la misma fórmula de dirección; sólo cambia el orden de los ciclos.",
    ],
    difficulty: "hard",
    xpReward: 35,
    testCases: [
      { stdin: "2 4 16 1\n", expectedStdout: "Filas: 6\nColumnas: 0\n", visible: true, description: "Una línea" },
      { stdin: "4 4 16 2\n", expectedStdout: "Filas: 12\nColumnas: 0\n", visible: false, description: "Conflictos por columnas" },
      { stdin: "4 4 16 4\n", expectedStdout: "Filas: 12\nColumnas: 12\n", visible: false, description: "Caben todas las filas" },
      { stdin: "1 8 8 1\n", expectedStdout: "Filas: 4\nColumnas: 4\n", visible: false, description: "Una fila" },
      { stdin: "3 2 8 2\n", expectedStdout: "Filas: 3\nColumnas: 1\n", visible: false, description: "Tres filas, dos líneas" },
    ],
  },
] satisfies PracticeExerciseDefinition[];
