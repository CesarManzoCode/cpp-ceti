import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "riesgos-pipeline",
  title: "Riesgos del pipeline y burbujas",
  description:
    "Detecta dependencias de datos entre instrucciones y calcula cuántas burbujas debe insertar el procesador.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Cuando una instrucción necesita a la anterior

\`\`\`
ADD R1 R2 R3   ; R1 = R2 + R3
SUB R4 R1 R5   ; necesita el R1 nuevo
\`\`\`

SUB lee sus registros en ID, pero ADD escribe R1 hasta WB. Es un **riesgo de datos RAW** (read after write). Sin adelantamiento, el procesador inserta **burbujas** (ciclos vacíos) hasta que el dato esté escrito.

En nuestro modelo de 5 etapas sin adelantamiento, el registro se escribe en la primera mitad del ciclo y se lee en la segunda: una instrucción puede hacer ID en el **mismo ciclo** que el WB de quien escribe su fuente. Como WB ocurre 3 ciclos después de ID:

> ID de la que lee ≥ ID de la que escribe + 3

Otros riesgos: **estructurales** (dos etapas quieren el mismo recurso) y **de control** (un salto cambia qué instrucción sigue).`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string destino[3] = {"R1", "R4", "R6"};
  string fuente1[3] = {"R2", "R1", "R4"};
  string fuente2[3] = {"R3", "R5", "R1"};
  for (int i = 1; i < 3; i++) {
    for (int d = 1; d <= 2 && i - d >= 0; d++) {
      int j = i - d;
      bool izq = fuente1[i] == destino[j];
      bool der = fuente2[i] == destino[j];
      if (izq || der) {
        cout << "I" << i + 1 << " depende de I" << j + 1 << " (" << destino[j] << ")" << endl;
      }
    }
  }
  return 0;
}`,
      explanation:
        "Sólo revisamos las dos instrucciones anteriores: más atrás, el dato ya se escribió a tiempo. El programa es ADD R1 R2 R3 / SUB R4 R1 R5 / ADD R6 R4 R1.",
      runnable: true,
      expectedOutput: `I2 depende de I1 (R1)
