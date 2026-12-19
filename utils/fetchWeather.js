
const axios = require("axios");

async function fetchWeather() {
    try {
        const url = "https://api.open-meteo.com/v1/forecast?latitude=36.75&longitude=3.06&current=temperature_2m,relative_humidity_2m";

        const response = await axios.get(url);

        return {
            temperature: response.data.current.temperature_2m,
            humidity: response.data.current.relative_humidity_2m,
            timestamp: new Date()
        };

    } catch (error) {
        console.error("Weather API error:", error.message);
        throw error;
    }
}

module.exports = fetchWeather;
