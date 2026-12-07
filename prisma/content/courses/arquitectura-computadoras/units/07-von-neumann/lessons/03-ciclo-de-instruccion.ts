import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "ciclo-de-instruccion",
  title: "El ciclo búsqueda-decodificación-ejecución",
  description:
    "Escribe el ciclo que repite una CPU hasta encontrar HALT y ejecuta un programa guardado en memoria.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# El ciclo que nunca para

Una CPU repite tres fases mientras no encuentre HALT:

1. **Búsqueda (fetch):** IR ← M[PC]; PC ← PC + 1.
2. **Decodificación (decode):** separar código de operación y dirección.
3. **Ejecución (execute):**

| Código | Instrucción | Efecto |
| --- | --- | --- |
| 1 | LOAD x | ACC ← M[x] |
| 2 | STORE x | M[x] ← ACC |
| 3 | ADD x | ACC ← ACC + M[x] |
| 4 | SUB x | ACC ← ACC − M[x] |
| 0 | HALT | detener |

Programa \`105 306 207 000\` con M[5]=12 y M[6]=30: carga 12, suma 30 y guarda 42 en M[7].`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

int main() {
  int memoria[100] = {105, 306, 207, 0, 0, 12, 30, 0};
  int pc = 0, acc = 0;
  bool corriendo = true;
  while (corriendo) {
    int dirInstr = pc;
    int ir = memoria[pc];      // búsqueda
    pc = pc + 1;
    int opcode = ir / 100;     // decodificación
    int dir = ir % 100;
    switch (opcode) {          // ejecución
      case 1:
        acc = memoria[dir];
        cout << dirInstr << ": LOAD " << dir << " -> ACC=" << acc << endl;
        break;
      case 2:
        memoria[dir] = acc;
        cout << dirInstr << ": STORE " << dir << " -> M[" << dir << "]=" << acc << endl;
        break;
      case 3:
        acc = acc + memoria[dir];
        cout << dirInstr << ": ADD " << dir << " -> ACC=" << acc << endl;
        break;
      case 4:
        acc = acc - memoria[dir];
        cout << dirInstr << ": SUB " << dir << " -> ACC=" << acc << endl;
        break;
      default:
        cout << dirInstr << ": HALT" << endl;
        corriendo = false;
    }
  }
  return 0;
}`,
      explanation:
        "El arreglo de 100 celdas ES la memoria: el programa y sus datos están juntos, como en von Neumann. El `switch` hace el papel de la unidad de control.",
      runnable: true,
      expectedOutput: `0: LOAD 5 -> ACC=12
1: ADD 6 -> ACC=42
2: STORE 7 -> M[7]=42
3: HALT`,
    },
    {
      type: "quiz",
      question: "En nuestro ciclo, ¿en qué fase se incrementa el PC?",
      options: [
        "Al final de la búsqueda",
        "Durante la decodificación",
        "Sólo cuando la instrucción es ADD",
        "Nunca: el PC no cambia",
      ],
      correctIndex: 0,
      feedbackPerOption: [
        "",
        "Decodificar sólo separa los campos del IR.",
        "Todas las instrucciones avanzan el PC.",
        "Si no cambiara, la CPU ejecutaría siempre la misma instrucción.",
      ],
      explanation:
        "Apenas se copia la instrucción al IR, el PC ya apunta a la siguiente. Un salto, después, puede sobrescribirlo.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la ejecución de LOAD y STORE: el primer hueco es el índice de memoria que se lee; el segundo, el registro que se escribe en memoria.",
      template: `case 1: acc = memoria[{{0}}]; break;
case 2: memoria[dir] = {{1}}; break;`,
      blanks: [
        { answer: "dir", hint: "La dirección decodificada." },
        { answer: "acc", hint: "El acumulador." },
      ],
      explanation: "LOAD trae de memoria al ACC; STORE lleva del ACC a memoria.",
    },
    {
      type: "code_completion",
      prompt: "Ordena una vuelta del ciclo de instrucción.",
      lines: [
        "mar = pc;",
        "mdr = memoria[mar];",
        "ir = mdr;",
        "pc = pc + 1;",
        "opcode = ir / 100;",
        "ejecutar(opcode, ir % 100);",
      ],
      explanation: "Las cuatro primeras líneas son la búsqueda, la quinta decodifica y la última ejecuta.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Mini CPU

La memoria tiene 100 celdas en cero. Lee \`n\` y luego \`n\` enteros que se cargan en las direcciones 0 a n − 1. Ejecuta desde PC = 0 y ACC = 0 con los códigos 1 LOAD, 2 STORE, 3 ADD, 4 SUB y 0 HALT (el programa siempre termina en HALT).

Al terminar imprime el ACC y cuántas instrucciones se ejecutaron (contando el HALT).

**Entrada**
\`\`\`
8
105 306 207 0 0 12 30 0
\`\`\`

**Salida**
\`\`\`
ACC=42
Instrucciones=4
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
  int pc = 0, acc = 0, ejecutadas = 0;
  // TODO: ciclo búsqueda - decodificación - ejecución

  cout << "ACC=" << acc << endl;
  cout << "Instrucciones=" << ejecutadas << endl;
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
  int pc = 0, acc = 0, ejecutadas = 0;
  while (pc < 100) {
    int ir = memoria[pc];
    pc = pc + 1;
    ejecutadas++;
    int opcode = ir / 100;
    int dir = ir % 100;
    if (opcode == 0) {
      break;
    } else if (opcode == 1) {
      acc = memoria[dir];
    } else if (opcode == 2) {
      memoria[dir] = acc;
    } else if (opcode == 3) {
      acc = acc + memoria[dir];
    } else if (opcode == 4) {
      acc = acc - memoria[dir];
    }
  }
  cout << "ACC=" << acc << endl;
  cout << "Instrucciones=" << ejecutadas << endl;
  return 0;
}`,
        hints: [
          "¿Qué tres pasos repites en cada vuelta del ciclo?",
          "Búsqueda: `ir = memoria[pc]; pc++`. Decodificación: `/ 100` y `% 100`.",
          "Cuenta la instrucción ANTES de revisar si es HALT, para incluirlo.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          { stdin: "8\n105 306 207 0 0 12 30 0\n", expectedStdout: "ACC=42\nInstrucciones=4\n", visible: true, description: "Suma y guarda" },
          { stdin: "7\n105 406 306 0 0 50 8\n", expectedStdout: "ACC=50\nInstrucciones=4\n", visible: false, description: "Resta y suma" },
          { stdin: "1\n0\n", expectedStdout: "ACC=0\nInstrucciones=1\n", visible: false, description: "Sólo HALT" },
          { stdin: "9\n107 307 208 108 308 0 0 21 0\n", expectedStdout: "ACC=84\nInstrucciones=6\n", visible: false, description: "Usa lo que guardó" },
        ],
      },
    },
  ],
});
