const API_KEY = '1aa3b3a2a30479c44d2b14e77bed9a07';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

async function getWeatherEnhanced() {
    try {
        const url = `${BASE_URL}/weather?q=Sousse,tn&appid=${API_KEY}&units=metric&lang=fr`;
        
        console.log('URL avec parametres:', url);
        console.log('');
        
        const response = await fetch(url);
        const data = await response.json();
        
        const description = data.weather[0].description;
        const temperature = data.main.temp;
        const feelsLike = data.main.feels_like;
        const humidity = data.main.humidity;
        const pressure = data.main.pressure;
        const windSpeed = data.wind.speed;
        
        console.log('METE DE SOUSSE');
        console.log('Description : ' + description);
        console.log('Temperature  : ' + temperature + '°C');
        console.log('Ressenti     : ' + feelsLike + '°C');
        console.log('Humidite     : ' + humidity + '%');
        console.log('Pression     : ' + pressure + ' hPa');
        console.log('Vent         : ' + windSpeed + ' m/s');
        
    } catch (error) {
        console.error('Erreur:', error);
    }
}

getWeatherEnhanced();