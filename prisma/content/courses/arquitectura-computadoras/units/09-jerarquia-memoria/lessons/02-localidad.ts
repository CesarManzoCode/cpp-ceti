import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "localidad",
  title: "Localidad temporal y espacial",
  description:
    "Reconoce los patrones de acceso que aprovecha la caché y mide la localidad de una secuencia de direcciones.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Los programas son predecibles

- **Localidad temporal**: lo que usaste hace poco lo volverás a usar pronto (la variable de un ciclo, el código del propio ciclo).
- **Localidad espacial**: si usaste la dirección x, pronto usarás x + 1, x + 2… (recorrer un arreglo).

La caché trae **bloques** completos (p. ej. 64 bytes), no bytes sueltos: un acceso paga el viaje y los vecinos llegan "gratis".

En C++ una matriz se guarda **por filas**: \`m[i][j]\` está en \`base + (i · columnas + j) · tamaño\`. Recorrerla por filas visita direcciones consecutivas; por columnas, da saltos.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

int main() {
  const int filas = 2, columnas = 3, base = 100;
  cout << "Por filas:";
  for (int i = 0; i < filas; i++) {
    for (int j = 0; j < columnas; j++) {
      cout << " " << base + (i * columnas + j) * 4;
    }
  }
  cout << endl;
  cout << "Por columnas:";
  for (int j = 0; j < columnas; j++) {
    for (int i = 0; i < filas; i++) {
      cout << " " << base + (i * columnas + j) * 4;
    }
  }
  cout << endl;
  return 0;
}`,
      explanation:
        "Cada `int` ocupa 4 bytes. Por filas, las direcciones avanzan de 4 en 4; por columnas saltan 12 bytes (una fila entera) y regresan.",
      runnable: true,
      expectedOutput: `Por filas: 100 104 108 112 116 120
Por columnas: 100 112 104 116 108 120`,
    },
    {
      type: "quiz",
      question: "¿Por qué recorrer una matriz de C++ por filas suele ser más rápido que por columnas?",
      options: [
        "Porque el compilador sólo optimiza ciclos por filas",
        "Porque direcciones consecutivas caen en el mismo bloque de caché (localidad espacial)",
        "Porque las filas ocupan menos memoria",
        "Porque por columnas hay más instrucciones",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "El efecto existe aunque no optimices.",
        "",
        "Ocupan lo mismo; cambia el ORDEN de acceso.",
        "El número de instrucciones es igual.",
      ],
      explanation: "Un bloque traído para m[i][0] ya contiene m[i][1], m[i][2]…",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la dirección de `m[i][j]` en una matriz guardada por filas de `int` (4 bytes): el primer hueco es la variable con el número de columnas; el segundo, el tamaño del elemento.",
      template: `int direccion = base + (i * {{0}} + j) * {{1}};`,
      blanks: [
        { answer: "columnas", hint: "Cuántos elementos tiene cada fila." },
        { answer: "4", hint: "sizeof(int) típico." },
      ],
      explanation: "Saltas i filas completas y luego j elementos.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Medidor de localidad

Lee el tamaño de bloque \`B\` en bytes y el número \`n\` de accesos, y luego las \`n\` direcciones. La dirección \`d\` está en el bloque \`d / B\`.

Imprime:
- cuántos accesos caen en el **mismo bloque que el acceso anterior** (localidad espacial),
- cuántos accesos repiten una dirección **ya vista antes** (localidad temporal).

**Entrada**
\`\`\`
8 6
0 4 8 0 16 20
\`\`\`

**Salida**
\`\`\`
Mismo bloque que el anterior: 2
Direcciones repetidas: 1
\`\`\``,
        starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
  long long b;
  int n;
  cin >> b >> n;
  vector<long long> dirs(n);
  for (int i = 0; i < n; i++) {
    cin >> dirs[i];
  }
  int mismoBloque = 0, repetidas = 0;
  // TODO: compara con el acceso anterior y con todos los anteriores

  cout << "Mismo bloque que el anterior: " << mismoBloque << endl;
  cout << "Direcciones repetidas: " << repetidas << endl;
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
  long long b;
  int n;
  cin >> b >> n;
  vector<long long> dirs(n);
  for (int i = 0; i < n; i++) {
    cin >> dirs[i];
  }
  int mismoBloque = 0, repetidas = 0;
  for (int i = 0; i < n; i++) {
    if (i > 0 && dirs[i] / b == dirs[i - 1] / b) {
      mismoBloque++;
    }
    for (int j = 0; j < i; j++) {
      if (dirs[j] == dirs[i]) {
        repetidas++;
        break;
      }
    }
  }
  cout << "Mismo bloque que el anterior: " << mismoBloque << endl;
  cout << "Direcciones repetidas: " << repetidas << endl;
  return 0;
}`,
        hints: [
          "¿Con qué expresión sabes en qué bloque está una dirección?",
          "Mismo bloque: `dirs[i] / b == dirs[i - 1] / b` (desde i = 1).",
          "Repetida: busca la dirección entre las anteriores y cuenta UNA vez aunque aparezca varias.",
        ],
        difficulty: "medium",
        xpReward: 25,
        testCases: [
          { stdin: "8 6\n0 4 8 0 16 20\n", expectedStdout: "Mismo bloque que el anterior: 2\nDirecciones repetidas: 1\n", visible: true, description: "Ejemplo" },
          { stdin: "4 5\n100 100 100 101 200\n", expectedStdout: "Mismo bloque que el anterior: 3\nDirecciones repetidas: 2\n", visible: false, description: "Mucha reutilización" },
          { stdin: "16 1\n7\n", expectedStdout: "Mismo bloque que el anterior: 0\nDirecciones repetidas: 0\n", visible: false, description: "Un acceso" },
          { stdin: "2 4\n0 2 4 6\n", expectedStdout: "Mismo bloque que el anterior: 0\nDirecciones repetidas: 0\n", visible: false, description: "Bloques pequeños" },
          { stdin: "16 4\n5 9 5 300\n", expectedStdout: "Mismo bloque que el anterior: 2\nDirecciones repetidas: 1\n", visible: false, description: "Salto lejano" },
        ],
      },
    },
  ],
});
