// skrót fs jest stały, wynika z dokumentacj nodowej
const { error } = require('console')
const {readFile} = require('fs')

// promisify pozwala obudować promisami, dzięki czemu mozemy korzystac ze skladni promisowej
const {promisify} = require('util')



//zwroci wersje funkcji, ktora bedzie przerobiona na promisy
const readFilePromised = promisify(readFile)





// sposob 1

// plik, sposob kododwania, funkcja zwrotna
readFile('./index.js', 'utf8', (err,data) => {
 if(error === null) {
    console.log(data)
 } else {
    console.log('Oh no!', error)
 }
})


// sposob 2

readFilePromised('./index.js', 'utf8')
.then(data => {
    console.log(data)
})
.catch(error => {
    console.log('Oh no', error)
})



// jaka jest roznica pomiedzy sposobem 1 i sposobem2



// sposob 3
// zamiana promisa na async/await


(async () => {
try {
    const data = await readFilePromised('./index123.js', 'utf8')
    console.log(data)
} catch (err){
    console.log('oh no', err)
}

})()

/// mozna to zrobic 


(async () => {
    try {
        const data = await promisify(readFile)('./index123.js', 'utf8')
        console.log(data)
    } catch (err){
        console.log('oh no', err)
    }
    
    })()


/// są super nowoczesne api, które posiadają nowoczesną wersje promisową
const {readFile} = require('fs').promises


(async () => {
    try {
        const data = await readFile('./index123.js', 'utf8')
        console.log(data)
    } catch (err){
        console.log('oh no', err)
    }
    
    })()