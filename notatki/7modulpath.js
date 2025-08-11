import {rm} from 'fs/promises'


(async() => {
    const subDir = process.argv[2]

    const files = await readdir('./' + subDir)

})()

const {} = require('path')


console.log(__dirname)


const {} = require('path')


console.log(__filename)

///////
const {basename} = require('path')

const myDirPath = 'C:\\'

console.log(basename(__filename))

///////////


const {join} = require('path');

const fullPath = join(__dirname, process.argv[2])

///////////


const {basename, dirname} = require('path')


const userPath = process.argv[2]


console.log('dirname', dirname(__dirname))
console.log('basename', basename(__dirname))

/**
* __filename = C:\Users\JakubKrol\Desktop\Testy uno\MegaKurs\index.js
* __dirname = C:\Users\JakubKrol\Desktop\Testy uno\MegaKurs\
*dirname(__dirname) = C:\Users\JakubKrol\Desktop\TESTY yno
*/

///////////////////////////////
const {basename, dirname,extname} = require('path')


const userPath = process.argv[2]


console.log('dirname', dirname(__dirname))
console.log('basename', basename(__dirname))
console.log('extname', extname(__dirname))
////////////////////////////////

const {normalize, join} = require('path');

const userPath = join(__dirname, process.argb[2])


console.log(userPath)
/////////////////////////////////

const {normalize, join, resolve} = require('path')

function safeJoin(base, target){
    const targetPath = '.' + normalize('/' + target)

    return resolve(base,targetPath)
}

const userPath = normalize(join(__dirname, process.argw[2]))

console.log(userPath)