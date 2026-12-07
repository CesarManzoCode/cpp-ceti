import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "conversiones-entre-bases",
  title: "Cualquier base a decimal y de regreso",
  description:
    "Combina el método por posiciones y las divisiones sucesivas para convertir entre dos bases cualesquiera.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# El decimal como puente

Para convertir de una base a otra, pasa primero a decimal y luego a la base destino:

1. **Base b → decimal** (por posiciones): \`2F₁₆ = 2·16 + 15 = 47\`.
2. **Decimal → base d** (divisiones sucesivas): \`47 = 101111₂\`.

Para el paso 1 necesitas el valor de cada dígito: \`'7'\` vale 7, \`'A'\` vale 10, \`'F'\` vale 15.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <string>
using namespace std;

int valorDigito(char c) {
  if (c >= '0' && c <= '9') return c - '0';
  return c - 'A' + 10;
}

long long aDecimal(const string& s, int base) {
  long long valor = 0;
  for (char c : s) {
    valor = valor * base + valorDigito(c);
  }
  return valor;
}

int main() {
  cout << "2F (16) = " << aDecimal("2F", 16) << endl;
  cout << "777 (8) = " << aDecimal("777", 8) << endl;
  return 0;
}`,
      explanation:
        "Es Horner con cualquier base: `valor * base + dígito`. `valorDigito` traduce letras restando `'A'` y sumando 10.",
      runnable: true,
      expectedOutput: `2F (16) = 47
777 (8) = 511`,
    },
    {
      type: "quiz",
      question: "¿Cuánto vale 1A₁₆ en decimal?",
      options: ["16", "26", "110", "31"],
      correctIndex: 1,
      feedbackPerOption: [
        "Eso sería 10₁₆: olvidaste sumar la A.",
        "",
        "Leíste 1A como si fuera 1 y 10 pegados.",
        "1F sería 31.",
      ],
      explanation: "1·16 + 10 = 26.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa `valorDigito`: el primer hueco es el carácter que restas a un dígito decimal; el segundo, el número que sumas para que `'A'` valga 10.",
      template: `int valorDigito(char c) {
  if (c >= '0' && c <= '9') return c - {{0}};
  return c - 'A' + {{1}};
}`,
      blanks: [
        { answer: "'0'", hint: "Entre comillas simples." },
        { answer: "10", hint: "¿Cuánto vale A?" },
      ],
      explanation: "`'C' - 'A' + 10 = 2 + 10 = 12`.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Convertidor universal

Lee un número escrito en una base de origen, la base de origen y la base destino (ambas entre 2 y 16). Los dígitos mayores que 9 llegan y deben salir en **mayúsculas**. El valor cabe en un \`long long\`.

Imprime el número en la base destino, sin ceros a la izquierda (\`0\` si vale cero).

**Entrada**
\`\`\`
2F 16 2
\`\`\`

**Salida**
\`\`\`
101111
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int valorDigito(char c) {
  // TODO
  return 0;
}

int main() {
  string numero;
  int origen, destino;
  cin >> numero >> origen >> destino;
  // TODO: 1) a decimal  2) a la base destino

  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int valorDigito(char c) {
  if (c >= '0' && c <= '9') return c - '0';
  return c - 'A' + 10;
}

int main() {
  string numero;
  int origen, destino;
  cin >> numero >> origen >> destino;

  long long valor = 0;
  for (char c : numero) {
    valor = valor * origen + valorDigito(c);
  }

  const string digitos = "0123456789ABCDEF";
  string resultado = "";
  while (valor > 0) {
    resultado = digitos[valor % destino] + resultado;
    valor /= destino;
  }
  if (resultado == "") {
    resultado = "0";
  }
  cout << resultado << endl;
  return 0;
}`,
        hints: [
          "¿Puedes resolverlo en dos pasos que ya sabes hacer?",
          "Paso 1: Horner con la base de origen. Paso 2: divisiones sucesivas con la base destino.",
          "Usa la cadena `\"0123456789ABCDEF\"` para escribir los residuos.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          { stdin: "2F 16 2\n", expectedStdout: "101111\n", visible: true, description: "Hex a binario" },
          { stdin: "FF 16 10\n", expectedStdout: "255\n", visible: false, description: "Hex a decimal" },
          { stdin: "777 8 16\n", expectedStdout: "1FF\n", visible: false, description: "Octal a hex" },
          { stdin: "0 2 8\n", expectedStdout: "0\n", visible: false, description: "Cero" },
          { stdin: "1111101000 2 16\n", expectedStdout: "3E8\n", visible: false, description: "Binario a hex" },
        ],
      },
    },
  ],
});
