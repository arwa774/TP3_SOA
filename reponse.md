# TP3 - Introduction aux APIs RESTful
**Nom :** Arwa Elhadj Mbarek 
**Groupe :** 4Info DS G2
**Date :** 15/02/2026

---

## Fichier 1 : weather-fetch.js

```javascript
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
```

**Description :** Ce fichier utilise fetch pour interroger l'API OpenWeatherMap et affiche les données brutes reçues dans la console.

---

## Fichier 2 : weather-display.js

```javascript
const API_KEY = '1aa3b3a2a30479c44d2b14e77bed9a07';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

async function displaySousseWeather() {
    try {
        const url = `${BASE_URL}/weather?q=Sousse,tn&appid=${API_KEY}`;
        console.log('Recuperation des donnees mete...\n');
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
```

**Description :** Ce fichier extrait et affiche les trois paramètres demandés : la description du temps, la température en Kelvin et l'humidité.

---

## Fichier 3 : weather-enhanced.js

```javascript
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
```

**Description :** Ce fichier ajoute les paramètres units=metric et lang=fr pour obtenir les données en Celsius et en français, avec des informations supplémentaires.

---

## Fichier 4 : weather-axios.js

```javascript
const axios = require('axios');

const API_KEY = '1aa3b3a2a30479c44d2b14e77bed9a07';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

async function getWeatherWithAxios() {
    try {
        console.log('Requete avec Axios...\n');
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
```

**Description :** Ce fichier réimplémente la requête avec la bibliothèque Axios et compare son utilisation avec Fetch.

---

## Fichier 5 : test-apis.js

```javascript
async function testOpenLibrary() {
    console.log('\nOPEN LIBRARY API');
    console.log('════════════════════════════════');
    try {
        const response = await fetch('https://openlibrary.org/search.json?q=harry+potter&limit=3');
        const data = await response.json();
        console.log('Total trouvés: ' + data.numFound);
        data.docs.forEach((book, i) => {
            console.log('\nLivre ' + (i+1) + ':');
            console.log('   Titre: ' + book.title);
            console.log('   Auteur: ' + (book.author_name ? book.author_name.join(', ') : 'Inconnu'));
            console.log('   Année: ' + (book.first_publish_year || 'N/A'));
        });
    } catch (error) {
        console.error('Erreur OpenLibrary:', error.message);
    }
}

async function testRandomUser() {
    console.log('\n\nRANDOMUSER API');
    console.log('════════════════════════════════');
    try {
        const response = await fetch('https://randomuser.me/api/?nat=fr&results=3');
        const data = await response.json();
        data.results.forEach((user, i) => {
            console.log('\nUtilisateur ' + (i+1) + ':');
            console.log('   Nom: ' + user.name.first + ' ' + user.name.last);
            console.log('   Email: ' + user.email);
            console.log('   Ville: ' + user.location.city);
            console.log('   Pays: ' + user.location.country);
        });
    } catch (error) {
        console.error('Erreur RandomUser:', error.message);
    }
}

async function testNASA() {
    console.log('\n\nNASA API');
    console.log('════════════════════════════════');
    try {
        const response = await fetch('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY');
        const data = await response.json();
        console.log('Date: ' + data.date);
        console.log('Titre: ' + data.title);
        console.log('Explication: ' + data.explanation.substring(0, 150) + '...');
        console.log('URL: ' + data.url);
    } catch (error) {
        console.error('Erreur NASA:', error.message);
    }
}

async function runAllTests() {
    console.log('TEST DES APIs RESTful\n');
    await testOpenLibrary();
    await testRandomUser();
    await testNASA();
    console.log('\n\nFIN DES TESTS');
}

runAllTests();
```

**Description :** Ce fichier teste trois APIs publiques différentes pour démontrer la polyvalence des requêtes RESTful sur divers services.

---
