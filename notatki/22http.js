// 1.Web serwer (HTTP server). Web server to aplikacja (program), która nasłuchuje
// żądania (od klienta), przetwarza je i wysyła odpowiedź. Web serwer działa
// (najczęściej) w oparciu o protokół HTTP, który określa reguły komunikacji między
// klientami (najczęściej przeglądarka) a serwerem.
// Polskim określeniem na Web server jest serwer WWW, Web serwer lub serwer
// webowy.
// 2. Server (Serwer). Mówiąc “serwer” można mieć na myśli wiele rzeczy. Często
// mówimy po prostu serwer, zamiast web serwer/serwer HTTP - wszystko zależy od
// kontekstu. Bardzo często mówiąc serwer mamy na myśli fizyczne urządzenie,
// podłączone do internetu, które świadczy (jakieś) usługi, np. udostępnia zasoby.
// Z definicją serwer jest podobnie jak z definicją API. Wszystko zależy od kontekstu.
// My będziemy mówili o serwerze jako o programie, do którego łączy się klient (np.
// przeglądarka).
// 3. Co robi Web serwer?
// a. nasłuchuje żądań (request) od klienta (najczęściej przeglądarka)
// b. gdy żądanie wystąpi, przetwarza je. Całą logikę określamy aplikacją
// serwerową
// c. wysyła do klienta odpowiedź (response)
// Co robi Web serwer? Przede wszystkim czeka w gotowości na zdarzenie.
// 4. Klientem nazywamy dowolny program, który łączy się z serwerem.
// Najpopularniejszym klientem jest przeglądarka internetowa, ale może nim być
// również aplikacja mobila, a nawet nasz serwer, gdy odpytuje zewnętrzne API o
// pogodę.
// 5. TCP/IP - Transmission Control Protocol - protokół stanowiący fundament
// internetu. Definiuje sposób w jaki komunikuje się klient z serwerem, ładnie
// sprawdza, czy dane doszły. Drugim typem protokołu jest UDP - który nie robi tego,
// po prostu wysyła dane.
// 6. Adres IP - każdy klient i każdy serwer ma swój adres IP, który pozwala się odnaleźć
// i ustanowić połączenie.
// 7. Socket - gniazdo, które łączy klienta z serwerem. Możemy sobie je wyobrazić jako
// ważna definicja, która przyda się potem w zaawansowanych zastosowaniach.
// 8. Pakiety - sposób przesyłania danych. Dane dzielone są na fragmenty i w taki
// sposób przesyłane między klientem a serwerem (pakiety).
// 9. HTTP - HyperText Transfer Protocol. Istnieją również protokoły, z których korzysta
// TCP/IP. Najpopularniejszym jest HTTP (inne popularne to FTP - File Transfer
// Protocol, SMTP - Send Mail Transfer Protocol).
// HTTP to zbiór reguł dla przesyłanych danych i ich formatu. Danych - przypomnijmy -
// transferowanych za pomocą protokołu TCP/IP. Protokół HTTP obejmuje m.in.
// budowę (zawartość) żądania (ang. request) i odpowiedzi (ang. response).
// Protokół HTTP powstał w 1991 roku. Jest wykorzystywany, aby nadbudować na nim
// coś jeszcze, np. API. HTTP wykorzystywany zarówno w świecie stron internetowych
// oraz przy udostępnianiu API (udostępnianiu danych i narzędzi). Web serwer (API)
// jest wykorzystywany przez aplikacje mobilne czy różnego rodzaju urządzenia (IoT).
// 10. API w kontekście serwerów - w przypadku serwerów często możemy mówić o
// tym, że API jest po prostu sposobem, w jaki klient porozumiewa się z serwerem.
// 11. REST / RESTful API. Można również wykorzystać specjalną architekturę pisania
// serwerów korzystających chociażby z HTTP. Jest nim np. REST. Wrócimy do niego
// później. Już teraz możesz jednak wiedzieć, że jest po prostu dokładniejszym
// określeniem tego, co i kiedy przesyłać. Jest to “specjalny sposób pisania HTTP”.
// 12. Dużo tego, jak o tym wszystkim myśleć? Można to porównać do poziomów
// komunikacji międzyludzkiej. Można powiedzieć, że:
// a. TCP/IP jest jak określenie, że porozumiewamy się ogólnie dźwiękami, za
// pomocą strun głosowych
// b. HTTP jest jak określenie, że mówimy do siebie w języku polskim
// c. REST jest jak określenie slangu i skrótów, jakimi się posługujemy
// d. APi jest jak zbiór określonych słów, jakich używamy w komunikacji.
// Każdy kolejny element jest po prostu uściśleniem (każdy jest wyżej) ułatwiającym
// komunikację między dwoma osobami znającymi dane pojęcia.
// 13. HTTPS to w skrócie protokół HTTP w wersji szyfrowanej, litera s - secure
// 14. Przykład: Protokół / Host / Port / Ścieżka (URL)
// https://megak.pl:443/path/to/resource
// ● http/https/ftp - wskazujemy protokół, tę część URL określamy również jako
// scheme (schemat)
// ● megak.pl - host (domena lub adres IP)
// ● 443 - port, mniej więcej jest ich od 1 do 65 000, dlaczego 443? będzie i o tym
// ● /path/to/resource - ścieżka - URL - zaczyna się od slasha
// Całe wyrażenie powyżej stanowi adres URL.
// URL to rodzaj URI. URI to jakikolwiek identyfikator, który identyfikuje w sposób
// unikalny - mówiący, że chodzi nam o konkretny zasób (np. ISBN to konkretny
// identyfikator danej książki, jest to URI)
// 15. PORT (numer). Połączenie wymaga nie tylko adresów IP, ale także numeru portu,
// na którym web serwer nasłuchuje zapytania. Na serwerze (dostępnym pod adresem
// IP) może działać wiele programów nasłuchujących żądania m.in. nasz Web serwer.
// Po to jest właśnie port, aby prawidłowo rozdzielić żądanie. Kiedy przychodzi jakieś
// zapytanie do serwera (platforma Node.js), to sprawdzane jest czy nasz Web serwer
// obsługuje dany port (wskazujemy jaki port obsługujemy). Jeśli tak, to otrzymuje on
// (nasz Web serwer) to żądanie.
// Oczywiście wpisując adres URL w przeglądarce użytkownik bardzo rzadko wpisuje
// numer portu. Dzieje się tak, ponieważ istnieją domyślne porty, które będą użyte, o ile
// nie zostaną przypisane inne. HTTPS ma domyślnie port 443, HTTP - 80.
// https://nazwastrony.com:443 oznacza to samo co https://nazwastrony.com
// http://nazwastrony.com:80 oznacza to samo co http://nazwastrony.com
// 16. Aplikacja serwerowa a Web serwer. W Node.js nasz Web serwer i aplikacja
// serwerowa to w istocie to samo. Node.js używamy do tworzenia aplikacji
// serwerowych, których częścią jest serwer HTTP. Wynikiem działania aplikacji
// serwerowej najczęściej będzie strona www, aplikacja webowa (sieciowa), czy
// udostępnione API (RESTful API).
// ● Odbieramy żądanie (serwer HTTP)
// ● Przetwarzany żądanie - logika, baza danych (aplikacja serwerowa)
// ● Zwracamy odpowiedź (serwer HTTP)
// 17. Moduł http (moduł podstawowy). Kompletne, wydajne rozwiązanie, które pozwala
// tworzyć w Node.js serwer HTTP. By korzystać z modułu http musimy go umieścić za
// pomocą require. Inne, bardziej zaawansowane frameworki, jak np. Express, NestJS
// i tak zazwyczaj pod spodem korzystają właśnie z tego modułu.
// 18. Tworzenie Web serwera - użycie modułu http.
// ● metoda http.createServer tworzy dla nas instancję obiektu HTTP Server.
// ● metoda http.createServer().listen(3000, ‘127.0.0.1’) - na stworzonym
// serwerze ustawiamy nasłuchiwanie. W tym celu wywołujemy na stworzonym
// biekcie serwera metodę listen. Podajemy tutaj dwa parametry: port i host,
// których nasłuchujemy.
// ○ PORT:dlaczego 3000 a nie 443 lub 80?
// ■ portu 80 nie używamy, bo często jest zablokowany na
// komputerze lokalnym, a nawet w prawdziwym serwerze (np.
// używamy Skype lub innego programu, który go zablokował i
// wywali nam błąd w naszym kodzie)
// ■ portu 443 nie używamy, bo nie umiemy jeszcze robić HTTPS
// ■ 3000 - tak się przyjęło w JS
// ○ HOST
// ■ 127.0.0.1 = localhost (możemy wpisać jedno lub drugie)
// oznacza interfejs nasłuchujący - tzn. gdzie nasz serwer jest
// uruchomiony. Powyższy zapis oznacza, że jeśli programuję na
// moim komputerze, to nikt inny nie będzie mógł na to wejść -
// tylko dla mojego komputera
// ■ 0.0.0.0 - nasłuchuj na wszystkich interfejsach sieciowych,
// oznacza to, że jeśli ktoś z zewnątrz będzie chciał wejść, to go
// wpuścimy
// const http = require(‘http’);
// const server = http.createServer();
// lub zapis skrótowy: const {createServer} = require(‘http’);
// ● Gdy przychodzi żądanie (np. jakiś użytkownik wpisał nasz adres w
// przeglądarce) wywoływana jest funkcja callback, która jest naszym
// listenerem, czyli funkcją wywoływaną przez jakieś zdarzenie. Funkcję tę
// (requestListener) możemy podać jako argument dla funkcji createServer:
const {createServer} = require(‘http’);
http.createServer(() => {
console.log(‘Hello world’);
}).listen(3000, ‘127.0.0.1’);
// Wystarczy teraz wpisać w przeglądarce: 127.0.0.1:3000 lub localhost:3000
// //teraz w naszej konsoli wyskoczy Hello world, choć całość nam się później
// zawiesi - serwer musi jeszcze umieć zakończyć połączenie
// ● Tworzenie Web serwera - obiekty żądania i odpowiedzi. W momencie
// pojawienia się żądania, tworzą się dwa obiekty: obiekt żądania -
// IncomingMessage (request lub req) i obiekt odpowiedzi - ServerResponse
// (response lub res). Ich nazwy angielskie są zwyczajowe = konwencja. Mogą
// być one przekazywane do naszego callbacka - oczywiście wtedy, jeśli
// zdefiniujemy dwa parametry.
// W poniższym przykładzie w odpowiedzi dopisaliśmy :
// ● nagłówek w postaci kodu statusu odpowiedzi (200 = ok)
// ● typ odpowiedzi ‘Content-Type’: ‘text/html’ : ta odpowiedź będzie tekstem,
// który jest HTML’em
// ● zakończenie odpowiedzi - odpowiedź może być odesłana tylko wtedy, gdy ją
// zakończymy - inaczej klient będzie wciąż czekał. Służy do tego metoda
// req.end, która ponadto może zawierać zawartość, którą odsyłamy - tutaj
// będzie to kod HTML
const {createServer} = require(‘http’);
http.createServer((req, res) => {
res.writeHead(200, {
‘Content-Type’: ‘text/html’
});
res.end(‘<h1>Witaj na stronie stworzonej w Node.js!</h1>’) ;
}).listen(3000, ‘127.0.0.1’);
// ● Inny zapis - refaktoryzacja: używamy .addListener() lub .on() Tym razem w
// naszym przykładzie nie podamy funkcji jako argumentu w createServer.
// Dodamy ją teraz za pomocą w/w metod. Wskażemy też rodzaj zdarzenia.
// Gdy dodamy funkcję w createServer, to będzie ona wywołana właśnie jako
// odpowiedź na zdarzenie o nazwie request. Wreszcie na końcu uruchamiamy
// nasłuchiwanie na naszym serwerze - metoda listen (+port i host). Od
// momentu tego kodu serwer przyjmuje połączenia dla danego hosta i portu
// (domyślnie, bez dodatkowej logiki - dla każdej ścieżki URL zwróci taką samą
// odpowiedź).
const http = require(‘http’);
const server = http.createServer();
server.on(‘request’, (req, res) => {
res.writeHead(200, {‘Content-Type’: ‘text/html’ });
res.end(‘Dzień dobry!!!’)
})
server.listen(3000, ‘localhost’);