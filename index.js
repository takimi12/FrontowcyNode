const {readFile, writeFile} = require('fs').promises

const [,,fileName, pwd] = process.argv;


(async ()=> {

  const content = await readFile(fileName, 'utf8')
console.log(content)

})