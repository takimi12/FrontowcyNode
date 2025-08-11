
// odczytywanie pliku i jego zawartości 

import { readdir,readFile, stat } from 'fs/promises';

async function readFilesAndDirectories() {
    const fileNames = await readdir('./data');

    for(const fileName of fileNames){
        console.log(fileName)

        const fileContent = await readFile(`./data/${fileName}`, 'utf8')
        console.log(fileContent)
    }
}

readFilesAndDirectories();


//////////////////////////////////////////////////////
// //  statystyki
async function readFilesAndDirectories() {

    const fileNames = await readdir('./data');

    for(const fileName of fileNames){
        console.log(fileName)

        const fileContent = await stat(`./${fileName}`, 'utf8')
        console.log(fileStat.isFile())
    }
}

async function readFilesAndDirectories() {

    const fileNames = await readdir('.');

    for(const fileName of fileNames){
        console.log(fileName)

        const fileContent = await stat(`./${fileName}`, 'utf8')
        console.log(fileStat.isFile())
    }
}


async function readFilesAndDirectories() {

    const fileNames = await readdir('.',{
        withFileTypes:true,
    });

    for(const fileName of fileNames){
        console.log(fileName)

        const fileStat = await stat(`./${fileName}`)
        console.log(fileStat.isFile())
    }
}
////////////////////////////////

import {access} from 'fs/promises';
import {W_OK} from "fs/promises"
import {R_OK} from "fs/promises"


const FILE_NAME = './data/hello-world.txt'


(async () => {
 
    try{
        await access(FILE_NAME, W_OK)
    }catch(error){
        console.log('File is not valid!')
    }
})();

///////////////////////////////////
import {readFile} from 'fs/promises';



const FILE_NAME1 = './data/hello-world.txt'


(async () => {

    try{
    const result = await readFile(FILE_NAME, 'utf-8')
    console.log(result)

    } catch(error){
        if(error.code === 'ENOENT'){
            console.log(error.code)
        } else {
            console.log('Unkown error!', error)
        }

    }
})();