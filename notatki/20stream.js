/**
 * ---------------------------------------------------------
 * 📦 1. Kompresowanie pliku w Node.js — moduł zlib
 * ---------------------------------------------------------
 * Moduł `zlib` pozwala na kompresję i dekompresję danych
 * przy użyciu kilku algorytmów. Najpopularniejszy z nich to Gzip.
 *
 * ❗ Ważne:
 * - Nie tworzy plików .zip ani .gzip z archiwum wielu plików.
 * - Kompresuje pojedyncze dane (np. jeden plik).
 * - Umożliwia późniejsze odtworzenie oryginalnej zawartości.
 *
 * 🛠 Algorytm kompresji (strumieniowo):
 * 1. Readable Stream -> odczyt pliku
 * 2. Transform Stream -> kompresja danych
 * 3. Writable Stream -> zapis skompresowanego pliku
 */

// ---------------------------------------------------------
// 2. API kompresji: Buffer vs Stream
/**
 * - Buffer:
 *    zlib.gzip(buffer) → szybki i prosty w użyciu,
 *    ale wymaga wczytania całych danych do pamięci RAM.
 *
 * - Stream:
 *    zlib.createGzip() → wydajny, oszczędza pamięć,
 *    obsługuje pliki dowolnej wielkości.
 */

// ---------------------------------------------------------
// 3. Przykład: Kompresja pliku (Stream API)
const { createReadStream, createWriteStream } = require('fs');
const { pipeline } = require('stream').promises;
const { createGzip, createGunzip } = require('zlib');

(async () => {
  await pipeline(
    createReadStream('json.json'),   // źródło
    createGzip(),                    // kompresja
    createWriteStream('json2.json')  // zapis
  );
  console.log('✅ Kompresja zakończona!');
})();

/**
 * 📌 Ciekawostka:
 * - Format .webp (obrazki) jest już mocno skompresowany.
 * - Próba ponownej kompresji pliku już skompresowanego
 *   może być bezcelowa lub nawet zwiększyć jego rozmiar.
 * - Najlepsze efekty: tekst, HTML, CSS, JS, JSON itd.
 */

// ---------------------------------------------------------
// 4. Przykład: Dekompresja pliku (Stream API)
(async () => {
  await pipeline(
    createReadStream('json2.json'),  // plik skompresowany
    createGunzip(),                  // dekompresja
    createWriteStream('json.json')   // zapis oryginału
  );
  console.log('✅ Dekompresja zakończona!');
})();

/**
 * ❗ Jeśli pojawi się błąd "incorrect header check" —
 * oznacza to, że próbujemy zdekompresować plik,
 * który nie jest skompresowany (lub odwrotnie).
 */

// ---------------------------------------------------------
// 5. Szyfrowanie pliku za pomocą Streamów
/**
 * Zadanie:
 * - streamencrypt.js → szyfruje plik wejściowy i zapisuje do pliku wyjściowego.
 * - streamdecrypt.js → odszyfrowuje plik wejściowy i zapisuje do pliku wyjściowego.
 *
 * ❗ Używamy uproszczonej wersji (bez IV), tylko do ćwiczeń.
 */

const { createCipher, createDecipher } = require('crypto');
const { promisify } = require('util');
const scrypt = promisify(require('crypto').scrypt);

const ENCRYPTION_SALT = `$@#$@4dr {}{“:’;/./.?>?>?> YfgHFhdftyrd 5 w5W%6 w4 4 `;
const algorithm = `aes-192-cbc`;

// --- streamencrypt.js ---
(async () => {
  const [,, inputFile, outputFile, pwd] = process.argv;
  const key = await scrypt(pwd, ENCRYPTION_SALT, 24);
  await pipeline(
    createReadStream(inputFile),
    createCipher(algorithm, key),
    createWriteStream(outputFile),
  );
  console.log('✅ Szyfrowanie zakończone!');
})();

// --- streamdecrypt.js ---
(async () => {
  const [,, inputFile, outputFile, pwd] = process.argv;
  const key = await scrypt(pwd, ENCRYPTION_SALT, 24);
  await pipeline(
    createReadStream(inputFile),
    createDecipher(algorithm, key),
    createWriteStream(outputFile),
  );
  console.log('✅ Odszyfrowanie zakończone!');
})();

/**
 * 📌 Uwaga:
 * - `crypto.createCipher()` i `crypto.createDecipher()` są przestarzałe.
 * - Powodem jest brak IV → obniża to bezpieczeństwo.
 */

// ---------------------------------------------------------
// 6. Kompresja + szyfrowanie pliku
/**
 * Kolejność ma znaczenie:
 * - ❌ szyfrowanie → kompresja (bardzo nieefektywne)
 * - ✅ kompresja → szyfrowanie (optymalne)
 */

// --- Kompresja + szyfrowanie ---
(async () => {
  const [,, inputFile, outputFile, pwd] = process.argv;
  const key = await scrypt(pwd, ENCRYPTION_SALT, 24);
  await pipeline(
    createReadStream(inputFile),
    createGzip(),
    createCipher(algorithm, key),
    createWriteStream(outputFile),
  );
  console.log('✅ Kompresja + szyfrowanie zakończone!');
})();

// --- Odszyfrowanie + dekompresja ---
(async () => {
  const [,, inputFile, outputFile, pwd] = process.argv;
  const key = await scrypt(pwd, ENCRYPTION_SALT, 24);
  await pipeline(
    createReadStream(inputFile),
    createDecipher(algorithm, key),
    createGunzip(),
    createWriteStream(outputFile),
  );
  console.log('✅ Odszyfrowanie + dekompresja zakończone!');
})();

/**
 * ---------------------------------------------------------
 * 7. Podsumowanie: Node.js Streamy
 * ---------------------------------------------------------
 * ✅ Rodzaje streamów:
 *    - Readable (odczyt)
 *    - Writable (zapis)
 *    - Duplex (odczyt + zapis)
 *    - Transform (modyfikacja danych w locie)
 *
 * ✅ Zalety:
 *    - Bardzo wydajne pamięciowo.
 *    - Mogą przetwarzać pliki dowolnej wielkości.
 *    - Świetne do operacji takich jak:
 *        kompresja, szyfrowanie, konwersja formatów.
 *
 * ❗ W pracy warto znać:
 *    - pipeline() jako nowoczesny sposób łączenia streamów.
 *    - Jakiego typu stream użyć w danym scenariuszu.
 */
