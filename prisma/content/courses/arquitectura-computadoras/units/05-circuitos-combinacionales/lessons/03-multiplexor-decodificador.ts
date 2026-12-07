import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "multiplexor-decodificador",
  title: "Multiplexor y decodificador",
  description:
    "Simula los circuitos que eligen datos y activan dispositivos según un número de selección.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Elegir y activar

- **Multiplexor (MUX) 4:1**: 4 entradas de datos, 2 líneas de selección S1S0 y una salida. La salida copia la entrada cuyo número es S1S0. Con k líneas de selección eliges entre 2ᵏ entradas.
- **Decodificador 2→4**: recibe un número de 2 bits y enciende **sólo** la salida con ese número (salida *one-hot*). Así la CPU elige qué chip de memoria o qué periférico atiende.

| S1 S0 | Salida del MUX | Salidas D3 D2 D1 D0 |
| --- | --- | --- |
| 00 | I0 | 0001 |
| 01 | I1 | 0010 |
| 10 | I2 | 0100 |
| 11 | I3 | 1000 |`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

int mux4(const int entradas[4], int s1, int s0) {
  int ns1 = 1 - s1, ns0 = 1 - s0;
  return (entradas[0] & ns1 & ns0) | (entradas[1] & ns1 & s0) |
         (entradas[2] & s1 & ns0) | (entradas[3] & s1 & s0);
}

int main() {
  int entradas[4] = {0, 1, 1, 0};
  for (int s1 = 0; s1 <= 1; s1++) {
    for (int s0 = 0; s0 <= 1; s0++) {
      cout << "S=" << s1 << s0 << " -> " << mux4(entradas, s1, s0) << endl;
    }
  }
  return 0;
}`,
      explanation:
        "Es el circuito real escrito en C++: cada término AND deja pasar una entrada sólo con su combinación de selección, y la OR junta los cuatro caminos.",
      runnable: true,
      expectedOutput: `S=00 -> 0
S=01 -> 1
S=10 -> 1
S=11 -> 0`,
    },
    {
      type: "quiz",
      question: "¿Cuántas líneas de selección necesita un multiplexor de 8 entradas?",
      options: ["2", "3", "4", "8"],
      correctIndex: 1,
      feedbackPerOption: [
        "Con 2 líneas sólo eliges entre 4 entradas.",
        "",
        "Con 4 líneas podrías elegir entre 16.",
        "Las líneas de selección codifican el número de entrada en binario.",
      ],
      explanation: "2³ = 8: tres bits bastan para nombrar 8 entradas.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa un decodificador 2→4: el primer hueco es el peso de `s1` al formar el número de selección; el segundo, el valor que recibe la salida elegida.",
      template: `int indice = s1 * {{0}} + s0;
for (int k = 0; k < 4; k++) {
  salida[k] = (k == indice) ? {{1}} : 0;
}`,
      blanks: [
        { answer: "2", hint: "s1 es el bit de peso 2." },
        { answer: "1", hint: "Sólo una salida se enciende." },
      ],
      explanation: "S1S0 = 10 → índice 2 → salida[2] = 1 y las demás 0.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada concepto con su función.",
      pairs: [
        { left: "Multiplexor", right: "Elige una de varias entradas" },
        { left: "Decodificador", right: "Activa una sola de sus salidas" },
        { left: "Líneas de selección", right: "Indican el número de entrada o salida" },
        { left: "Salida one-hot", right: "Un único 1 entre todas las salidas" },
      ],
      explanation: "Un decodificador más compuertas AND y una OR forman un multiplexor.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Decodificador n → 2ⁿ

Lee \`n\` (1 a 4) y un valor \`v\` (0 a 2ⁿ − 1). Imprime las 2ⁿ salidas del decodificador en una sola línea, de la salida más alta a la más baja (\`D(2ⁿ−1) … D1 D0\`), sin espacios.

**Entrada**
\`\`\`
2 2
\`\`\`

**Salida**
\`\`\`
0100
\`\`\``,
        starterCode: `#include <iostream>
using namespace std;

int main() {
  int n, v;
  cin >> n >> v;
  int salidas = 1 << n;
  // TODO: imprime de la salida salidas - 1 a la 0

  cout << endl;
  return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
  int n, v;
  cin >> n >> v;
  int salidas = 1 << n;
  for (int k = salidas - 1; k >= 0; k--) {
    cout << (k == v ? 1 : 0);
  }
  cout << endl;
  return 0;
}`,
        hints: [
          "¿Cuántas salidas tiene un decodificador de n entradas?",
          "Recorre k desde 2ⁿ − 1 hasta 0.",
          "Imprime 1 sólo cuando k es igual a v.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          { stdin: "2 2\n", expectedStdout: "0100\n", visible: true, description: "2 → 4" },
          { stdin: "3 0\n", expectedStdout: "00000001\n", visible: false, description: "Salida 0" },
          { stdin: "1 1\n", expectedStdout: "10\n", visible: false, description: "1 → 2" },
          { stdin: "4 15\n", expectedStdout: "1000000000000000\n", visible: false, description: "La más alta" },
          { stdin: "3 5\n", expectedStdout: "00100000\n", visible: false, description: "3 → 8" },
        ],
      },
    },
  ],
});
