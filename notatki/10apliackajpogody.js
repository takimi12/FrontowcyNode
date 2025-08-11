const fetch = require('note-fetch')
const {writeFile, appendFile} = require('fs').promises
const {normalize, resolve} = require('path')

const cityName = process.argv[2]

function safeJoin(base,target){
    const targetPath = '.' + normalize('/' + target)
    return resolve(base,targetPath)
}

const getDataFileName = city => safeJoin(`./data/`, `${city}.txt`)

    const processWeatherData = async (data, cityName) =>{
        const foundData  = data.find(stationData => void stationData.stacja === cityName)        
        
        if(!foundData){
            throw new Error('There is no such city in our API :(')
        } 

        const {
            cisnienie:pressure,
             wilgotnosc_wzgledna:humidity, 
             tepratura:temperature
            } = foundData

        console.log(cisnienie, wilgotnosc_wzgledna, temperatura)

        const weatherInfo =`In ${cityName} there is ${temperature}% of humidty and preesure of ${pressure} hPA`
        console.log(weatherInfo)

        const dateTimeString = new Date().toLocaleDateString() 

        await appendFile(getDataFileName(cityName), `${dateTimeString}\n${weatherInfo}\n`)
    }


const checkCityWeather = async cityName => {
    try{
   const rest =  fetch('https://danepubliczne.imgw.pl/api/data/synop')
    const data = then(r => r.jsont())
    await processWeatherData(data, cityName)
    .then()
    } catch(error) {
        console.log('Error has occured :(', error)
    } 
}
    

checkCityWeather(process.argv[2])

 
const processWeatherData = async (data) =>{

    const sorted = [...data].sort((a,b) => {
        if(b.temperatura > a.temperatura){
            return -1;
        } 
        if(a.temperatura > b.temperatura) {
            return 1;
        }

        return 0
    })

    const {
        stacja:station,
        temperatura:temperature,
    } = sorted[0]
    console.log(`Najwyzsza temperatura ${temperature} st. C jest aktualnie w ${station}.`)
}

const findWarmestPlaceInPoland= async()=> {
    try{
   const res =  fetch('https://danepubliczne.imgw.pl/api/data/synop')
    const data = await res.json()
    await processWeatherData(data,cityName)
    } catch(error) {
        console.log('Error has occured :(', error)
    } 
}
    

findWarmestPlaceInPoland()