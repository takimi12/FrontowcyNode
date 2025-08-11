const fetch = require('note-fetch')



const cityName = process.argv[2]

// 1.


const processWeatherData = data =>{
    data.find(stationData => {        
        if (stationData.stacja === cityName){
            return true;        
        } else {
            return false;
        }
    })}

//2. to samo co w 1 
    const processWeatherData = data =>{
        const foundData  = data.find(stationData => stationData.stacja === cityName)        
    }

    3.

        const processWeatherData = data =>{
        const foundData  = data.find(stationData => stationData.stacja === cityName)        
        
        if(foundData){
            console.log('Takiego miasta nasze API nie przewidziało :(')
            return;
        } 

    }


    //4.

    const processWeatherData = data =>{
        const foundData  = data.find(stationData => void stationData.stacja === cityName)        
        
        if(!foundData){
            console.log('Takiego miasta nasze API nie przewidziało :(')
            return;
        } 

        const {
            cisnienie:pressure,
             wilgotnosc_wzgledna:humidity, 
             tepratura:temperature
            } = foundData

        console.log(cisnienie, wilgotnosc_wzgledna, temperatura)

        const weatherInfo =`In ${cityName} there is ${temperature}% of humidty and preesure of ${pressure} hPA`
        console.log(weatherInfo)
    }


    

fetch('https://danepubliczne.imgw.pl/api/data/synop')
.then(r => r.jsont())
.then(processWeatherData)