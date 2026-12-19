
const express = require("express");
const mongoose = require("mongoose");
const axios = require("axios");

const readingRoutes = require("./routes/readingRoutes");
const Reading = require("./models/Reading");
const fetchWeather = require("./utils/fetchWeather");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

app.use("/api/readings", readingRoutes);

async function fetchAndStore() {
    try {
        const data = await fetchWeather();
        const reading = new Reading(data);
        await reading.save();
        console.log("New weather reading saved:", reading);
    } catch (error) {
        console.error("Automatic collection error:", error.message);
    }
}

mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/WeatherDB")
    .then(() => {
        console.log("Connected to MongoDB");

        setInterval(fetchAndStore, 60 * 60 * 1000);

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch(error => {
        console.error("MongoDB connection error:", error.message);
    });
