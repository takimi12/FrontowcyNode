// 1. ApacheBench - narzędzie testujące serwer/stronę www - można symulować np.
// 10000 wejść na nasz serwer, dowiemy się m.in:
// a. Requests per second - ile żądań możemy przepuszczać na sekundę
// b. Time per request - tyle mniej więcej oczekuje jedna osoba
// c. longest request - wszyscy klienci oczekiwali nie dłużej niż … ms
// Dzięki temu możemy zobaczyć, że synchroniczny kod jest faktycznie dużo
// wolniejszy od wersji asynchronicznej.
// 2. Tworzenie odpowiedzi - MIME type lub Content-type - identyfikator naszej
// odpowiedzi. Informujemy klienta, co jest odsyłane. Przykłady:
// {“Content-type” : ‘application/json’} - jeśli wysyłamy JSON
// {“Content-type” : ‘text/css’} - jeśli wysyłamy CSS
// {“Content-type” : ‘text/plain’} - zwykły tekst, tzn. plik tekstowy
// {“Content-type” : ‘text/html’} - aktualnie przeglądarki już wiedzą, że ma być utf8
// {“Content-type” : ‘text/html; charset=utf-8’} - HTML zakodowany w utf8, np. dla IE8
// {“Content-type” : ‘video/mp4’} - ciekawostka mp4 to nie format a kontener plików
// {“Content-type” : ‘image/png’}
// {“Content-type” : ‘image/jpeg’} - jeśli plik to .jpg, to również ten typ contentu (jpeg)
// Jest tych typów znacznie więcej, aby znaleźć odpowiedni wyszukujemy w Google
// np. common MIME types -> developer.mozilla.org -> jeśli nie znajdziemy tego,
// którego szukamy, to jest tam też lista wszystkich typów (np. .msi).
// Jest to ważne, ponieważ np. jeśli wyślemy odpowiedź jako zdjęcie, to klient
// wyświetli zdjęcie, jeśli jako film, to utworzy playera, instalator/plik zip - będzie
// pobierać. Przeglądarka potrafi przygotować i wysyłać żądania do serwera oraz
// odbierać i “obrabiać” odpowiedzi.
// 3. Uruchamiając daną stronę przeglądarka może utworzyć wiele żądań. Dlaczego?
// Ponieważ np. otwiera plik HTML, pobiera do niego CSS, zdjęcia, filmy itd.
// 4. Szukanie adresu IP, np. adres-stronki.com
// a. przeglądarka uzupełni o schemat (http)
// b. analiza adresu URL i ustalenie jaki adres IP kryje się za daną domeną, np.
// 138.161.17.22:80. Przeglądarka robi to za nas i ma wiele sposobów (może
// np. sprawdzić w serwerach DNS)
// 5. Nawiązanie połączenie (socket)
// a. klient inicjalizuje połączenie, serwer je akceptuje
// b. protokół TCP/IP - “Ty chcesz, ja chcę, to działajmy”
// c. tworzone jest gniazdo łączące (socket) - ma adresy ma określony protokół
// wymiany danych (HTTP).
// 6. Odebranie żądania przez Node.js. Host i port się zgadzajają (z ustawionym na
// nasłuchiwaniu web serwera?) - jeśli tak, tworzymy obiekty żądania i odpowiedzi oraz
// uruchamiamy funkcję listenera.
// 7. Aplikacja serwerowa rusza - w oparciu o mapowanie (routing) przyporządkujemy
// różne zasoby/logikę do różnych zapytać (najczęśćiej w zależności od rodzaju
// metody w żądaniu - GET, POST itd. - oraz od ścieżki (np. /article/291). Żądanie jest
// przetwarzane zgodnie z logiką biznesową (tzn. tym, co ma się dziać). W tym miejscu
// często serwer kontaktuje się z bazą danych.
// 8. Wysłanie odpowiedzi do klienta. Odpowiedź, jak już wiemy, zawiera status, headers
// oraz body (np. plik HTML).
// 9. Przeglądarka przyjmuje odpowiedź, przetwarza ją oraz zamyka połączenie (nie
// zawsze).
// 10. Istnieje strona internetowa dnschecker.org. Możemy w wyszukiwarkę DNI CHECK
// wpisać np. megak.pl, wybrać literę A (serwer HTTP) i wyszukać, czy serwery DNS
// rozpoznają daną stronę, możemy zobaczyć, że każdy z nich rozpoznaje ten adres i
// przyznaje mu takie samo IP (tak powinno być, to dobrze).
// 11. Status odpowiedzi (kod):
// a. kody 1 - - - informacyjne, są one specjalne np. przełączanie się z HTTP
// do WebSocket - może wystąpić kod 101, ale dzieje się to z automatu
// b. kody 2 - - - kody sukcesu
// c. kody 3 - - - kody przekierowania
// d. kody 4 - - - kody błędu klienta
// e. kody 5 - - - kody błędu serwera
// f. kody 7 - - - kody “zabawne”
// 12. Przykłady konkretnych kodów: www.http.cat
// a. 200 - jest “OK”
// b. 301 - “Moved Permanentyl” trwałe przeniesienie zasobu na nowy adres url
// c. 403 - “Forbidden” - wiem, że chcesz, ale nie masz dostępu
// d. 404 - “Not Found” - odebrałem Twoje zapytanie, ale nie ma zasobu dla
// Twojego URL
// e. 500 - “Internal Server Error” - wewnętrzny błąd serwera, coś nie tak