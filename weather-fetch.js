const API_KEY = '1aa3b3a2a30479c44d2b14e77bed9a07';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

async function getWeather(city) {
    try {
        const url = `${BASE_URL}/weather?q=${city},tn&appid=${API_KEY}`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        console.log('Donnees recues:', data);
        
        return data;
        
    } catch (error) {
        console.error('Erreur:', error);
    }
}

getWeather('Sousse');