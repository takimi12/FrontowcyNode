// Co zwiera danie HTTP:
// a. nazwa metody - domyślnie wysyła GET
// b. ścieżkę URL (bez portu i hosta) czyli od slasha: /nazwa_podstrony
// c. wersję protokołu, np. HTTP/1.1
// d. treść właściwa
// 2. Co zawiera żądanie HTTP - headers i body
// Nagłówki (headers) to para klucz-wartość:
// { host: ‘localhost:2000’ }
// Żądanie może zawierać także body, w którym często przekazywane są dane w
// JSON (np., gdy wysyłamy dane z formularza za pomocą metody POST)
// 3. Callback przy każdym żądaniu. Emitowany request wywołuje na naszym serwerze
// callback (czyli listener) określony w funkcji createServer.
// Ile żądań - tyle razy wykonywany jest callback, dla każdego żądania tworzony jest
// własny obiekt req i res.
http.createServer((req, res) => {
//kod
})
// 4. Jak to wygląda: serwer oczekuje -> Jest żądanie na nasz port -> Zostało
// wyemitowane zdarzenie request -> uruchomić callback. Stworzyć dwa obiekty
// dostarczone przez moduł HTTP: instancja klasy IncomingMEssage oraz
// ServerResponse -> przekazać je do callbacka.
// 5. Instancja klasy IncomingRequest
http.createServer((req, res) => {
/*
req.url - ścieżka url (sama domena to ‘/’)
req.method - domyślnie GET
req.headers - obiekt składający się z pan nazwa - wartość
{ host: ‘localhost:3000’, connection: ‘keep-alive’ }
*/
})
// 6. W naszym prostym kodzie:
const {createServer} = require(‘http’);
http.createServer((req, res) => {
console.log(req.url);
res.writeHead(200, {
‘Content-Type’: ‘text/html’
});
res.end(‘<h1>Witaj na stronie stworzonej w Node.js!</h1>’) ;
}).listen(3000, ‘127.0.0.1’);
// W tym momencie bez względu, co ktoś wpisze po localhost:3000, tzn.
// ● localhost:3000 - konsola wyświetli dwa requesty: / oraz /favicon.ico
// (miniaturka strony w pasku u góry)
// ● localhost:3000/tutaj/strona/jakas
// ● localhost:3000/favicon.ico
// Z punktu widzenia naszego kodu kompletnie nie ma znaczenia, jaki url ktoś wpisze
// po localhost:3000/ , zawsze wyświetli to samo.
// Nawet jeśli przeglądarka wyśle żądanie localhost:3000/favicon.ico, to dalej serwer
// decyduje co z tym zrobi - może odesłać na stronę główną, może odesłać do
// favicon.ico, a może zrobić cokolwiek innego - nie ma tu gwarancji otrzymania tego
// zdjęcia. Wszystko trzeba zaprogramować.
// 7. Spróbujmy obsłużyć sytuację, kiedy ktoś podaje błędny url, np.
// localhost:3000/tutaj/strona/jakas
// Należy rozpatrzyć trzy najważniejsze kwestie: req.url i req.method oraz
req.headers (nagłówki)
// ■ req.url
// Mamy tu dwie możliwości:
// ● dobry url - status 200 i wyświetlamy Witaj…
// ● niepoprawny url - status 404 i wyświetlamy Not found… favicon.ico
// również zwróci tutaj Not found
// Status jest o tyle ważny, że klient (np. przeglądarka) oprócz wyświetlenia
// innej strony będzie wiedziała, że skoro mamy 404 to należy zachować się
// inaczej, inaczej widać to w inspect -> Network (np. favicon.ico już nie ma
// tam 200, tylko na czerwono 404, oprócz tego nie wyświetli faviconu)
// ■ req.method
// drugim bardzo ważnym elementem jest metoda: GET lub POST. Tak
// naprawdę w prawidłowej komunikacji mówi się tak: będę wysyłać
// żądanie GET pod taki-a-taki adres
// ■ req.headers jest po prostu obiektem, z którego możemy wyciągać w
// klasyczny sposób (tak jak z innych obiektów) różne dane, np. cache-control,
// cookie, itd. Nagłówki wykorzystuje się np. do autoryzacji, czy użytkownik jest
// zalogowany
// Poniższy kod jest mocno uproszczony
const {createServer} = require(‘http’);
http.createServer((req, res) => {
if (req.url === ‘/’ && req.method === ‘GET’) {
res.writeHead(200, {
‘Content-Type’: ‘text/html’
});
res.end(‘<h1>Witaj na stronie stworzonej w Node.js!</h1>’) ;
} else {
res.writeHead(404, {
‘Content-Type’: ‘text/html’
});
res.end(‘<h1>Not found</h1>’) ;
}
}).listen(3000, ‘127.0.0.1’);
// 8. Odpowiedź serwera. Serwer generuje obiekt odpowiedzi i przekazuje go do funkcji
// zwrotnej jako drugi argument. Wewnątrz funkcji możemy obiekt odpowiedzi
// edytować i zakończyć (wysłać do klienta). obiekt odpowiedzi powstaje jako instancja
// klasy ServerResponde z modułu http. Wewnątrz powinniśmy tworzyć logikę
// asynchroniczną, by nie blokować serwera! To właśnie jest klucz do wydajnych
// serwerów Node.js.
const {createServer} = require(‘http’);
const server = createServer();
server.on(‘request’, async (req, res) => {
//kod
});
// Co wchodzi w skład odpowiedzi serwera:
// a. wersja protokołu HTTP
// b. res.statusCode kod odpowiedzi, np. 200 - ok, możemy zdefiniować poprzez
// przypisanie odpowiedniej wartości - można tutaj, a można w metodzie
// poniżej
// c. res.writeHead(status, nagłówki), definiuje status odpowiedzi oraz nagłówki
// odpowiedzi (headers) w formie obiektu, można tworzyć własne nagłówki,
// konwencja nazewnictwa to ‘X-mój-nagłówek’: ‘Moja treść’, w tej formie to
// nic nie znaczy, ale głęboko w inspect->Network można to znaleźć
// d. res.write() - wewnątrz metody definiujemy zawartość, która ma być w
// odpowiedzi wysłanej do klienta, może być wiele razy
// e. res.end() - informacja dla serwera - możesz wysłać!, bez tego serwer nie
// wyśle odpowiedzi, odpowiedź jest zakończona. Dodatkowo w tej metodzie
// można umieścić content, który ma być wysłany - czyli może pełnić rolę
// res.write()
// 9. Możemy za pomocą back-endu wysłać cały front-end, tzn. wysłać do klienta cały plik
// index.html.
// tworzymy plik index.html, dodajemy jego zawartość, strukturę itp.
// w naszym serwerze index.js piszemy tak:
const {createServer) = require(‘http’);
const {readFile} = require(‘fs’).promises;
const server = createServer();
server.on(‘request’, async (req, res) => {
const html = await readFile(‘./index.html’, ‘utf8’);//odczyt index.html async!
res.writeHead(200, {
‘Content-type’: ‘text/html’, //status + nagłówki
})
res.end(html) //wysyłamy plik + kończymy
});
server.listen(3000, ‘localhost’)