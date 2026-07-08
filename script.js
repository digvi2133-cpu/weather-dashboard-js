// ==============================
// DOM Elements
// ==============================

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

const cityName = document.getElementById("cityName");
const dateTime = document.getElementById("dateTime");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const feelsLike = document.getElementById("feelsLike");
const country = document.getElementById("country");
const weatherIcon = document.getElementById("weatherIcon");

// ==============================
// Weather Code Icons
// ==============================

const weatherIcons = {
    0: "☀️",
    1: "🌤️",
    2: "⛅",
    3: "☁️",
    45: "🌫️",
    48: "🌫️",
    51: "🌦️",
    53: "🌦️",
    55: "🌧️",
    61: "🌧️",
    63: "🌧️",
    65: "🌧️",
    71: "❄️",
    73: "❄️",
    75: "❄️",
    80: "🌦️",
    81: "🌧️",
    82: "⛈️",
    95: "⛈️"
};

// ==============================
// Search Button
// ==============================

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city.");
        return;
    }

    getWeather(city);

});

// Press Enter

cityInput.addEventListener("keypress", (event) => {

    if(event.key==="Enter"){
        searchBtn.click();
    }

});

// ==============================
// Fetch Weather
// ==============================

async function getWeather(city){

    loading.classList.remove("hidden");
    weatherCard.classList.add("hidden");
    error.classList.add("hidden");

    try{

        // Geocoding API

        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        const geoData = await geoResponse.json();

        if(!geoData.results){

            throw new Error("City not found");

        }

        const place = geoData.results[0];

        const latitude = place.latitude;
        const longitude = place.longitude;

        // Weather API

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`
        );

        const weatherData = await weatherResponse.json();

        displayWeather(place,weatherData);

        saveCity(place.name);

        displayRecentSearches();

    }

    catch(err){

        console.log(err);

        error.classList.remove("hidden");

    }

    finally{

        loading.classList.add("hidden");

    }

}
// ==============================
// Display Weather
// ==============================

function displayWeather(place, weatherData) {

    const current = weatherData.current;

    cityName.textContent = place.name;

    country.textContent = place.country || "N/A";

    temperature.textContent = `${current.temperature_2m}°C`;

    humidity.textContent = `${current.relative_humidity_2m}%`;

    windSpeed.textContent = `${current.wind_speed_10m} km/h`;

    feelsLike.textContent = `${current.apparent_temperature}°C`;

    condition.textContent = getWeatherCondition(current.weather_code);

    dateTime.textContent = new Date().toLocaleString();

    // Emoji as weather icon
    weatherIcon.style.display = "none";

    let icon = document.getElementById("weatherEmoji");

    if (!icon) {
        icon = document.createElement("h1");
        icon.id = "weatherEmoji";
        icon.style.fontSize = "70px";
        icon.style.margin = "10px 0";
        weatherIcon.parentElement.appendChild(icon);
    }

    icon.textContent = weatherIcons[current.weather_code] || "🌍";

    weatherCard.classList.remove("hidden");
}

// ==============================
// Weather Condition Text
// ==============================

function getWeatherCondition(code) {

    switch (code) {

        case 0:
            return "Clear Sky";

        case 1:
        case 2:
        case 3:
            return "Partly Cloudy";

        case 45:
        case 48:
            return "Fog";

        case 51:
        case 53:
        case 55:
            return "Drizzle";

        case 61:
        case 63:
        case 65:
            return "Rain";

        case 71:
        case 73:
        case 75:
            return "Snow";

        case 80:
        case 81:
        case 82:
            return "Rain Showers";

        case 95:
            return "Thunderstorm";

        default:
            return "Unknown";
    }

}

// ==============================
// Local Storage
// ==============================

function saveCity(city) {

    let cities = JSON.parse(localStorage.getItem("cities")) || [];

    cities = cities.filter(item => item !== city);

    cities.unshift(city);

    if (cities.length > 5) {
        cities.pop();
    }

    localStorage.setItem("cities", JSON.stringify(cities));

}

// ==============================
// Recent Searches
// ==============================

function displayRecentSearches() {

    const list = document.getElementById("recentList");

    list.innerHTML = "";

    const cities = JSON.parse(localStorage.getItem("cities")) || [];

    cities.forEach(city => {

        const li = document.createElement("li");

        li.textContent = city;

        li.addEventListener("click", () => {

            cityInput.value = city;

            getWeather(city);

        });

        list.appendChild(li);

    });

}

// ==============================
// Load Saved Cities
// ==============================

window.onload = () => {

    displayRecentSearches();

};