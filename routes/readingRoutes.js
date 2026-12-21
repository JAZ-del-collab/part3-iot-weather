
const express = require("express");
const router = express.Router();

const Reading = require("../models/Reading");
const fetchWeather = require("../utils/fetchWeather");

router.post("/fetch-now", async (req, res) => {
    try {
        const latestReading = await Reading.findOne().sort({ timestamp: -1 });

        if (
            latestReading &&
            Date.now() - new Date(latestReading.timestamp).getTime() < 15 * 60 * 1000
        ) {
            return res.status(200).json(latestReading);
        }

        try {
            const data = await fetchWeather();
            const reading = new Reading(data);
            await reading.save();

            return res.status(201).json(reading);

        } catch (error) {
            console.error("Weather fetch failed:", error.message);

            if (latestReading) {
                console.log("Returning last saved weather reading.");
                return res.status(200).json(latestReading);
            }

            return res.status(503).json({
                error: "Weather service temporarily unavailable. No saved reading exists yet."
            });
        }

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
});

router.get("/current", async (req, res) => {
    try {
        const reading = await Reading.findOne().sort({ timestamp: -1 });
        res.json(reading);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/last24", async (req, res) => {
    try {
        const last24Hours = new Date(Date.now() - 24 * 60 * 60 * 1000);

        const readings = await Reading.find({
            timestamp: { $gte: last24Hours }
        }).sort({ timestamp: -1 });

        res.json(readings);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/", async (req, res) => {
    try {
        const readings = await Reading.find().sort({ timestamp: -1 });
        res.json(readings);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const reading = await Reading.findByIdAndDelete(req.params.id);

        if (!reading) {
            return res.status(404).json({ error: "Reading not found" });
        }

        res.json({ message: "Reading deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
