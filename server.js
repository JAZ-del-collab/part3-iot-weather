
router.post("/fetch-now", async (req, res) => {
    try {
        const data = await fetchWeather();

        const reading = new Reading({
            temperature: data.temperature,
            humidity: data.humidity,
            timestamp: new Date()
        });

        await reading.save();

        res.status(201).json(reading);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
