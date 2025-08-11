const {watch} = require('chokidar')


watch('.')
.on('all', (event,path) => {
    console.log(event,path)
})