// ==================== ZADANIE 1 ====================
// Tworzymy serwer HTTP, który liczy, ile razy użytkownik odwiedził stronę
// http://localhost:3000 i zapisuje ten licznik w pliku `counter.txt`.

// Import modułów: http do tworzenia serwera, fs.promises do operacji na plikach
const { createServer } = require('http');
const { readFile, writeFile } = require('fs').promises;

// Tworzymy serwer
const server = createServer();

// Obsługa żądań do serwera
server.on('request', async (req, res) => {
  try {
    // Sprawdzamy, czy plik counter.txt istnieje i da się go odczytać
    await readFile('./counter.txt', 'utf8');
  } catch (er) {
    // Jeśli plik nie istnieje — tworzymy go z wartością "0"
    console.log('Creating new counter');
    await writeFile('./counter.txt', '0', 'utf8');
  } finally {
    // Sprawdzamy, czy użytkownik wszedł na główną stronę (a nie np. favicon.ico)
    if (req.url === '/' && req.method === 'GET') {
      // Odczytujemy aktualny stan licznika
      const readFileCounter = await readFile('./counter.txt', 'utf8');

      // Zwiększamy wartość licznika o 1
      let counter = Number(readFileCounter) + 1;

      // Ustawiamy nagłówki odpowiedzi HTTP
      res.writeHead(200, { 'Content-type': 'text/plain' });

      // Wysyłamy aktualną wartość licznika
      res.write(`${counter}`);

      // Zapisujemy nową wartość licznika do pliku
      await writeFile('./counter.txt', counter.toString(), 'utf8');

      // Kończymy odpowiedź
      res.end();
    } else {
      // Jeśli żądanie dotyczy czegoś innego (np. favicon), zwracamy 404
      res.writeHead(404, { 'Content-type': 'text/plain' });
      res.end('Not found');
    }
  }
});

// Serwer nasłuchuje na porcie 3000 na localhost
server.listen(3000, 'localhost');



// ==================== ZADANIE 2 ====================
// Tworzymy prosty kalkulator jako API.
// Adres w przeglądarce ma format: http://localhost:3000/operacja/liczba1/liczba2
// Dostępne operacje: add, plus, subtract, multiply, divide

// Import modułu http
const serverCalc = createServer();

// Funkcja kalkulatora — wykonuje obliczenia w zależności od operacji
const calc = (operation, a, b) => {
  let result;

  switch (operation) {
    case 'add':
    case 'plus':
      result = a + b;
      break;
    case 'subtract':
      result = a - b;
      break;
    case 'multiply':
      result = a * b;
      break;
    case 'divide':
      result = a / b;
      break;
    default:
      result = 'Incorrect parameters';
  }

  return result;
};

// Obsługa żądań
serverCalc.on('request', async (req, res) => {
  // Rozbijamy URL na części: ['', operacja, liczba1, liczba2]
  const [, operation, a, b] = req.url.split('/');

  // Konwertujemy liczby z tekstu na Number i wykonujemy działanie
  const result = calc(operation, Number(a), Number(b));

  // Wysyłamy wynik jako zwykły tekst
  res.writeHead(200, { 'Content-type': 'text/plain' });
  res.end(result.toString());
});

// Kalkulator działa na porcie 3000 na 127.0.0.1
serverCalc.listen(3000, '127.0.0.1');
