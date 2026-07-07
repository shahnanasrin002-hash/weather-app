const apiKey = "your real api key"; 
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            alert("City not found!");
            return;
        }

        // Update HTML
        document.getElementById("cityName").textContent = data.name;
        document.getElementById("temperature").textContent =
            Math.round(data.main.temp) + "°C";
        document.getElementById("condition").textContent =
            data.weather[0].description;
        document.getElementById("humidity").textContent =
            data.main.humidity + "%";
        document.getElementById("wind").textContent =
            data.wind.speed + " km/h";
        document.getElementById("feelsLike").textContent =
            Math.round(data.main.feels_like) + "°C";

    } catch (error) {
        console.log(error);
        alert("Something went wrong!");
    }
}