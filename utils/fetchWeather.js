
const axios = require("axios");

let cachedData = null;
let lastFetchTime = 0;

async function fetchWeather() {
    const now = Date.now();

    if (cachedData && now - lastFetchTime < 15 * 60 * 1000) {
        return cachedData;
    }

    try {
        const url = "https://api.open-meteo.com/v1/forecast?latitude=36.75&longitude=3.06&current=temperature_2m,relative_humidity_2m";

        const response = await axios.get(url, {
            timeout: 10000
        });

        cachedData = {
            temperature: response.data.current.temperature_2m,
            humidity: response.data.current.relative_humidity_2m,
            timestamp: new Date()
        };

        lastFetchTime = now;

        return cachedData;

    } catch (error) {
        if (cachedData) {
            console.log("Using cached weather data.");
            return cachedData;
        }

        console.error("Weather API error:", error.message);
        throw error;
    }
}

module.exports = fetchWeather;
exports = fetchWeather;
