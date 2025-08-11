// Co z Promisami? Jest to najlepsza opcja przy takich prostych operacjach.
// Jednak pamiętajmy, że podobnie jak w obserwowaniu plików, program może
// zwracać częściowe wyniki w trakcie wykonywania kodu (np. ping, Git, CI/CD).

// Jeśli potrzebujemy kontroli nad procesem (np. cp.kill()), nie użyjemy wersji promisowej,
// bo promis nie zwraca obiektu ChildProcess.


// 2. Exec nie posiada wersji promisowej, używamy promisify z 'util':
const { promisify } = require('util'); 
const exec = promisify(require('child_process').exec); 

// dłuższa wersja:
const {exec: execOriginal} = require('child_process');
const execPromisified = promisify(execOriginal);


// 3. Exec w wersji promisowej może używać async/await lub .then
// Promis zwraca jeden obiekt z stdout i stderr (error obsługujemy przez catch)

// Wersja .then:
exec('dir')
.then(data => {
    console.log(data.stdout); 
});

// Wersja .then z destrukturyzacją:
exec('dir')
.then(({stdout, stderr}) => { 
    console.log(stdout); 
});

// Wersja async/await
(async () => {
    const data = await exec('ping 8.8.8.8');
    console.log(data.stdout)
})();

// Wersja async/await z destrukturyzacją + try/catch
(async () => {
    try {
        const {stdout} = await exec('ping 8.8.8.8');
        console.log(stdout);
    } catch(e) {
        console.error('Oh no!', e.stdout) 
    }
})();

// w samym błędzie również mamy dostęp do stdout/stderr


// 5. Przekazywanie parametrów:
// Wszystkie parametry ze spacjami w "" i escapowane
const argument = `${myVar.replace(/"/g, '\\"')}"`;
exec(`git clone ${argument}`);


// NIGDY nie wolno wprost podawać danych od użytkownika:
(async () => {
    try {
        const ip = process.argv[2];
        const {stdout} = await exec(`ping ${ip}`); // NIE WOLNO TAK!
        console.log(stdout);
    } catch(e) {
        console.error('Oh no!', e.stdout);
    }
})();

// Przykłady niebezpieczne:
// node index.js "1.1.1.1 && mkdir Wirus"
// node index.js "1.1.1.1 && format C:"


// 6. Bezpieczeństwo parametrów – whitelist i safeResolve
const ip = process.argv[2];
const safeIp = ip.replace(/[^0-9.]+/g, '');
console.log(safeIp);


// 8. Testowanie opcji exec:
// a) env - zmienne środowiskowe
await exec('node test.js', {
    env: {
        NODE_ENV: 'development', 
    },
});

// b) cwd - zmiana folderu roboczego
await exec('mkdir testowy', {
    cwd: 'C:\\'
});

// c) timeout - maksymalny czas wykonania
await exec('npm i', {
    timeout: 1000 * 60 * 60,
});


// 10. Zadanie: uruchamianie Paint lub Kalkulatora
const {promisify: p2} = require('util');
const exec2 = p2(require('child_process').exec);

(async () =>{
    try{
        const proces = process.argv[2];
        if (proces === 'Kalkulator') {
            await exec2('calc.exe');
        } else if (proces === 'Paint') {
            await exec2('mspaint.exe');
        } else {
            console.log('Error.')
        }
    } catch(e) {
        console.log('Błąd!', e)
    }
})();

// Paint – program okienkowy, nasz skrypt czeka na jego zamknięcie
// Calc – UWP, nasz skrypt od razu się kończy po uruchomieniu


// 11. Zadanie 2: wykonanie `dir` w podanej ścieżce
const {resolve} = require('path');
const exec3 = promisify(require('child_process').exec);

try {
    (async ()=>{
        const userPath = resolve(process.argv[2]); 
        const {stdout} = await exec3('dir', {
            cwd: userPath,
        });
        console.log(`Path: ${userPath}`, stdout);
    })();
} catch(e) {
    console.log('Error!', e.message)
}
