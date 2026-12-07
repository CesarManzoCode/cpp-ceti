import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "texto-y-endianness",
  title: "ASCII, UTF-8 y orden de bytes",
  description:
    "El texto también son números, y un entero de varios bytes puede guardarse en dos órdenes distintos.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Texto y bytes

- **ASCII** usa 7 bits: \`'A' = 65\`, \`'a' = 97\`, \`'0' = 48\`, espacio = 32. Mayúscula y minúscula difieren en 32.
- **UTF-8** usa de 1 a 4 bytes por carácter: lo ASCII ocupa 1 byte; \`ñ\` ocupa 2 (\`C3 B1\`); \`€\` ocupa 3.

**Endianness** es el orden en que un entero de varios bytes se guarda en memoria. Para \`0x12345678\`:

| Dirección | +0 | +1 | +2 | +3 |
| --- | --- | --- | --- | --- |
| Big-endian | 12 | 34 | 56 | 78 |
| Little-endian (x86, casi todo ARM) | 78 | 56 | 34 | 12 |`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <iomanip>
#include <string>
using namespace std;

int main() {
  string s = "Año";
  cout << "Bytes: " << s.size() << endl;
  for (size_t i = 0; i < s.size(); i++) {
    if (i > 0) cout << " ";
    cout << uppercase << hex << setw(2) << setfill('0') << (int)(unsigned char)s[i];
  }
  cout << endl;
  return 0;
}`,
      explanation:
        "\"Año\" tiene 3 letras pero 4 bytes: la ñ ocupa dos en UTF-8. Se convierte primero a `unsigned char` para que los bytes ≥ 128 no salgan negativos.",
      runnable: true,
      expectedOutput: `Bytes: 4
41 C3 B1 6F`,
    },
    {
      type: "quiz",
      question: "En una máquina little-endian guardas el entero de 32 bits 0x000000FF en la dirección 100. ¿Qué byte queda en la dirección 100?",
      options: ["00", "FF", "0F", "Depende del compilador"],
      correctIndex: 1,
      feedbackPerOption: [
        "Eso pasaría en big-endian, que guarda primero el byte más significativo.",
        "",
        "Los bytes no se parten en nibbles.",
        "Lo decide la arquitectura del procesador, no el compilador.",
      ],
      explanation: "Little-endian guarda primero (en la dirección más baja) el byte menos significativo.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: el primer hueco es la diferencia entre minúscula y mayúscula en ASCII; el segundo, el primer código que ya NO cabe en 1 byte de UTF-8.",
      template: `char c = 'g';
int codigo = (int)c;            // 103
char mayuscula = c - {{0}};     // 'G'
int bytesUtf8 = (codigo < {{1}}) ? 1 : 2;`,
      blanks: [
        { answer: "32", hint: "'a' (97) − 'A' (65)." },
        { answer: "128", hint: "ASCII usa 7 bits." },
      ],
      explanation: "Del 0 al 127 UTF-8 coincide con ASCII y usa un solo byte.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Big-endian y little-endian

Lee un entero sin signo de 32 bits \`x\` (0 a 4 294 967 295). Imprime sus 4 bytes en hexadecimal (2 dígitos, mayúsculas) en el orden en que quedarían en memoria en cada arquitectura.

**Entrada**
\`\`\`
305419896
\`\`\`

**Salida**
\`\`\`
Big-endian: 12 34 56 78
Little-endian: 78 56 34 12
\`\`\``,
        starterCode: `#include <iostream>
#include <iomanip>
using namespace std;

void imprimirByte(unsigned int b) {
  cout << uppercase << hex << setw(2) << setfill('0') << b;
}

int main() {
  unsigned long long x;
  cin >> x;
  unsigned int b[4];
  // TODO: b[0] = byte menos significativo ... b[3] = más significativo

  return 0;
}`,
        solutionCode: `#include <iostream>
#include <iomanip>
using namespace std;

void imprimirByte(unsigned int b) {
  cout << uppercase << hex << setw(2) << setfill('0') << b;
}

int main() {
  unsigned long long x;
  cin >> x;
  unsigned int b[4];
  for (int i = 0; i < 4; i++) {
    b[i] = (x >> (8 * i)) & 0xFF;
  }
  cout << "Big-endian:";
  for (int i = 3; i >= 0; i--) {
    cout << " ";
    imprimirByte(b[i]);
  }
  cout << endl;
  cout << "Little-endian:";
  for (int i = 0; i < 4; i++) {
    cout << " ";
    imprimirByte(b[i]);
  }
  cout << endl;
  return 0;
}`,
        hints: [
          "¿Cuántas posiciones corres para llevar el byte i hasta abajo?",
          "`(x >> (8 * i)) & 0xFF` es el byte i, contando desde el menos significativo.",
          "Big-endian imprime del byte 3 al 0; little-endian del 0 al 3. `setw(2)` se reinicia en cada impresión.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          { stdin: "305419896\n", expectedStdout: "Big-endian: 12 34 56 78\nLittle-endian: 78 56 34 12\n", visible: true, description: "0x12345678" },
          { stdin: "1\n", expectedStdout: "Big-endian: 00 00 00 01\nLittle-endian: 01 00 00 00\n", visible: false, description: "Uno" },
          { stdin: "4294967295\n", expectedStdout: "Big-endian: FF FF FF FF\nLittle-endian: FF FF FF FF\n", visible: false, description: "Máximo" },
          { stdin: "3735928559\n", expectedStdout: "Big-endian: DE AD BE EF\nLittle-endian: EF BE AD DE\n", visible: false, description: "0xDEADBEEF" },
          { stdin: "65280\n", expectedStdout: "Big-endian: 00 00 FF 00\nLittle-endian: 00 FF 00 00\n", visible: false, description: "0x0000FF00" },
        ],
      },
    },
  ],
});
