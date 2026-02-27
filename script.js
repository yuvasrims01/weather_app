
const apiKey = "694131f2fdeec521712d593c318dea8a";
const cityInput = document.getElementById("cityInput");
const loading = document.getElementById("loading");
const weatherCard = document.getElementById("weatherCard");
function showLoading() {
    loading.style.display = "block";
    weatherCard.style.display = "none";
}

function hideLoading() {
    loading.style.display = "none";
}
function fetchWeather(url) {
    showLoading();

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod !== 200) {
                alert("City not found ❌");
                hideLoading();
                return;
            }

            displayWeather(data);
        })
        .catch(error => {
            alert("Network error");
            hideLoading();
        });
}
function getWeatherByCity() {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    fetchWeather(url);
}
function getWeatherByLocation() {
    if (!navigator.geolocation) {
        alert("Geolocation not supported");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        position => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            const url =
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

            fetchWeather(url);
        },
        () => {
            alert("Location access denied");
        }
    );
}
function displayWeather(data) {
    // City name
    document.getElementById("cityName").innerText = data.name;

    // Temperature
    document.getElementById("temperature").innerText =
        `🌡 ${data.main.temp} °C`;

    // Weather description
    document.getElementById("description").innerText =
        data.weather[0].description;

    // Weather icon
    document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    // Extra details
    document.getElementById("feelsLike").innerText =
        `Feels like: ${data.main.feels_like} °C`;

    document.getElementById("humidity").innerText =
        `Humidity: ${data.main.humidity}%`;

    document.getElementById("wind").innerText =
        `Wind speed: ${data.wind.speed} m/s`;

    document.getElementById("sunrise").innerText =
        `Sunrise: ${new Date(data.sys.sunrise * 1000).toLocaleTimeString()}`;

    document.getElementById("sunset").innerText =
        `Sunset: ${new Date(data.sys.sunset * 1000).toLocaleTimeString()}`;

    // Show weather card
    hideLoading();
    weatherCard.style.display = "block";
}



