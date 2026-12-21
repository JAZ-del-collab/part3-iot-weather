
async function loadCurrentWeather() {
    try {
        const response = await fetch("/api/readings/current");
        const data = await response.json();

        if (!data) {
            document.getElementById("temperature").textContent = "-- °C";
            document.getElementById("humidity").textContent = "-- %";
            document.getElementById("timestamp").textContent = "No readings available";
            return;
        }

        document.getElementById("temperature").textContent =
            data.temperature + " °C";

        document.getElementById("humidity").textContent =
            data.humidity + " %";

        document.getElementById("timestamp").textContent =
            "Last update: " + new Date(data.timestamp).toLocaleString();

    } catch (error) {
        console.error("Error loading current weather:", error);
    }
}

async function loadLast24Hours() {
    try {
        const response = await fetch("/api/readings/last24");
        const readings = await response.json();

        const table = document.getElementById("readingsTable");
        table.innerHTML = "";

        readings.forEach(reading => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${reading.temperature}</td>
                <td>${reading.humidity}</td>
                <td>${new Date(reading.timestamp).toLocaleString()}</td>
            `;

            table.appendChild(row);
        });

    } catch (error) {
        console.error("Error loading readings:", error);
    }
}

async function refreshUI() {
    await loadCurrentWeather();
    await loadLast24Hours();
}

document.getElementById("fetchBtn").addEventListener("click", async () => {
    try {
        const response = await fetch("/api/readings/fetch-now", {
            method: "POST"
        });

        const result = await response.text();

        console.log("HTTP Status:", response.status);
        console.log("Server response:", result);

        if (!response.ok) {
            throw new Error(result);
        }

        await refreshUI();

    } catch (error) {
        console.error("Error fetching weather:", error);
        alert("Unable to fetch weather data");
    }
});

refreshUI();
