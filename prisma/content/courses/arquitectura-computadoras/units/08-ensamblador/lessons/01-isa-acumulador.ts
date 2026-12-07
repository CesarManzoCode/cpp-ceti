import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "isa-acumulador",
  title: "Una ISA de acumulador",
  description:
    "Conoce el conjunto de instrucciones de una máquina de acumulador y traduce ensamblador a código máquina.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# El contrato entre hardware y software

La **ISA** (arquitectura del conjunto de instrucciones) es la lista de instrucciones que una CPU entiende. El **ensamblador** las escribe con nombres (mnemónicos) en vez de números.

Nuestra ISA didáctica es de **acumulador**: casi todo pasa por el ACC.

| Mnemónico | Código | Efecto |
| --- | --- | --- |
| LOAD x | 1 | ACC ← M[x] |
| STORE x | 2 | M[x] ← ACC |
| ADD x | 3 | ACC ← ACC + M[x] |
| SUB x | 4 | ACC ← ACC − M[x] |
| JMP x | 5 | PC ← x |
| JZ x | 6 | si ACC = 0, PC ← x |
| OUT | 9 | imprime ACC |
| HALT | 0 | detener |

Ensamblar = traducir \`ADD 6\` a \`306\` (código × 100 + operando).`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <sstream>
#include <string>
#include <vector>
using namespace std;

int main() {
  vector<string> lineas = {"LOAD 5", "ADD 7", "HALT"};
  for (const string& linea : lineas) {
    istringstream entrada(linea);
    string mnemonico;
    int operando;
    entrada >> mnemonico;
    if (entrada >> operando) {
      cout << mnemonico << " con operando " << operando << endl;
    } else {
      cout << mnemonico << " sin operando" << endl;
    }
  }
  return 0;
}`,
      explanation:
        "`istringstream` lee una cadena como si fuera `cin`. Si después del mnemónico no hay número, la lectura falla y sabemos que la instrucción no lleva operando.",
      runnable: true,
      expectedOutput: `LOAD con operando 5
ADD con operando 7
HALT sin operando`,
    },
    {
      type: "quiz",
      question: "En una máquina de acumulador, ¿qué hace `ADD 7`?",
      options: [
        "ACC ← 7",
        "ACC ← ACC + 7",
        "ACC ← ACC + M[7]",
        "M[7] ← M[7] + 1",
      ],
      correctIndex: 2,
      feedbackPerOption: [
        "Eso sería un LOAD inmediato.",
        "Eso sería un ADD inmediato (lo verás con el modo #).",
        "",
        "Eso sería un incremento en memoria, que esta ISA no tiene.",
      ],
      explanation: "El operando es una DIRECCIÓN: se suma lo que hay guardado en la celda 7.",
    },
    {
      type: "fill_blank",
      prompt: "Lee el mnemónico y el operando de una línea de texto. Ambos huecos son el mismo operador de extracción.",
      template: `istringstream entrada(linea);
entrada {{0}} mnemonico {{1}} operando;`,
      blanks: [
        { answer: ">>", hint: "El mismo que usas con cin." },
        { answer: ">>", hint: "Se puede encadenar." },
      ],
      explanation: "Con `\"SUB 12\"` deja `mnemonico = \"SUB\"` y `operando = 12`.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada instrucción con su efecto.",
      pairs: [
        { left: "LOAD x", right: "ACC ← M[x]" },
        { left: "STORE x", right: "M[x] ← ACC" },
        { left: "JZ x", right: "Si ACC = 0, salta a x" },
        { left: "HALT", right: "Detiene la CPU" },
      ],
      explanation: "LOAD y STORE son las únicas que mueven datos entre memoria y ACC.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Ensamblador de una pasada

Lee \`n\` y luego \`n\` instrucciones (una por línea). \`HALT\` y \`OUT\` no llevan operando; las demás (\`LOAD\`, \`STORE\`, \`ADD\`, \`SUB\`, \`JMP\`, \`JZ\`) llevan un entero de 0 a 99. Imprime el código máquina de cada una con **3 dígitos** (código × 100 + operando, con ceros a la izquierda).

**Entrada**
\`\`\`
4
LOAD 5
ADD 6
STORE 7
HALT
\`\`\`

**Salida**
\`\`\`
105
306
207
000
\`\`\``,
        starterCode: `#include <iostream>
#include <iomanip>
#include <string>
using namespace std;

int main() {
  int n;
  cin >> n;
  for (int i = 0; i < n; i++) {
    string m;
    cin >> m;
    int op = 0, x = 0;
    // TODO: decide el código; lee el operando sólo si la instrucción lo lleva

    cout << setw(3) << setfill('0') << op * 100 + x << endl;
  }
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <iomanip>
#include <string>
using namespace std;

int main() {
  int n;
  cin >> n;
  for (int i = 0; i < n; i++) {
    string m;
    cin >> m;
    int op = 0, x = 0;
    if (m == "HALT") {
      op = 0;
    } else if (m == "OUT") {
      op = 9;
    } else {
      cin >> x;
      if (m == "LOAD") op = 1;
      else if (m == "STORE") op = 2;
      else if (m == "ADD") op = 3;
      else if (m == "SUB") op = 4;
      else if (m == "JMP") op = 5;
      else if (m == "JZ") op = 6;
    }
    cout << setw(3) << setfill('0') << op * 100 + x << endl;
  }
  return 0;
}`,
        hints: [
          "¿Qué instrucciones NO traen un número después?",
          "Si es HALT u OUT no leas operando; en cualquier otro caso, `cin >> x`.",
          "`setw(3) << setfill('0')` rellena con ceros a la izquierda.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          { stdin: "4\nLOAD 5\nADD 6\nSTORE 7\nHALT\n", expectedStdout: "105\n306\n207\n000\n", visible: true, description: "Ejemplo" },
          { stdin: "3\nJZ 12\nJMP 0\nOUT\n", expectedStdout: "612\n500\n900\n", visible: false, description: "Saltos y salida" },
          { stdin: "2\nSUB 99\nHALT\n", expectedStdout: "499\n000\n", visible: false, description: "Operando máximo" },
          { stdin: "1\nLOAD 0\n", expectedStdout: "100\n", visible: false, description: "Dirección 0" },
        ],
      },
    },
  ],
});
