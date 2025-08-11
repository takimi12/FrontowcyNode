/**
 * -------------------------
 * 🔍 Buffer w Node.js
 * -------------------------
 * Buffer to specjalna struktura danych używana w Node.js do obsługi binarnych danych.
 * Reprezentuje surowy obszar pamięci, używany np. do operacji na plikach, strumieniach itp.
 */

// -------------------------
// 1. Czym jest Buffer?
console.log(Buffer); // wypisuje klasę Buffer

// -------------------------
// 2. Buffer pojawia się np. gdy nie podamy kodowania przy readFile:
const { readFile, writeFile } = require('fs').promises;

(async () => {
  const content = await readFile('./index.js'); // brak 'utf8' → Buffer
  console.log(content); // np. <Buffer 63 6f 6e 73 6f ... >
})();

// -------------------------
// 3. Dlaczego Buffer?
/**
 * JS dobrze radzi sobie z tekstem (Unicode), ale słabo z binarką.
 * Node musi obsługiwać TCP, pliki itp. — potrzebuje więc binarnej reprezentacji.
 * Nie należy traktować danych binarnych jako stringów!
 */

// -------------------------
// 4. Co zawiera Buffer?
/**
 * - "Tablica" bajtów (liczby 0–255, hex: 00–ff)
 * - Buforowana pamięć poza silnikiem V8
 */

// -------------------------
// 5. Tworzenie Buffera:
const buff = Buffer.alloc(20); // alokuje 20 bajtów pamięci
console.log(buff); // <Buffer 00 00 00 ... >

// -------------------------
// 6. Zapis danych do Buffer
buff.write('Hello, World!', 'utf8'); // zapis tekstu do bufora
console.log(buff); // zawiera dane zakodowane binarnie (ASCII)

// -------------------------
// 7. Odczyt tekstu z Buffer
console.log(buff.toString('utf8')); // "Hello, World!"
console.log(buff.toString('hex'));  // hex: 48656c6c6f ...

// -------------------------
// 8. Polskie znaki i UTF-8
const buff2 = Buffer.alloc(20);
buff2.write('Zażółć gęślą jaźń!', 'utf8');
console.log(buff2.toString('utf8')); // tylko część się mieści

console.log(Buffer.byteLength('a', 'utf8'));   // 1
console.log(Buffer.byteLength('ą', 'utf8'));   // 2
console.log(Buffer.byteLength('💪', 'utf8'));  // 4

// -------------------------
// 9. Wygodne tworzenie Buffer z tekstu
const buff3 = Buffer.from('Zażółć gęślą jaźń! 💪💪');
console.log(buff3.length); // 36 bajtów mimo 21 znaków

// -------------------------
// 10. Buffer z danych binarnych (ręcznie)
const buff4 = Buffer.from([1, 2, 3, 4]); // albo [72] → 'H' w ASCII

// -------------------------
// 11. Buffer potrafi więcej:
/**
 * - .fill() — czyszczenie i wypełnianie
 * - .copy() — kopiowanie
 * - .equals() — porównanie
 * - .slice(), .readUInt*(), itd.
 * Buffer działa podobnie do tablic!
 */

// -------------------------
// 12. Praktyczne użycie: szyfrowanie plików binarnych
const { createCipheriv, createDecipheriv } = require('crypto');
const crypto = require('crypto');
const scrypt = require('util').promisify(crypto.scrypt);
const randomBytes = require('util').promisify(crypto.randomBytes);

const ENCRYPTION_SALT = 'moja_bin_sól';

async function encryptBinary(binary, password, salt) {
  const algorithm = 'aes-192-cbc';
  const key = await scrypt(password, salt, 24);
  const iv = await randomBytes(16);
  const cipher = createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(binary, 'binary', 'hex'); // wejście binarne
  encrypted += cipher.final('hex');
  return {
    encrypted,
    iv: iv.toString('hex'),
  };
}

async function decryptBinary(text, password, salt, ivHex) {
  const algorithm = 'aes-192-cbc';
  const key = await scrypt(password, salt, 24);
  const iv = Buffer.from(ivHex, 'hex');
  const decipher = createDecipheriv(algorithm, key, iv);
  let decrypted = decipher.update(text, 'hex', 'binary'); // wyjście binarne
  decrypted += decipher.final('binary');
  return decrypted;
}

// Przykładowe użycie:
// Odczytaj binarny plik (bez kodowania!)
/*
(async () => {
  const binaryData = await readFile('./plik.jpg'); // bez 'utf8'
  const result = await encryptBinary(binaryData, 'haslo123', ENCRYPTION_SALT);
  await writeFile('./zaszyfrowane.json', JSON.stringify(result), 'utf8');
})();
*/

// Odszyfrowanie pliku binarnego:
/*
(async () => {
  const json = JSON.parse(await readFile('./zaszyfrowane.json', 'utf8'));
  const decrypted = await decryptBinary(json.encrypted, 'haslo123', ENCRYPTION_SALT, json.iv);
  await writeFile('./plik_odkodowany.jpg', decrypted, 'binary'); // UWAGA: binary!
})();
*/

// -------------------------
// 13. Gdzie Buffer się przydaje?
/**
 * ✅ Obsługa plików binarnych (zdjęcia, PDF-y, EXE)
 * ✅ Kompresja danych
 * ✅ Przesyłanie audio/wideo (strumienie)
 * ✅ Praca z protokołami niskiego poziomu (TCP, UDP)
 * ✅ Rozmowy kwalifikacyjne :)
 */
