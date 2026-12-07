import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "divisiones-sucesivas",
  title: "De decimal a binario por divisiones sucesivas",
  description:
    "Convierte cualquier entero a binario dividiendo entre 2 y leyendo los residuos al revés.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Divide entre 2 y guarda el residuo

Para pasar 13 a binario divide entre 2 hasta llegar a 0:

| División | Cociente | Residuo |
| --- | --- | --- |
| 13 / 2 | 6 | **1** |
| 6 / 2 | 3 | **0** |
| 3 / 2 | 1 | **1** |
| 1 / 2 | 0 | **1** |

Los residuos se leen **de abajo hacia arriba**: \`13 = 1101₂\`. El primer residuo es el bit menos significativo.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int n = 13;
  string binario = "";
  while (n > 0) {
    cout << n << " / 2 = " << n / 2 << " residuo " << n % 2 << endl;
    binario = char('0' + n % 2) + binario;
    n /= 2;
  }
  cout << "Binario: " << binario << endl;
  return 0;
}`,
      explanation:
        "Cada residuo se **antepone** a la cadena (`char + binario`), así queda en el orden correcto sin invertir nada al final.",
      runnable: true,
      expectedOutput: `13 / 2 = 6 residuo 1
6 / 2 = 3 residuo 0
3 / 2 = 1 residuo 1
1 / 2 = 0 residuo 1
Binario: 1101`,
    },
    {
      type: "quiz",
      question:
        "Al convertir por divisiones sucesivas, ¿qué bit es el PRIMER residuo que obtienes?",
      options: [
        "El bit más significativo (el de la izquierda)",
        "El bit menos significativo (el de la derecha)",
        "Siempre es un 1",
        "Depende de si el número es par",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "El de la izquierda sale al final, cuando el cociente llega a 0.",
        "",
        "Si el número es par, el primer residuo es 0.",
        "La paridad decide su VALOR, no su posición.",
      ],
      explanation:
        "`n % 2` te dice si n es par o impar: eso es justo el bit de peso 1. Por eso los residuos se leen al revés.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el cuerpo del ciclo: el primer hueco es el operador que obtiene el residuo; el segundo, el operador compuesto que divide `n` entre 2 y guarda el resultado en `n`.",
      template: `while (n > 0) {
  binario = char('0' + n {{0}} 2) + binario;
  n {{1}} 2;
}`,
      blanks: [
        { answer: "%", hint: "Operador de módulo." },
        { answer: "/=", hint: "División con asignación." },
      ],
      explanation:
        "`n % 2` da el bit y `n /= 2` descarta ese bit para seguir con el resto.",
    },
    {
      type: "code_completion",
      prompt: "Ordena las líneas para convertir `n` a binario.",
      lines: [
        "string binario = \"\";",
        "while (n > 0) {",
        "  binario = char('0' + n % 2) + binario;",
        "  n /= 2;",
        "}",
        "if (binario == \"\") binario = \"0\";",
      ],
      explanation:
        "Si `n` empieza en 0 el ciclo no se ejecuta: la última línea cubre ese caso.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Decimal a binario

Lee un entero \`n\` (0 ≤ n ≤ 1 000 000 000) e imprime su representación binaria **sin ceros a la izquierda**. Si \`n\` es 0 imprime \`0\`.

**Entrada**
\`\`\`
13
\`\`\`

**Salida**
\`\`\`
1101
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  long long n;
  cin >> n;
  string binario = "";
  // TODO: divisiones sucesivas entre 2

  cout << binario << endl;
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  long long n;
  cin >> n;
  string binario = "";
  while (n > 0) {
    binario = char('0' + n % 2) + binario;
    n /= 2;
  }
  if (binario == "") {
    binario = "0";
  }
  cout << binario << endl;
  return 0;
}`,
        hints: [
          "¿Qué operación te da el bit menos significativo de n?",
          "Antepón cada residuo a la cadena y divide n entre 2 hasta que valga 0.",
          "No olvides el caso n = 0: el ciclo no corre y la cadena queda vacía.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          { stdin: "13\n", expectedStdout: "1101\n", visible: true, description: "Ejemplo" },
          { stdin: "0\n", expectedStdout: "0\n", visible: false, description: "Cero" },
          { stdin: "1\n", expectedStdout: "1\n", visible: false, description: "Uno" },
          { stdin: "255\n", expectedStdout: "11111111\n", visible: false, description: "Byte lleno" },
          { stdin: "1000\n", expectedStdout: "1111101000\n", visible: false, description: "Número grande" },
        ],
      },
    },
  ],
});
