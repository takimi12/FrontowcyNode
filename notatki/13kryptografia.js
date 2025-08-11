// 1. Kryptografia
//    - To metoda przekształcania wiadomości jawnej w formę ukrytą, aby uniemożliwić dostęp do niej niepowołanym osobom.
//
// 2. Dlaczego potrzebujemy kryptografii?
//    - Do bezpiecznego przesyłania danych.
//    - Do bezpiecznego przechowywania haseł.
//    - Jest to wstęp do szyfrowania typu end-to-end.
//
// 3. Wyzwania szyfrowania
//    - Szyfrowanie to duża odpowiedzialność, a niewłaściwe użycie może prowadzić do luk bezpieczeństwa.
//    - Trzeba uważać na nieaktualne artykuły i unikać wielokrotnego szyfrowania, które może osłabić ochronę.
//
// 4. Cipher (szyfr)
//    - To funkcja matematyczna używana do szyfrowania i deszyfrowania tekstu.
//
// 5. Moduł crypto
//    - Moduł w Node.js, oparty na bibliotece OpenSSL, który dostarcza narzędzia do szyfrowania.
//    - Jest dostępny od Node.js w wersji 14 i wyżej.
//
// 6. Szyfrowanie wiadomości
//    - Proces szyfrowania wymaga użycia algorytmu (np. aes-192-cbc), klucza (wygenerowanego z hasła i soli) oraz wektora inicjalizującego (IV).
//    - Klucz (key) jest generowany za pomocą scrypt z hasła (password) i soli (salt).
//    - IV (initialization vector) to unikalny, losowy ciąg znaków, niezbędny do odszyfrowania wiadomości. To on sprawia, że ta sama wiadomość zaszyfrowana tym samym hasłem daje za każdym razem inny wynik.
//    - Ważne jest, aby password (hasło) nie było przesyłane tym samym kanałem co zaszyfrowana wiadomość i IV.
//
// 7. Deszyfrowanie tekstu
//    - Do odszyfrowania wiadomości niezbędny jest ten sam algorithm, key i iv, które zostały użyte do szyfrowania.
//    - Wektor IV musi być przekazany w postaci, w jakiej został zapisany (np. w formie szesnastkowej hex), a następnie przekonwertowany z powrotem na bufory.
//
// 8. Dobre praktyki
//    - Używaj jak najtrudniejszej soli (salt).
//    - Pamiętaj, że każdy algorytm wymaga różnej długości klucza (dla aes-192-cbc to 24 bajty).
//    - Nigdy nie wysyłaj hasła (password) w ten sam sposób co zaszyfrowanej wiadomości i IV.
//
// 9. Funkcja szyfrująca (encryptText)
//    - Poniżej znajduje się gotowa funkcja, która szyfruje tekst.
//    - Przyjmuje text, password i salt.
//    - Zwraca obiekt z zaszyfrowanym tekstem (encrypted) oraz wektorem inicjalizującym w formacie szesnastkowym (iv).

const {promisify} = require('util');
const scrypt = promisify(require('crypto').scrypt);
const randomBytes = promisify(require('crypto').randomBytes);
const {createCipheriv} = require('crypto');

async function encryptText(text, password, salt) {
    const algorithm = 'aes-192-cbc';
    const key = await scrypt(password, salt, 24);
    const iv = await randomBytes(16);
    const cipher = createCipheriv(algorithm, key, iv);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return {
        encrypted,
        iv: iv.toString('hex'),
    };
}
/ 10. Funkcja deszyfrująca (decryptText)
//     - Poniżej znajduje się gotowa funkcja, która deszyfruje tekst.
//     - Przyjmuje zaszyfrowany tekst (text), password, salt oraz iv w formacie szesnastkowym (ivHex).
//     - Zwraca odszyfrowany tekst.


const {promisify} = require('util');
const scrypt = promisify(require('crypto').scrypt);
const {createDecipheriv} = require('crypto');

async function decryptText(text, password, salt, ivHex) {
    const algorithm = 'aes-192-cbc';
    const key = await scrypt(password, salt, 24);
    const iv = Buffer.from(ivHex, 'hex');
    const decipher = createDecipheriv(algorithm, key, iv);
    let decrypted = decipher.update(text, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
}