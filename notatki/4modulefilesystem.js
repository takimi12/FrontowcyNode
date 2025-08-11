

// 1. zapis tekstu do folderu
//const {writeFile} = require('fs')

// writeFile('./data/hello.txt', 'hello world', 'utf8', error => {
//     if(!error){
//         console.log('oh no!', error)
//     } else {
//         console.log('File is saved')
//     }
// })

// 2. przepisanie tego na wersje async/await ---- ale to nie dziala

// const {writeFile} = require('fs').promises


// (async() => {
//     try{
//     await writeFile("./data/hello.txt", 'Hello, World!',{
//         flag:'a',
//     })
//     console.log('File is saved')
//     } catch(error){
//         console.log('oh no')
//     }
// })()


/// 3. zmiana proponowana przeez chat gpt + do tego dodanie "type":"module" - w package.json

// import { writeFile } from 'fs/promises';

// try {
//   await writeFile('./data/hello.txt', 'Hello, World!\n', { flag: 'a' });
//   console.log('File is saved');
// } catch (err) {
//   console.error('oh no', err);
// }



///// 4. odczyt i zapis pliku pomnozony przez 2 import { writeFile } from 'fs/promises';



/// wersja z kursu

// import { writeFile, readFile } from 'fs/promises';

// const FILE_NAME = "./data/hello.txt";

// (async () => {
//   try {
//     const numberFromFile = Number(await readFile(FILE_NAME, 'utf8'));
//     await writeFile(FILE_NAME, String(numberFromFile * 2), { encoding: 'utf8' });
//     console.log('File is saved');
//   } catch (err) {
//     console.error('oh no', err);
//   }
// })();

/// poprawka bo to wyzej nie dzi

// import { writeFile, readFile, appendFile } from 'fs/promises';

// const FILE_NAME = "./data/hello.txt";

// (async () => {
//   try {
//     const numberFromFile = Number(await readFile(FILE_NAME, 'utf8'));
//     await appendFile(FILE_NAME, String(`\n${numberFromFile * 2}`), { encoding: 'utf8' });
//     console.log('File is saved');
//   } catch (err) {
//     console.error('oh no', err);
//   }
// })();


///// wersja z callbackami


import { writeFile, readFile, appendFile } from 'fs';

    const FILE_NAME = "./data/hello.txt";

    readFile(FILE_NAME,'utf8',(error,data) =>{
        if(error) {
            console.log('Oh no', error)
        } else {
            const numberFromFile = Number(data)
            appendFile(FILE_NAME, `\n${numberFromFile * 2}`, 'utf8', error => {
                if(error) {
                    console.log('Oh no', error)
                } else {
                    console.log('File is saved')
                }
            })
        }
    })

