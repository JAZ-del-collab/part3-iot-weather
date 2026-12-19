
const express = require("express");
const router = express.Router();

const Reading = require("../models/Reading");
const fetchWeather = require("../utils/fetchWeather");

router.post("/fetch-now", async (req, res) => {
    try {
        const data = await fetchWeather();

        const reading = new Reading(data);

        await reading.save();

        res.status(201).json(reading);
    } catch (error) {
        res.status(500).json({ error: error.message });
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
