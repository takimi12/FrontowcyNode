

// 1. zapis tekstu do folderu
//const {writeFile} = require('fs')

// writeFile('./data/hello.txt', 'hello world', 'utf8', error => {
//     if(!error){
//         console.log('oh no!', error)
//     } else {
//         console.log('File is saved')
//     }
// })

// 2. przepisanie tego na wersje async/await

const {writeFile} = require('fs').promises


(async() => {
    try{
    await writeFile("./data/hello.txt", 'Hello, World!\n',{
        flag:'a',
    })
    console.log('File is saved')
    } catch(error){
        console.log('oh no')
    }
})()