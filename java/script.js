var APIKey = "94d6a8f6aa9596a180780afd9ea5fe23";
var cityInput   = document.querySelector("#cityInput");
var searchBtn   = document.querySelector("#searchBtn");
var loadingText = document.querySelector("#loadingText");
var errorMsg    = document.querySelector("#errorMsg");
var weatherCard = document.querySelector("#weatherCard");
var temperature = document.querySelector("#temperature");
var cityName    = document.querySelector("#cityName");
var weatherDesc = document.querySelector("#weatherDesc");
var humidity    = document.querySelector("#humidity");
var windSpeed   = document.querySelector("#windSpeed");
var weatherIcon = document.querySelector("#weatherIcon");

function clearResult() {
    errorMsg.style.display = "none";
    weatherCard.style.display = "none";
}

function showLoading() {
    loadingText.style.display = "block";
}

function hideLoading() {
    loadingText.style.display = "none";
}

async function getWeather(city) {
    if (city === "") {
        clearResult();
        errorMsg.textContent = "Please enter a city name.";
        errorMsg.style.display = "block";
        return;
    }
    clearResult();
    showLoading();

var url ="https://api.openweathermap.org/data/2.5/weather?q="+city+"&units=metric&appid="+APIKey; 

    var response = await fetch(url);
    var data = await response.json();

    hideLoading();

    if (!data.message) {
        temperature.textContent = Math.round(data.main.temp) + "°C";
        cityName.textContent    = data.name + ", " + data.sys.country;
        weatherDesc.textContent = data.weather[0].description;
        humidity.textContent    = data.main.humidity + "%";
        windSpeed.textContent   = data.wind.speed + " m/s";

        var iconCode = data.weather[0].icon;
        var iconUrl  = "https://openweathermap.org/img/wn/" + iconCode + "@2x.png";
        weatherIcon.innerHTML   = '<img src="' + iconUrl + '" alt="Weather icon">';

        weatherCard.style.display = "block";
    } else {
        errorMsg.textContent = data.message;
        errorMsg.style.display = "block";
    }
}

searchBtn.addEventListener("click", function () {
    var city = cityInput.value;
    getWeather(city);
});

cityInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        var city = cityInput.value;
        getWeather(city);
    }
});
