const cityInput = document.getElementById("cityInput");
const getWeatherBtn = document.getElementById("getWeatherBtn");

const errorMessage = document.getElementById("error-message");

const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");

getWeatherBtn.addEventListener("click", getWeather);

async function getWeather() {

    const city = cityInput.value.trim();

    // EMPTY INPUT
    if (city === "") {
        errorMessage.innerText = "Please enter a city name.";
        return;
    }

    // API URL
    const url =
        `https://wttr.in/${city}?format=j1`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        console.log(data);

        // CHECK CITY
        if (!data.current_condition) {
            errorMessage.innerText =
                "City not found. Please try again.";
            return;
        }

        // CLEAR ERROR
        errorMessage.innerText = "";

        // DISPLAY WEATHER
        cityName.innerText = city;

        temperature.innerText =
            data.current_condition[0].temp_C + "°C";

        description.innerText =
            data.current_condition[0].weatherDesc[0].value;

    }

    catch (error) {

        console.log(error);

        errorMessage.innerText =
            "Something went wrong.";
    }
}