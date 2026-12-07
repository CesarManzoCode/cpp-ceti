import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-cesar";
import { leccion02 } from "./lessons/02-vigenere-espacio-claves";
import { leccion03 } from "./lessons/03-xor-simetrica-asimetrica";
import { leccion04 } from "./lessons/04-hash-hmac";

import { practice } from "./practice";

export const segU07Criptografia = defineUnit({
  slug: "seg-07-criptografia",
  title: "Criptografía aplicada",
  description:
    "Entiende clave y espacio de claves con César y Vigenère, ve por qué XOR repetido es débil, distingue cifrado simétrico y asimétrico, y usa hash y HMAC de System.Security.Cryptography para integridad, sin inventar criptografía propia.",
  icon: "🔐",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
