const API_KEY = '1aa3b3a2a30479c44d2b14e77bed9a07';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

async function displaySousseWeather() {
    try {
        const url = `${BASE_URL}/weather?q=Sousse,tn&appid=${API_KEY}`;
        
        console.log('Recuperation des donnees mete');
        
        const response = await fetch(url);
        const data = await response.json();
        
        const description = data.weather[0].description;
        const temperature = data.main.temp;
        const humidity = data.main.humidity;
        
        console.log('METE DE SOUSSE');
        console.log('Description : ' + description);
        console.log('Temperature  : ' + temperature + '°K');
        console.log('Humidite     : ' + humidity + '%');
        
    } catch (error) {
        console.error('Erreur:', error);
    }
}

displaySousseWeather();