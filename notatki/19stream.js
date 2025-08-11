// Problem z Buffer. Przedstawia on pewien binarny obszar w pamięci. Oznacza to, że
// to co obsługujemy za pomocą Buffer musi się znajdować w całości w pamięci
// operacyjnej RAM. Dlatego Buffer doskonale sprawdza się przy małych plikach.
// Wyobraźmy sobie, że chcemy zaszyfrować instalator gry, który waży trochę więcej.
// A co w przypadku, gdy pracujemy na pliku, który waży 50 GB lub na wielu plikach i
// tworzymy np. plik ZIP? Buffer sprawi, że będziemy potrzebowali załadować całość
// do pamięci.
// Domyślnie w Node proces może mieć 2 GB = w związku z tym taki
// maksymalny Buffer możemy stworzyć.
// Są jednak rozwiązania pozwalające pracować na większych plikach.
// 2. Node.js Streams. Możemy powiedzieć, że są one rozwiniętą koncepcją ponad
// Buffer. Pozwalają operować na strumieniach danych. Mogą nimi być np.:
// komunikacja TCP/IP
// pliki bezpośrednio na dysku
// dane przetwarzane, np. skompresowane czy zaszyfrowane
// Stream odczytuje, zapisuje i/lub przekształca dane wczytując ich małą ilość na raz
// do pamięci - w kawałkach - tzw. chunkach.
// Files —request—> Memory —response—> User
// pass through files as chunks
// without buffering into memory
// Zawsze musimy wczytać do pamięci małą część plików, aby na nich pracować
// 3. Różne typy Streamów mają różne możliwości:
// Writable - zapisywalny - jest to typ Streamu, do którego możemy coś zapisać, na
// przykład zapis do pliku jest Streamem typu Writable
// Readable - odczytywalny - w drugą stronę możemy sobie wyobrazić Stream
// Readable, pozwala on coś odczytywać. Jest nim np. odczyt z pliku
// Duplex - specjalny rodzaj Streamu, oznaczający, że można z niego zarówno
// odczytywać, jak i do niego zapisywać. Najczęstszym jego przykładem jest
// komunikacja klient-serwer za pomocą TCP/IP
// Transform - jak sama nazwa wskazuje jest to typ Streamu, który może
// przekształcać dane, które przez niego przechodzą. W praktyce działa podobnie jak
// Duplex Stream w tym sensie, że można do niego pisać oraz z niego odczytywać.
// Przykładem Transform Stream jest kompresja danych.
// 4. Praktyczne zastosowanie i modelowanie Streamów:
// Potrzebujemy różnych rodzajów Streamów, aby łączyć je ze sobą “jak klocki Lego”.
// Bardzo rzadko ma sens użycie jednego Streamu.
// Można wyobrazić je sobie jako dowolny układ rur z płynem, np. układ paliwowy:
// 1. odczytujemy benzynę z baku
// 2. przetwarzamy ją tworząc odpowiednią mieszankę
// 3. na końcu stworzoną mieszankę przekazujemy do silnika
// ● Algorytm kopiowania pliku:
// ○ Readable Stream do odczytu pliku
// ○ Writable Stream do zapisu pliku
// *system plików może mieć szybsze sztuczki na kopiowanie. Używajmy do tego narzędzi z modułu fs
// zawsze wtedy, gdy możemy.
// ● Algorytm pobierania pliku z serwera:
// ○ Readable Stream lub Duplex Stream do odczytu danych z innego
// serwera
// ○ Writable Stream do zapisu pliku
// ● Algorytm kompresowania pliku:
// ○ Readable Stream do odczytu pliku
// ○ Transform Stream do kompresowania danych
// ○ Writable Stream do zapisu pliku
// Odczytujemy fragment pliku -> kompresujemy -> zapisujemy do pliku
// ● Algorytm szyfrowania pliku:
// ○ Readable Stream do odczytu pliku
// ○ Transform Stream do szyfrowania danych
// ○ Writable Stream do zapisu pliku
// *dzięki temu rozwiązujemy problem szyfrowania bardzo dużego pliku
// 5. Moduł stream oraz inne moduły.
// Będziemy używać teraz modułu stream do samego zarządzania Streamami. Jednak
// to poszczególne moduły Node.j
// Możemy spotkać się z różnymi wersjami użycia Streamów. Przede wszystkim z
// korzystania z takich zdarzeń jak data czy end.
// My skupimy się dziś na najnowszej i najwygodniejszej wersji: korzystającej z
// Promisów i specjalnego API. Wymaga ona Node w wersji 16+.
// 6. Kopiowanie plików w praktyce. Aby móc kopiować pliki potrzebujemy jakiegoś
// Streamu typu Readable oraz Writable - tak było w naszym algorytmie.
// Zawsze zaczynaj od rozpisania (choćby na kartce) algorytmu używając Streamów -
// będzie prościej zrozumieć, co trzeba zrobić.
// Tworzenie Readable Streamu dla plików:
// moduł fs posiada metodę createReadStream(), która jako argument
// potrzebuje ścieżkę i nazwę pliku, a zwraca nam Stream typu Readable.
// Tworzenie Writable Streamu dla plików:
// również dla zapisu moduł fs posiada stosowną metodę:
// createWriteStream(), jako argument podajemy nazwę pliku, zwraca Stream
// Writable.
// Połączenie ich w całość. Posiadamy teraz 2 Streamy, które należy połączyć.
// Używamy najnowszej i najwygodniejszej składni (Node 16+):
// stream.promises.pipeline() = z modułu stream w wersji promisowej
// pobieramy metodę pipeline(). Wymagamy tutaj funkcji asynchronicznej.
// Czas to wszystko napisać w edytorze kodu:
const {createReadStream, createWriteStream} = require(‘fs’);
const {pipeline} = require(‘stream’).promises;
(async () => {
const openFileStream = createReadStream(‘zdjęcie1.jpg’); //źródło
const writeFileStream = createWriteStream(‘zdjęcie2.jpg’) //kopia
await pipeline( //łączymy oba strumienie
openFileStream;
writeFileStream;
);
console.log(‘Done!’);
})();
Oczywiście w tym przypadku nie trzeba tworzyć specjalnie zmiennych
open… oraz write…, można cały kod nieco skrócić:
const {createReadStream, createWriteStream} = require(‘fs’);
const {pipeline} = require(‘stream’).promises;
(async () => {
await pipeline(
createReadStream(‘zdjęcie1.jpg’);
createWriteStream(‘zdjęcie2.jpg’)
);
console.log(‘Done!’);
})();
poziom niżej: wersja z pipe() - starsza wersja kodu, którą można znaleźć w
internecie w tutorialach itd.
const {createReadStream, createWriteStream} = require(‘fs’);
const r = createReadStream(‘zdjęcie1.jpg’); //plik odczytywany
const w = createWriteStream(‘zdjęcie2.jpg’); //plik zapisywany
r.pipe(w); //weź strumień odczytywany i podłącz go do zapisywanego
r.on(event: ‘end’, listener: () => console.log(‘Ready’)); //mamy tu callback,
// który zostanie wywołany, jeśli nastąpi zdarzenie zakończenia strumienia r
// minusy: ten kod jest mniej czytelny, wykorzystuje callback, nie mamy
// bezpośredniej możliwości sterowania całym procesem, dopiero dzięki
// callbackowi dowiemy się, kiedy zostanie zakończony
// najniższy poziom - wersja z ręczną obsługą zdarzeń
const {createReadStream, createWriteStream} = require(‘fs’);
const r = createReadStream(‘zdjęcie1.jpg’);
r.on(‘data’, data => w.write(data)); //w momencie, gdy udało się odczytać
// kawałek pamięci: data, to wtedy uruchamiamy funkcję, która z kolei łapie
// strumień zapisu i dopisuje data do niego, ta linijka wykona się tyle razy, ile
// trzeba, by zapisać cały plik
r.on(‘end’, () => { //kiedy koniec pliku
w.close(); //kiedy nie ma nic więcej do odczytu,
// to nie ma i do zapisu - zamykamy nasz nowy plik!
// console.log(‘Ready!’);
// });
// 7. Poziomy niżej są raczej dla informacji (można się z nimi spotkać w Internecie, warto
// wiedzieć co i jak). Najlepiej (przynajmniej na początku drogi z programowaniem)
// zaczy