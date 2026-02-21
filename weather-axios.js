const axios = require('axios');

const API_KEY = '1aa3b3a2a30479c44d2b14e77bed9a07';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

async function getWeatherWithAxios() {
    try {
        console.log('Requete avec Axios');
        
        const response = await axios.get(BASE_URL, {
            params: {
                q: 'Sousse,tn',
                appid: API_KEY,
                units: 'metric',
                lang: 'fr'
            }
        });
        
        const data = response.data;
        
        console.log('STATUT:', response.status, response.statusText);
        console.log('Description:', data.weather[0].description);
        console.log('Temperature:', data.main.temp, '°C');
        console.log('Humidite:', data.main.humidity, '%');
        console.log('Vent:', data.wind.speed, 'm/s');
        
        console.log('\nCOMPARAISON FETCH vs AXIOS:');
        console.log('Fetch: response.json() necessaire');
        console.log('Axios: response.data directement disponible');
        
    } catch (error) {
        if (error.response) {
            console.log('Erreur API:', error.response.data);
            console.log('Statut:', error.response.status);
        } else if (error.request) {
            console.log('Pas de reponse du serveur');
        } else {
            console.log('Erreur:', error.message);
        }
    }
}

getWeatherWithAxios();