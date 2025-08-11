// 1. Tworzenie hasha jednym z wbudowanych algorytmów: sha512. 
// Nazwa ogólnie funkcji skrótu to: Hmac. 
// Ta funkcja jest synchroniczna, dzięki temu trwa dość długo
// (tzn. milisekundy, ale jednak jest to więcej niż niektóre inne). 
// Jest również mała szansa na kolizję dzięki temu, że hash jest długi. 
// Nieważne, jak wiele razy uruchomimy poniższy kod, zawsze dostaniemy taki sam hash 
// (dla tej samej soli oraz tekstu).

const { createHmac, pbkdf2 } = require('crypto');

const salt1 = 'SDA$#$Fdsf DFS FGDFGDFG454%$#%#%dfdgtw 34$2 %$#%345 rttertu{}{}[;[ ;][; /;><>< 112DF#42><>;p';
const hash1 = createHmac('sha512', salt1) // stwórz funkcję skrótu
  .update('Tekst do zhashowania')         // .update => tekst do zhashowania
  .digest('hex');                         // .digest => pobierz funkcję skrótu w formie: hex

console.log(hash1);

/* 
Nawet zmiana jednego znaku w tekście do shashowania powoduje wyświetlenie
całkiem innego tekstu (być może niektóre znaki będą w tym samym miejscu, ale i
tak bardzo ciężko byłoby coś z tym zrobić). PBKDF2 jest synchroniczne.

2. Wariacja na temat: PBKDF2.
*/

const originalText1 = 'Tekst do zhashowania';
const salt2 = 'fsfsdf$%$%^b5 {}?,..!#^ rGDFGe ytrfdgdf 7*&%^*%**&$YHGDFGH gdsfGSRTE%6etrytyrhgfhg';

pbkdf2(originalText1, salt2, 100000, 64, 'sha512', (err, derivedKey) => {
  if (err) throw err;
  console.log(derivedKey.toString('hex')); // hash przerabiamy .toString('hex')
});

/*
Argumenty pbkdf2:
a. tekst do zhashowania
b. salt
c. ilość iteracji = przejść przez specjalną funkcję, która za każdym razem
   sprawi, że hash będzie coraz bardziej bezpieczny, im więcej tym lepiej, ale
   również wolniej, jeśli do 100 000 dodamy jeszcze ze dwa zera, to będziemy
   czekać ładne kilka sekund (docelowo również np. podczas logowania
   użytkownika)
d. długość hasha na wyjściu: tu 64 znaki
e. cała ta wariacja jest na podstawie: tu sha512
f. callback: pierwszy jego argument to błąd, drugi to nasz hash, który potem
   przerabiamy .toString('hex');
*/

/*
3. Opcja już baaardzo bezpieczna: bcrypt. 
bcrypt wydaje się być odporny na generowanie tabel ze względu na to, że nie da się generować 
podobnych hashy na podstawie podobnych tekstów. Jest callback = jest asynchronicznie.
Jeśli kilkukrotnie uruchomię poniższy kod dla takiego samego tekstu - za każdym razem otrzymam inny hash,
w związku z tym nie da się tego tak po prostu porównać jak w innych funkcjach skrótu. 
Ale to dobrze! bcrypt jest bezpieczniejszy - posiada metodę compare.
Ciekawostka: w przeciwieństwie nawet do Whirlpoola - bcrypt nie jest obsługiwany
przez CrackStation.net - podobno nie da się scrackować

Na początku należy go zainstalować przez npm:
npm init
npm i bcrypt
*/

const { hash, compare } = require('bcrypt');

const originalText2 = 'Hello, World';

hash(originalText2, 10, (err, hashedPassword) => {
  if (err) {
    console.error(err);
  } else {
    console.log(hashedPassword);

    /*
    4. Weryfikacja hasha bcrypt. Robimy to inaczej niż poprzednio. 
    Nie prostym porównaniem, a specjalną metodą compare:
    */
    compare('Hello, World', hashedPassword, (err, res) => {
      if (res) {
        console.log('Logged in!');
        // Password match
      } else {
        console.log('Wrong password!');
        // Password don't match
      }
    });
  }
});

/*
Mimo że za każdym razem bcrypt na podstawie takiego samego tekstu wygeneruje
nam inny ciąg znaków - hash, to używając metody compare będzie umiał potem to
sobie ładnie porównać = bcrypt oczywiście nie rozkodował sobie tego tekstu (bo
hash to nie szyfr), tylko umie porównać.

5. Kryptografia postkwantowa. 
W sporej części kryptografia opiera się na operacjach matematycznych trudnych dla aktualnych komputerów,
np. jak liczby pierwsze. Jednak komputery kwantowe potrafią rozwiązywać takie zadania bardzo szybko.
Potencjalnie więc mogą łamać dotychczasowe algorytmy szyfrowania, czy skrótu.
Dlatego istnieje takie pojęcie jak Kryptografia postkwantowa - nauka zajmująca się
algorytmami kryptograficznymi odpornymi na komputery kwantowe.
*/
