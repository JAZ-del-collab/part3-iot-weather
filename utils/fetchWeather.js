
const axios = require("axios");

let cachedData = null;
let lastFetchTime = 0;

async function fetchWeather() {
    const now = Date.now();

    if (cachedData && now - lastFetchTime < 15 * 60 * 1000) {
        return cachedData;
    }

    try {
        let temperature;
        let humidity;

        try {
            const response = await axios.get(
                "https://api.open-meteo.com/v1/forecast?latitude=36.75&longitude=3.06&current=temperature_2m,relative_humidity_2m",
                { timeout: 10000 }
            );

            temperature = response.data.current.temperature_2m;
            humidity = response.data.current.relative_humidity_2m;

        } catch (error) {
            console.log("Open-Meteo unavailable. Trying backup API.");

            const response = await axios.get(
                "https://wttr.in/36.75,3.06?format=j1",
                { timeout: 15000 }
            );

            temperature = Number(response.data.current_condition[0].temp_C);
            humidity = Number(response.data.current_condition[0].humidity);
        }

        cachedData = {
            temperature,
            humidity,
            timestamp: new Date()
        };

        lastFetchTime = now;

        return cachedData;

    } catch (error) {
        console.error("Weather API error:", error.message);

        if (cachedData) {
            return cachedData;
        }

        throw new Error("Weather services are temporarily unavailable.");
    }
}

module.exports = fetchWeather;
