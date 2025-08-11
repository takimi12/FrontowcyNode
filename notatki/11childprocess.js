const {exec} = require('child_process');
const { stdout, stderr } = require('process');

const cp = exec('dir', {
    env:{
        PATH: 'D:\\',
    }
})

const cp = exec('dir', {
    cwd: 'C:\\',
})

const cp = exec('PING 8.8.8.8.8', {
    timeout:1000,
})

cp.on('close', () => {
    console.log('Finished')
})

cp.kill()


const cp = exec('dir');


cp.stdout('data', data=>{
    console.log(data)
})

cp.stderr.on('data',data => {
    console.log('Error', data)
})

cp.on('close', ()=> {
    console.log('Finished')
})



exec('dir', (error, stdout, stderr)=>{
    if(error){
        console.error('oH, NO!', error)
    } else if(stderr) {
        console.log('Error in app!', stderr)
    } else {
        console.log('Program has finished!', stdout)
    }
})