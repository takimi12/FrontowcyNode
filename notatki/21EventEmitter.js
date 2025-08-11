/**
 * 📚 Node.js – Kompresja, Dekompresja, Szyfrowanie i Łączenie Operacji
 * 
 * Moduły, których używamy:
 * - zlib       → kompresja / dekompresja (Gzip)
 * - fs         → operacje na plikach
 * - stream     → łączenie strumieni (pipeline)
 * - crypto     → szyfrowanie / deszyfrowanie
 * 
 * ❗ Gzip w Node.js nie tworzy archiwów ZIP. Kompresuje pojedyncze dane,
 *    np. jeden plik, aby zmniejszyć jego rozmiar. 
 *    Dekompresja przywraca pierwotną treść.
 * 
 * 💡 Najlepiej kompresować dane tekstowe (HTML, CSS, JS, JSON).
 *    Pliki już skompresowane (np. .webp) mogą nie zmniejszyć rozmiaru,
 *    a czasem nawet się powiększyć.
 */

/* -----------------------------
   1️⃣  KOMPRESJA PLIKU (Stream)
------------------------------ */
const { createReadStream, createWriteStream } = require('fs');
const { pipeline } = require('stream').promises;
const { createGzip, createGunzip } = require('zlib');
const { createCipher, createDecipher } = require('crypto');
const { promisify } = require('util');
const scrypt = promisify(require('crypto').scrypt);

const ENCRYPTION_SALT = `$@#$@4dr {}{“:’;/./.?>?>?> YfgHFhdftyrd 5 w5W%6 w4 4 `;

/**
 * Kompresja pliku:
 * Readable Stream → Gzip (Transform) → Writable Stream
 */
async function compressFile(input, output) {
    await pipeline(
        createReadStream(input),
        createGzip(), // pamiętaj o kolejności!
        createWriteStream(output)
    );
    console.log(`✅ Plik ${input} został skompresowany do ${output}`);
}

/**
 * Dekompresja pliku:
 * Readable Stream → Gunzip (Transform) → Writable Stream
 */
async function decompressFile(input, output) {
    await pipeline(
        createReadStream(input),
        createGunzip(),
        createWriteStream(output)
    );
    console.log(`✅ Plik ${input} został zdekompresowany do ${output}`);
}

/* -----------------------------
   2️⃣  SZYFROWANIE PLIKU (Stream)
------------------------------ */
/**
 * Uwaga: używamy przestarzałego API createCipher / createDecipher
 * bez IV – tylko do nauki!
 */
async function encryptFile(input, output, password) {
    const algorithm = `aes-192-cbc`;
    const key = await scrypt(password, ENCRYPTION_SALT, 24);

    await pipeline(
        createReadStream(input),
        createCipher(algorithm, key),
        createWriteStream(output)
    );
    console.log(`🔒 Plik ${input} zaszyfrowano do ${output}`);
}

async function decryptFile(input, output, password) {
    const algorithm = `aes-192-cbc`;
    const key = await scrypt(password, ENCRYPTION_SALT, 24);

    await pipeline(
        createReadStream(input),
        createDecipher(algorithm, key),
        createWriteStream(output)
    );
    console.log(`🔓 Plik ${input} odszyfrowano do ${output}`);
}

/* -----------------------------
   3️⃣  KOMPRESJA + SZYFROWANIE
------------------------------ */
/**
 * Poprawna kolejność:
 * KOMpresja → SZYFrowanie
 * 
 * Dzięki temu szyfrowanie działa na już skompresowanych danych,
 * które mają mniejsze rozmiary i nie zawierają powtarzalnych wzorców.
 */
async function compressAndEncrypt(input, output, password) {
    const algorithm = `aes-192-cbc`;
    const key = await scrypt(password, ENCRYPTION_SALT, 24);

    await pipeline(
        createReadStream(input),
        createGzip(),
        createCipher(algorithm, key),
        createWriteStream(output)
    );
    console.log(`📦🔒 Plik ${input} skompresowano i zaszyfrowano do ${output}`);
}

/**
 * Dekompresja + Odszyfrowanie – odwrotna kolejność:
 * ODSZYFrowanie → DEKOMpresja
 */
async function decryptAndDecompress(input, output, password) {
    const algorithm = `aes-192-cbc`;
    const key = await scrypt(password, ENCRYPTION_SALT, 24);

    await pipeline(
        createReadStream(input),
        createDecipher(algorithm, key),
        createGunzip(),
        createWriteStream(output)
    );
    console.log(`🔓📦 Plik ${input} odszyfrowano i zdekompresowano do ${output}`);
}

/* -----------------------------
   4️⃣  PRZYKŁADY WYKONANIA
------------------------------ */
// Możesz odkomentować, żeby przetestować

// compressFile('dane.txt', 'dane.txt.gz');
// decompressFile('dane.txt.gz', 'dane_odtworzone.txt');
// encryptFile('dane.txt', 'dane.enc', 'mojehaslo');
// decryptFile('dane.enc', 'dane_odszyfrowane.txt', 'mojehaslo');
// compressAndEncrypt('dane.txt', 'dane_ce.enc', 'mojehaslo');
// decryptAndDecompress('dane_ce.enc', 'dane_odtworzone.txt', 'mojehaslo');

/**
 * ℹ️ Notatki o Streamach w Node.js:
 *  - Typy Streamów: Readable, Writable, Duplex, Transform
 *  - Pipeline łączy je w jeden strumień przetwarzania
 *  - Wydajne pamięciowo – idealne do dużych plików
 *  - W rekrutacji mogą zapytać: "Jakiego streamu użyjesz do kompresji pliku?"
 */
