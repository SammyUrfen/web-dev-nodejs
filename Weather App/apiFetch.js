// require('dotenv').config();
// const fetch = require('node-fetch');

const apiKey = "84bf81da7f944d29ad353829251002";
async function getWeather(region) {
    const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${region}&aqi=no`;
    try {
        let response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        let data = await response.json();
        console.log(data.location.name);
        console.log(data.location.localtime)
        console.log(data.current.temp_c);
        console.log(data.current.condition.text);
    } catch (error) {
        console.error('Error fetching weather data:', error);
    }
}

getWeather("Bengaluru");