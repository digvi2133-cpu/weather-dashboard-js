const API_KEY = "YOUR_API_KEY";

// ===============================
// DOM Elements
// ===============================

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
const pressure = document.getElementById("pressure");
const weatherIcon = document.getElementById("weatherIcon");

// ===============================
// Event Listeners
// ===============================

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    getWeather(city);

});

cityInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {
        searchBtn.click();
    }

});

// ===============================
// Fetch Weather
// ===============================

async function getWeather(city) {

    loading.classList.remove("hidden");
    weatherCard.classList.add("hidden");
    error.classList.add("hidden");

    try {

        const url =
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        saveCity(data.name);

        displayRecentSearches();

        displayWeather(data);

    }

    catch (err) {

        console.log(err);

        error.classList.remove("hidden");

    }

    finally {

        loading.classList.add("hidden");

    }

}

// ===============================
// Display Weather
// ===============================

function displayWeather(data) {

    cityName.textContent = `${data.name}, ${data.sys.country}`;

    temperature.textContent =
        `${Math.round(data.main.temp)}°C`;

    condition.textContent =
        data.weather[0].main;

    humidity.textContent =
        `${data.main.humidity}%`;

    windSpeed.textContent =
        `${data.wind.speed} m/s`;

    feelsLike.textContent =
        `${Math.round(data.main.feels_like)}°C`;

    pressure.textContent =
        `${data.main.pressure} hPa`;

    const icon = data.weather[0].icon;

    weatherIcon.src =
        `https://openweathermap.org/img/wn/${icon}@2x.png`;

    weatherIcon.alt =
        data.weather[0].description;

    const today = new Date();

    dateTime.textContent =
        today.toLocaleString();

    weatherCard.classList.remove("hidden");

}

// ===============================
// Save Recent Searches
// ===============================

function saveCity(city) {

    let cities =
        JSON.parse(localStorage.getItem("cities")) || [];

    cities = cities.filter(item => item !== city);

    cities.unshift(city);

    if (cities.length > 5) {
        cities.pop();
    }

    localStorage.setItem(
        "cities",
        JSON.stringify(cities)
    );

}

// ===============================
// Display Recent Searches
// ===============================

function displayRecentSearches() {

    const list = document.getElementById("recentList");

    if (!list) return;

    list.innerHTML = "";

    const cities =
        JSON.parse(localStorage.getItem("cities")) || [];

    cities.forEach(city => {

        const li = document.createElement("li");

        li.textContent = city;

        li.style.cursor = "pointer";
        li.style.margin = "8px 0";

        li.addEventListener("click", () => {

            cityInput.value = city;

            getWeather(city);

        });

        list.appendChild(li);

    });

}

// ===============================
// Load Recent Searches
// ===============================

window.onload = () => {

    displayRecentSearches();

};