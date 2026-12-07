import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "saltos-y-traza",
  title: "Saltos y traza paso a paso",
  description:
    "Agrega saltos incondicionales y condicionales a la CPU y genera la traza de ejecución instrucción por instrucción.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Cambiar el PC es cambiar el camino

Los ciclos y los \`if\` de C++ terminan siendo **saltos**: instrucciones que escriben en el PC.

| Código | Instrucción | Efecto |
| --- | --- | --- |
| 5 | JMP x | PC ← x |
| 6 | JZ x | si ACC = 0, PC ← x |
| 9 | OUT | imprime el ACC |

Una **traza** registra, por cada instrucción ejecutada, dónde estaba y cómo quedó el estado. Es la herramienta para depurar un programa en ensamblador (o un simulador).`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

int main() {
  // 0: LOAD 10  1: OUT  2: SUB 11  3: JZ 5  4: JMP 1  5: HALT
  int memoria[100] = {110, 900, 411, 605, 501, 0, 0, 0, 0, 0, 3, 1};
  int pc = 0, acc = 0;
  while (true) {
    int ir = memoria[pc];
    pc = pc + 1;
    int op = ir / 100;
    int dir = ir % 100;
    if (op == 0) {
      break;
    } else if (op == 1) {
      acc = memoria[dir];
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
      explanation:
        "Una cuenta regresiva: M[10] = 3 es el contador y M[11] = 1 el decremento. `JMP 1` forma el ciclo y `JZ 5` es la condición de salida.",
      runnable: true,
      expectedOutput: `3
2
1`,
    },
    {
      type: "quiz",
      question: "El ACC vale 0 y se ejecuta la instrucción 608 (JZ 8) guardada en la dirección 3. ¿Cuánto vale el PC después?",
      options: ["4", "8", "3", "0"],
      correctIndex: 1,
      feedbackPerOption: [
        "4 sería si el ACC NO fuera 0.",
        "",
        "El PC ya había avanzado a 4 en la búsqueda.",
        "JZ no reinicia el programa.",
      ],
      explanation: "Tras la búsqueda el PC vale 4; como ACC = 0, el salto lo sobrescribe con 8.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa los saltos: el primer hueco es el nuevo valor del PC en JMP; el segundo, el operador de comparación de JZ.",
      template: `case 5: pc = {{0}}; break;
case 6: if (acc {{1}} 0) pc = dir; break;`,
      blanks: [
        { answer: "dir", hint: "La dirección de la instrucción." },
        { answer: "==", hint: "Salta si es cero." },
      ],
      explanation: "Si JZ no salta, el PC conserva el valor que dejó la búsqueda.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Traza con saltos

Memoria de 100 celdas en cero. Lee \`n\` y \`n\` enteros (direcciones 0 a n − 1). Ejecuta desde PC = 0, ACC = 0 con los códigos 0 HALT, 1 LOAD, 2 STORE, 3 ADD, 4 SUB, 5 JMP y 6 JZ.

Por cada instrucción ejecutada imprime \`dirección IR ACC=valor\` (ACC después de ejecutarla). Para HALT imprime \`dirección IR HALT\` y termina. Si ya se ejecutaron 10 instrucciones sin llegar a HALT, imprime \`LIMITE\` y termina.

**Entrada**
\`\`\`
7
105 406 604 501 0 2 1
\`\`\`

**Salida**
\`\`\`
0 105 ACC=2
1 406 ACC=1
2 604 ACC=1
3 501 ACC=1
1 406 ACC=0
2 604 ACC=0
4 0 HALT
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
  while (true) {
    if (pasos == 10) {
      cout << "LIMITE" << endl;
      break;
    }
    // TODO: búsqueda, decodificación, ejecución y línea de traza
    break;
  }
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
    if (pasos == 10) {
      cout << "LIMITE" << endl;
      break;
    }
    int dirInstr = pc;
    int ir = memoria[pc];
    pc = pc + 1;
    pasos++;
    int op = ir / 100;
    int dir = ir % 100;
    if (op == 0) {
      cout << dirInstr << " " << ir << " HALT" << endl;
      break;
    }
    if (op == 1) {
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
    }
    cout << dirInstr << " " << ir << " ACC=" << acc << endl;
  }
  return 0;
}`,
        hints: [
          "¿Qué dirección imprimes: la de la instrucción o la del PC ya incrementado?",
          "Guarda `dirInstr = pc` antes de la búsqueda.",
          "JMP y JZ sólo cambian el PC; la línea de traza se imprime igual con el ACC actual.",
        ],
        difficulty: "hard",
        xpReward: 35,
        testCases: [
          {
            stdin: "7\n105 406 604 501 0 2 1\n",
            expectedStdout: "0 105 ACC=2\n1 406 ACC=1\n2 604 ACC=1\n3 501 ACC=1\n1 406 ACC=0\n2 604 ACC=0\n4 0 HALT\n",
            visible: true,
            description: "Cuenta regresiva",
          },
          { stdin: "1\n0\n", expectedStdout: "0 0 HALT\n", visible: false, description: "Sólo HALT" },
          {
            stdin: "6\n104 305 0 0 7 8\n",
            expectedStdout: "0 104 ACC=7\n1 305 ACC=15\n2 0 HALT\n",
            visible: false,
            description: "Sin saltos",
          },
          {
            stdin: "1\n500\n",
            expectedStdout: "0 500 ACC=0\n0 500 ACC=0\n0 500 ACC=0\n0 500 ACC=0\n0 500 ACC=0\n0 500 ACC=0\n0 500 ACC=0\n0 500 ACC=0\n0 500 ACC=0\n0 500 ACC=0\nLIMITE\n",
            visible: false,
            description: "Ciclo infinito",
          },
          {
            stdin: "6\n603 0 0 105 0 9\n",
            expectedStdout: "0 603 ACC=0\n3 105 ACC=9\n4 0 HALT\n",
            visible: false,
            description: "JZ al inicio",
          },
        ],
      },
    },
  ],
});
