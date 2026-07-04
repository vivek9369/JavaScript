const apiKey = "b0bfd70895e6d61ae301471d281e722b";

const input = document.querySelector(".search input");
const button = document.querySelector("#btn");
const city = document.querySelector("#city");
const temp = document.querySelector("#temp");
const humidity = document.querySelector("#dh");
const wind = document.querySelector("#dw");
const weatherIcon = document.querySelector(".w1 img");

async function checkWeather(cityName) {

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            alert("City not found");
            return;
        }

        const data = await response.json();

        console.log(data);

        city.innerHTML = data.name;
        temp.innerHTML = Math.round(data.main.temp) + "°C";
        humidity.innerHTML = data.main.humidity + "%";
        wind.innerHTML = data.wind.speed + " km/h";

        const weather = data.weather[0].main;

        if (weather === "Clear") {
            weatherIcon.src = "clear.svg";
        } else if (weather === "Clouds") {
            weatherIcon.src = "clouds.svg";
        } else if (weather === "Rain") {
            weatherIcon.src = "rain.svg";
        } else if (weather === "Drizzle") {
            weatherIcon.src = "drizzle.svg";
        } else if (weather === "Mist") {
            weatherIcon.src = "mist.svg";
        } else if (weather === "Snow") {
            weatherIcon.src = "snow.svg";
        } else if (weather === "Thunderstorm") {
            weatherIcon.src = "thunderstorm.svg";
        } else {
            weatherIcon.src = "clear.svg";
        }

    } catch (error) {

        console.log(error);
        alert("Something went wrong!");

    }
}

button.addEventListener("click", () => {

    let cityName = input.value.trim();

    if (cityName === "") {
        alert("Please enter a city name.");
        return;
    }

    checkWeather(cityName);

});

input.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {
        button.click();
    }

});

checkWeather("Delhi");