I3 depende de I2 (R4)
I3 depende de I1 (R1)`,
    },
    {
      type: "quiz",
      question: "Sin adelantamiento, ¿qué pasa cuando una instrucción lee un registro que la anterior todavía no escribe?",
      options: [
        "Lee el valor viejo y el programa da un resultado incorrecto",
        "El procesador inserta burbujas hasta que el dato esté listo",
        "El compilador marca un error",
        "La instrucción se salta",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "El hardware detecta el riesgo precisamente para evitar eso.",
        "",
        "El código es válido: el problema es de tiempo dentro del procesador.",
        "Ninguna instrucción se pierde; sólo se retrasa.",
      ],
      explanation: "Las burbujas mantienen el resultado correcto a costa de ciclos.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la detección: el primer hueco es cuántas instrucciones hacia atrás revisamos; el segundo, el operador lógico que combina ambas fuentes.",
      template: `for (int d = 1; d <= {{0}} && i - d >= 0; d++) {
  int j = i - d;
  if (fuente1[i] == destino[j] {{1}} fuente2[i] == destino[j]) {
    cout << "Riesgo" << endl;
  }
}`,
      blanks: [
        { answer: "2", hint: "WB está 3 ciclos después de ID." },
        { answer: "||", hint: "Basta con que una fuente coincida." },
      ],
      explanation: "A distancia 3 o más, el dato ya está escrito cuando se necesita.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada riesgo con su ejemplo.",
      pairs: [
        { left: "Riesgo de datos", right: "SUB necesita el R1 que ADD aún no escribe" },
        { left: "Riesgo estructural", right: "IF y ME quieren la misma memoria a la vez" },
        { left: "Riesgo de control", right: "Un salto cambia la siguiente instrucción" },
        { left: "Adelantamiento", right: "Pasar el resultado de EX directo a la siguiente" },
      ],
      explanation: "El adelantamiento (forwarding) elimina la mayoría de las burbujas de datos.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Contador de burbujas

Lee \`n\` y luego \`n\` instrucciones de la forma \`OP Rd Rs Rt\` (escribe Rd, lee Rs y Rt). Pipeline de 5 etapas, sin adelantamiento:

- La instrucción 1 hace ID en el ciclo 2.
- La instrucción i hace ID en el ciclo máximo entre (ID de la anterior + 1) y (ID de la última instrucción previa que escribió Rs o Rt + 3).
- Burbujas de i = su ID − (ID de la anterior + 1).
- Ciclos totales = ID de la última + 3.

Imprime las burbujas de cada instrucción, el total y los ciclos.

**Entrada**
\`\`\`
3
ADD R1 R2 R3
SUB R4 R1 R5
ADD R6 R4 R1
\`\`\`

**Salida**
\`\`\`
I1: 0
I2: 2
I3: 2
Burbujas: 4
Ciclos: 11
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
#include <map>
using namespace std;

int main() {
  int n;
  cin >> n;
  map<string, int> idEscritor;   // registro -> ciclo ID de quien lo escribió al último
  int idAnterior = 1;            // así la instrucción 1 queda en ID = 2
  int total = 0;
  for (int i = 1; i <= n; i++) {
    string op, rd, rs, rt;
    cin >> op >> rd >> rs >> rt;
    // TODO: calcula el ciclo ID, las burbujas y actualiza el escritor de rd
  }
  // TODO: imprime el total y los ciclos
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
#include <map>
using namespace std;

int main() {
  int n;
  cin >> n;
  map<string, int> idEscritor;
  int idAnterior = 1;
  int total = 0;
  for (int i = 1; i <= n; i++) {
    string op, rd, rs, rt;
    cin >> op >> rd >> rs >> rt;
    int id = idAnterior + 1;
    if (idEscritor.count(rs) && idEscritor[rs] + 3 > id) {
      id = idEscritor[rs] + 3;
    }
    if (idEscritor.count(rt) && idEscritor[rt] + 3 > id) {
      id = idEscritor[rt] + 3;
    }
    int burbujas = id - (idAnterior + 1);
    total += burbujas;
    cout << "I" << i << ": " << burbujas << endl;
    idEscritor[rd] = id;
    idAnterior = id;
  }
  cout << "Burbujas: " << total << endl;
  cout << "Ciclos: " << idAnterior + 3 << endl;
  return 0;
}`,
        hints: [
          "¿En qué ciclo haría ID la instrucción si no dependiera de nadie?",
          "Empieza con `id = idAnterior + 1` y súbelo si una fuente se escribió hace poco.",
          "Actualiza `idEscritor[rd]` DESPUÉS de revisar las fuentes: `ADD R1 R1 R1` lee el R1 viejo.",
        ],
        difficulty: "hard",
        xpReward: 35,
        testCases: [
          {
            stdin: "3\nADD R1 R2 R3\nSUB R4 R1 R5\nADD R6 R4 R1\n",
            expectedStdout: "I1: 0\nI2: 2\nI3: 2\nBurbujas: 4\nCiclos: 11\n",
            visible: true,
            description: "Cadena de dependencias",
          },
          {
            stdin: "3\nADD R1 R2 R3\nADD R4 R5 R6\nADD R7 R1 R4\n",
            expectedStdout: "I1: 0\nI2: 0\nI3: 2\nBurbujas: 2\nCiclos: 9\n",
            visible: false,
            description: "Dependencia a distancia 1 y 2",
          },
          {
            stdin: "4\nADD R1 R2 R3\nSUB R4 R5 R6\nADD R7 R8 R9\nADD R2 R1 R4\n",
            expectedStdout: "I1: 0\nI2: 0\nI3: 0\nI4: 1\nBurbujas: 1\nCiclos: 9\n",
            visible: false,
            description: "Dependencia lejana",
          },
          {
            stdin: "1\nADD R1 R1 R1\n",
            expectedStdout: "I1: 0\nBurbujas: 0\nCiclos: 5\n",
            visible: false,
            description: "Una instrucción",
          },
          {
            stdin: "3\nADD R1 R2 R3\nADD R1 R1 R1\nADD R1 R1 R1\n",
            expectedStdout: "I1: 0\nI2: 2\nI3: 2\nBurbujas: 4\nCiclos: 11\n",
            visible: false,
            description: "Mismo registro",
          },
        ],
      },
    },
  ],
});
