// -------- Stałe i biblioteki --------
const { promisify } = require('util');
const { readFile, writeFile } = require('fs').promises;
const crypto = require('crypto');

// Zamiana funkcji callbackowych na promisowe
const scrypt = promisify(crypto.scrypt);
const randomBytes = promisify(crypto.randomBytes);

// Dwie różne sole
const ENCRYPTION_SALT = 'rerW$%VW%WB5ytwr YEYE^%^^%$%$#@$@#$%$^&^&*(&*rtreter nrmnnebtmnretbrtbertber,tetjewrtkjher,jkther,kjther,kjth,reth,erjkhtkjerhtrkjehtkehw,kjherh kj htjkerh,jkewh t,ewr therht,kw(*(&#REFsdfsffdsfDSFSDgvV b <><AAASDAąąąąąą';
const HASH_SALT = 'we45f45E$We4wt fGsg ggf dgg gfdgdDFGDFGFDDSGERITWETR}{}{>:>>?<>?_+_><_>+<_+>?_<ttrdfrtse5e465s65 reat4545dfGFDFG G <?>:"!@%@%*%)+_*';

// -------- Funkcja: Szyfrowanie tekstu --------
async function encryptText(text, password, salt) {
  const algorithm = 'aes-192-cbc';
  const key = await scrypt(password, salt, 24);
  const iv = await randomBytes(16);
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return {
    encrypted,
    iv: iv.toString('hex'),
  };
}

// -------- Funkcja: Deszyfrowanie tekstu --------
async function decryptText(encryptedText, password, salt, ivHex) {
  const algorithm = 'aes-192-cbc';
  const key = await scrypt(password, salt, 24);
  const iv = Buffer.from(ivHex, 'hex');
  const decipher = crypto.createDecipheriv(algorithm, key, iv);
  let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}

// -------- Funkcja: Hashowanie tekstu --------
function hash(text, salt) {
  return crypto.createHmac('sha512', salt).update(text).digest('hex');
}

// -------- Logika główna --------
const [,, mode, fileName, pwd] = process.argv;

if (!['encrypt', 'decrypt'].includes(mode) || !fileName || !pwd) {
  console.log('Użycie:');
  console.log('  node main.js encrypt plik.txt haslo');
  console.log('  node main.js decrypt plik.txt haslo');
  process.exit(1);
}

(async () => {
  try {
    if (mode === 'encrypt') {
      // Odczytujemy plik
      const dataToEncrypt = await readFile(fileName, 'utf8');

      // Tworzymy hash (checksumę)
      const contentHash = hash(dataToEncrypt, HASH_SALT);

      // Szyfrujemy dane
      const encryptedText = await encryptText(dataToEncrypt, pwd, ENCRYPTION_SALT);

      // Dołączamy hash
      encryptedText.hash = contentHash;

      // Zapisujemy wynik jako JSON
      await writeFile(fileName, JSON.stringify(encryptedText), 'utf8');
      console.log('Plik został zaszyfrowany.');

    } else if (mode === 'decrypt') {
      // Odczytujemy zaszyfrowany plik i parsujemy JSON
      const fileContent = await readFile(fileName, 'utf8');
      let fileObj;

      try {
        fileObj = JSON.parse(fileContent);
      } catch {
        throw new Error('Plik nie jest poprawnym JSON-em!');
      }

      // Deszyfrujemy dane
      const decryptedText = await decryptText(fileObj.encrypted, pwd, ENCRYPTION_SALT, fileObj.iv);

      // Tworzymy hash z odszyfrowanego tekstu
      const decryptedHash = hash(decryptedText, HASH_SALT);

      // Porównujemy hash
      if (decryptedHash === fileObj.hash) {
        await writeFile(fileName, decryptedText, 'utf8');
        console.log('Plik został odszyfrowany.');
      } else {
        throw new Error('Hash się nie zgadza! Możliwe, że plik został zmodyfikowany.');
      }
    }
  } catch (err) {
    console.error('Błąd:', err.message);
  }
})();
