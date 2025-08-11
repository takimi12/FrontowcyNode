// 1. Funkcja skrótu = funkcja hasująca = funkcja mieszająca - funkcja
// przyporządkowująca dowolnie dużej liczbie krótką wartość o stałym rozmiarze, tzw.
// skrót nieodwracalny. W informatyce funkcje skrótu pozwalają na ustalenie krótkich i
// łatwych do weryfikacji sygnatur dla dowolnie dużych zbiorów danych.
// ??
// To znaczy, że z dowolnego tekstu tworzymy krótki, tzw. hash. Umówmy się, że
// istniej taka funkcja skrótu, która produkuje tekst o długości 5 znaków, zawierające
// cyfry. Mogłaby ona tworzyć np. takie hashe:
// a. “Hello, World” -> “12345” //”12345” to hash
// b. “Lorem ipsum (...) dolor sit amet” -> “08552”
// c. “Yo!” -> “12062”
// d. “” -> “92760”
// e. Jakiś tekst ważący 8gb -> “00141”
// A w drugą stronę? NIE DA SIĘ***. Wtedy byłoby to szyfrowanie, a może nawet
// kompresja. To, że nie można odzyskać pierwotenego tekstu to zaleta, o której
// zaraz powiemy.
// *** Teoretycznie się nie da, jeśli ktoś jednak wie, że “Hello, World” da “12345”, to
// wie również, że “12345” da “Hello, World”. Jeśli ktoś przerobiłby gigantyczną ilość
// takich tekstów, to teoretycznie mógłby znaleźć, jaki hash odpowiada jakiemu
// tekstowi.
// 2. Do czego jest to potrzebne? To bardzo ważne narzędzie, bardzo często
// wykorzystywane w informatyce. Absolutnie obowiązkowe jest go znać i używać tam,
// gdzie to potrzebne. Np. gdziekolwiek pojawiają się hasła, tam pojawiają się hashe.
// 3. Poniżej dwa najczęstsze przypadki użycia:
// a. można dzięki temu bardzo szybko zweryfikować, czy dowolnej wielkości
// dane są poprawne - czy ktoś ich nie zmienił lub czy nie było po drodze
// błędów (tzw. checksuma).
// checksuma na front-endzie - jest wykorzystana by pokonać ew. błędy i ataki
// typu man-in-the-middle. Mogłeś się z tym nie spotkać, ale tak, używa się
// tego.
// Np. jeśli do naszego HTMLa będziemy chcieli załadować paczkę, np react w
// tagach <script src=”url-do-paczki-react”> to korzystając choćby ze strony
// www.cdnjs.com kopiując tagi script dostaniemy nie tylko sam odnośnik do
// paczki, ale również inne tagi (crossorigin, referrpolicy oraz integrity -> tutaj
// jest hash tego konkretnego pliku). To znaczy, że jeśli ktoś po drodze będzie
// chciał nam podmienić nasz plik z paczką react na inny, to za pomocą hasha
// nasza przeglądarka zorientuje się, że jest to podmmieniona wersja reacta
// (być może zainfekowana) i nie wykona tego skryptu!
// Tzn. react na serwerze ma np. hash 12345, u nas również powinien mieć, ale
// ma np. 12346 - więc inny - blokada. Dana funkcja hashująca zawsze dla tego
// samego tekstu da nam taki sam hash.
// b. przechowywanie haseł. Nigdy nie robimy tego w tzw. plaintekście, tj.
// przechowując hasło podane przez użytkownika.
// Niestety wiele osób używa tych samych haseł w wielu miejscach. Kiedy ktoś
// włamie się do Twojego systemu, to może przez to poznać hasła
// użytkowników.
// Jeżeli jednak będziesz przechowywać funkcję skrótut - nawet kiedy ktoś
// wykradnie dane - mało ciekawych rzeczy może z nimi zrobić.
// Jeśli ktoś loguje się do naszego systemu - to sprawdzamy jedynie, czy hash
// (tylko hash przechowujemy na podstawie tego hasła się zgadza, a nie samo
// hasło!
// 4. Zagrożenie #1 kolizje w funkcjach skrótu
// Szczególną podgrupą funkcji skrótu są funkcje uznawane za bezpieczne do
// zastosowań kryptologicznych (np. SHA-3). Kryptograficzna funkcja skrótu 
// Szczególną podgrupą funkcji skrótu są funkcje uznawane za bezpieczne do
// zastosowań kryptologicznych (np. SHA-3). Kryptograficzna funkcja skrótu powinna
// spełniać kombinację następujących kryteriów w zależności od zastosowania:
// ● odporność na kolizje (collision resistance) - brak praktycznej
// możliwości wygenerowania dwóch dowolnych wiadomości o takim
// samym skrócie
// ● odporność na kolizje konkretnych wiadomości (target
// collision-resistance, preimage resistance) pierwszeo i drugiego rzędu -
// brak praktycznej możliwości wygenerowania wiadomości o takim
// samym skrócie jak wskazana wiadomość
// Przy słabej funkcji skrótu może zdarzyć się tak, że np. dwie osoby mając różne
// hasła dostaną taki sam hash.
// 5. Zagrożenie #2 Rainbow tables
// Powiązane z funkcjami skrótu, które mają sporo kolizji lub po prostu ktoś przeszedł
// bardzo dużo tekstów i stworzył sobie tabelę, gdzie może wyszukać danny hash,
// znajdując jaki tekst najpierw wprowadził, żeby go uzyskać.
// I dzięki temu wie, że np. “12062” otrzymał, kiedy próbował zrobić tekst “Yo!” .
// Zobacz sam: https://crackstation.net
// 6. Zagrożenie #3 zbyt banalny tekst: proste hasło
// Poprzednie problemy dotyczą głównie często używanych tekstów, krótkich lub
// banalnych. Przykłady tekstów, dla których prawdopodobnie łatwo znaleźć kolizję lub
// wpis w rainbow table:
// 123456, test, qwerty
// 7. Jak poradzić sobie z zagrożeniami?
// a. bezpieczne funkcje skrótu, np. takie, które są zbyt powolne, by generować
// dla nich duże tęczowe tabele
// b. używanie salt - czyli z poprzedniego dnia - jest to tekst dodawany przez
// naszą funkcję do tekstu oryginalnego. Eliminuje problem prostych, czy
// krótkich haseł i innych tekstów. Np. powyższa strona crackingstation.net nie
// działa, jeśli mamy użytą salt . Nawet jeśli używaliśmy bardzo złej (np. dzięki
// temu, że bardzo szybkiej) funkcji skrótu o nazwie md5, to dzięki
// skomplikowanej soli mamy dużą szansę na to, że nie znajdziemy naszego
// hasha w rainbo tables.
// 8. Jak stworzyć dobrą sól (salt)?
// a. powinna być inna, osobna dla każdego uzytkownika
// b. powinna być długa minimalnie na tyle znaków, ile otrzymujesz na końcu z
// funkcji skrótu - jeśli nasza funkcja skrótu zwraca 5 znaków, to sól powinna
// mieć 5 lub więcej znaków
// c. powinna zawierać losowe znaki
// 9. Niebezpieczne funkcje skrótu. Generalnie te, do których łatwo znaleźć tutorial w
// internecie, artyukuły o nich, najpopularniejsze itp. powinny być uznawane za
// niebezpieczne
// a. md5 (i poprzednie wersje)
// b. sha1
// c. sha2
// d. Hash hasha - tzn. jeśli pomyślimy, ze zrobię hash, który potem shashuję
// jeszcze raz lub pięć razy! Matematycznie udowodnione, że kilkukrotne
// hashowanie powoduje zmniejszenie bezpieczeństwa
// e. własne funkcje skrótu - jest to zbyt skomplikowane, by robić to samemu!
// Oznacza to, że da się, ale nie będzie to bezpieczne na dzisiejsze czasy
// 10. Bezpieczne funkcje skrótu. Pamiętaj, że trzeba ich używać poprawnie, jeśli mają być
// bezpieczne. Same z siebie nie będą.
// Dostępne w Node.js - całkiem bezpieczne
// a. sha512, prosta w użyciu w Node (trochę mniej bezpieczniejsze: sha256)
// b. PBKDF2 (bezpieczniejsza wariacja na temat innych funkcji, np. można użyć
// sha512 i za pomocą PBKDF2 sprawić, że będzie jeszcze bezpieczniejsza)
// Dostępne w ekosystemie npm, ale nie dostarczane od razu w API Node.js - jeszcze
// bezpieczniejsze:
// ● bcrypt
// ● Whirpoo