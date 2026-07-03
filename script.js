async function getWeather() {

    const city = document.getElementById("city").value;
    const apiKey = "88c8a6c01ba74d5dbee60210260307";

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("weather").innerHTML = `
            <h2>${data.location.name}, ${data.location.country}</h2>
            <p>🌡️ Temperature: ${data.current.temp_c} °C</p>
            <p>💧 Humidity: ${data.current.humidity}%</p>
            <p>🌬️ Wind Speed: ${data.current.wind_kph} km/h</p>
            <p>☁️ Condition: ${data.current.condition.text}</p>
        `;

    } catch (error) {

        document.getElementById("weather").innerHTML =
        "<p style='color:red;'>City not found!</p>";

    }

}