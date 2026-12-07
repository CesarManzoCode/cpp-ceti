import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "cisc-vs-risc",
  title: "CISC contra RISC",
  description:
    "Compara las dos filosofías de diseño de ISA y traduce instrucciones complejas a secuencias load/store.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Dos filosofías

| | CISC (x86) | RISC (ARM, RISC-V) |
| --- | --- | --- |
| Instrucciones | muchas y complejas | pocas y simples |
| Longitud | variable | fija (p. ej. 32 bits) |
| Memoria | casi cualquier instrucción la usa | **sólo** LOAD y STORE (*load/store*) |
| Registros | pocos | muchos |
| Ciclos por instrucción | varios | ~1, ideal para pipeline |

Para \`a = b + c\` con todo en memoria: CISC usa **una** instrucción (\`ADD a, b, c\`) que tarda varios ciclos; RISC usa **cuatro** simples: \`LW\`, \`LW\`, \`ADD\`, \`SW\`. Hoy los x86 traducen internamente sus instrucciones CISC a micro-operaciones tipo RISC.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <string>
using namespace std;

void reportar(const string& nombre, int instrucciones, int cpi) {
  cout << nombre << ": " << instrucciones << " instr., "
       << instrucciones * cpi << " ciclos" << endl;
}

int main() {
  // a = b + c con los tres operandos en memoria
  reportar("CISC", 1, 6);   // ADD a, b, c
  reportar("RISC", 4, 1);   // LW, LW, ADD, SW
  return 0;
}`,
      explanation:
        "Menos instrucciones no siempre significa menos tiempo: importa instrucciones × ciclos por instrucción (CPI). Los números de CPI aquí son ilustrativos.",
      runnable: true,
      expectedOutput: `CISC: 1 instr., 6 ciclos
RISC: 4 instr., 4 ciclos`,
    },
    {
      type: "quiz",
      question: "¿Qué característica es típica de una arquitectura RISC?",
      options: [
        "Instrucciones de longitud variable",
        "Las operaciones aritméticas pueden leer directamente de memoria",
        "Sólo LOAD y STORE acceden a memoria",
        "Pocos registros de propósito general",
      ],
      correctIndex: 2,
      feedbackPerOption: [
        "Eso es CISC; RISC usa longitud fija para decodificar rápido.",
        "Eso es CISC.",
        "",
        "RISC suele tener muchos registros (32 en RISC-V).",
      ],
      explanation: "En load/store, la ALU sólo opera sobre registros.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: el primer hueco es el operador para obtener ciclos a partir de instrucciones y CPI; el segundo, el operador lógico que detecta una instrucción de memoria.",
      template: `int ciclos = instrucciones {{0}} cpi;
bool accedeMemoria = (op == "LW" {{1}} op == "SW");`,
      blanks: [
        { answer: "*", hint: "Ciclos = instrucciones … CPI." },
        { answer: "||", hint: "Una u otra." },
      ],
      explanation: "En RISC, sólo `LW` y `SW` pasan por el bus de datos.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## De CISC a load/store

Lee \`n\` instrucciones CISC \`OP D S1 S2\` (\`OP\` es \`ADD\` o \`SUB\`; cada operando es un registro \`R0\`–\`R9\` o una celda de memoria \`M0\`–\`M99\`). Tradúcelas a RISC:

1. Si S1 es memoria: \`LW T1, S1\` y usa T1. Si S2 es memoria: \`LW T2, S2\` y usa T2.
2. Si D es registro: \`OP D, a, b\`. Si D es memoria: \`OP T3, a, b\` y luego \`SW T3, D\`.

Al final imprime \`Instrucciones RISC: k\`.

**Entrada**
\`\`\`
2
ADD M1 M2 M3
SUB R1 R2 M4
\`\`\`

**Salida**
\`\`\`
LW T1, M2
LW T2, M3
ADD T3, T1, T2
SW T3, M1
LW T2, M4
SUB R1, R2, T2
Instrucciones RISC: 6
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int n;
  cin >> n;
  int total = 0;
  for (int i = 0; i < n; i++) {
    string op, d, s1, s2;
    cin >> op >> d >> s1 >> s2;
    string a = s1, b = s2;
    // TODO: carga operandos de memoria, opera y guarda si D es memoria
  }
  cout << "Instrucciones RISC: " << total << endl;
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int n;
  cin >> n;
  int total = 0;
  for (int i = 0; i < n; i++) {
    string op, d, s1, s2;
    cin >> op >> d >> s1 >> s2;
    string a = s1, b = s2;
    if (s1[0] == 'M') {
      cout << "LW T1, " << s1 << endl;
      a = "T1";
      total++;
    }
    if (s2[0] == 'M') {
      cout << "LW T2, " << s2 << endl;
      b = "T2";
      total++;
    }
    if (d[0] == 'M') {
      cout << op << " T3, " << a << ", " << b << endl;
      cout << "SW T3, " << d << endl;
      total += 2;
    } else {
      cout << op << " " << d << ", " << a << ", " << b << endl;
      total++;
    }
  }
  cout << "Instrucciones RISC: " << total << endl;
  return 0;
}`,
        hints: [
          "¿Cómo sabes si un operando es memoria?",
          "Revisa la primera letra: 'M' es memoria, 'R' es registro.",
          "Cuenta cada línea que imprimas (LW, la operación y SW).",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "2\nADD M1 M2 M3\nSUB R1 R2 M4\n",
            expectedStdout: "LW T1, M2\nLW T2, M3\nADD T3, T1, T2\nSW T3, M1\nLW T2, M4\nSUB R1, R2, T2\nInstrucciones RISC: 6\n",
            visible: true,
            description: "Ejemplo",
          },
          {
            stdin: "1\nADD R1 R2 R3\n",
            expectedStdout: "ADD R1, R2, R3\nInstrucciones RISC: 1\n",
            visible: false,
            description: "Ya es RISC",
          },
          {
            stdin: "2\nSUB M0 R1 R2\nADD R3 M5 R4\n",
            expectedStdout: "SUB T3, R1, R2\nSW T3, M0\nLW T1, M5\nADD R3, T1, R4\nInstrucciones RISC: 4\n",
            visible: false,
            description: "Destino y fuente en memoria",
          },
          {
            stdin: "1\nADD M9 M9 M9\n",
            expectedStdout: "LW T1, M9\nLW T2, M9\nADD T3, T1, T2\nSW T3, M9\nInstrucciones RISC: 4\n",
            visible: false,
            description: "Todo en memoria",
          },
        ],
      },
    },
  ],
});
