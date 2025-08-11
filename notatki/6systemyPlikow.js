
const {mkdir} = require('fs').promises

( async() => {

    await mkdir('./megakurs/nodejs/filesystem', {
        recursive:true,
    })

})()


import { mkdir } from 'fs/promises';

(async () => {
    await mkdir('./megakurs/nodejs/filesystem', {
        recursive: true,
    });
})();


import { rename } from 'fs/promises';

(async () => {
    try{
    await rename('./data/hello.txt','./data/xyz2.txt');
    } catch (e) {
        if(e.code === 'ENOENT'){
            console.log('Given file name does not exist', e)
        }
    }
})();


console.log(process.argv)

import {rename} from 'fs/promises'


(async() => {
    const oldFile = process.argv[2]
    const newFile = process.argv[3]
    try{
        await rename(oldFile, newFile)
    } catch(e){
        if(e.code === 'ENOENT'){
            console.log(`${oldFile} does not exist`)
        } else {
            console.log('Unkown error:',e)
        }
    }
})()


import {unlink} from 'fs/promises'


(async() => {
    const oldFile = process.argv[2]
    const newFile = process.argv[3]
    try{
        await unlink(oldFile, newFile)
    } catch(e){
        if(e.code === 'ENOENT'){
            console.log(`${oldFile} does not exist`)
        } else {
            console.log('Unkown error:',e)
        }
    }
})()

import {rm} from 'fs/promises'


(async() => {
    const oldFile = process.argv[2]
    const newFile = process.argv[3]
    try{
        await rm(oldFile, newFile)
    } catch(e){
        if(e.code === 'ENOENT'){
            console.log(`${oldFile} does not exist`)
        } else {
            console.log('Unkown error:',e)
        }
    }
})()