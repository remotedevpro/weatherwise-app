// ======================================
// WEATHERWISE APP
// Using:
// fetch()
// .then()
// .then()
// .catch()
// ======================================

// API KEY
const API_KEY = "6b5b5f1610364f2888d141241260907";

// DOM REFERENCES
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const loadingSpinner =
document.getElementById("loadingSpinner");

const errorMessage =
document.getElementById("errorMessage");

const cityName =
document.getElementById("cityName");

const countryName =
document.getElementById("countryName");

const weatherCondition =
document.getElementById("weatherCondition");

const temperature =
document.getElementById("temperature");

const feelsLike =
document.getElementById("feelsLike");

const humidity =
document.getElementById("humidity");

const windSpeed =
document.getElementById("windSpeed");

const pressure =
document.getElementById("pressure");

const visibility =
document.getElementById("visibility");

const weatherIcon =
document.getElementById("weatherIcon");

const currentDateTime =
document.getElementById("currentDateTime");

const historyContainer =
document.getElementById("historyContainer");

const clearHistoryBtn =
document.getElementById("clearHistoryBtn");

// ======================================
// SEARCH BUTTON EVENT
// ======================================

searchBtn.addEventListener(
    "click",
    getWeather
);

// ENTER KEY SUPPORT

cityInput.addEventListener(
    "keypress",
    function(event) {

        if(event.key === "Enter") {

            getWeather();

        }

    }
);

// ======================================
// FETCH WEATHER
// ======================================

function getWeather() {

    const city = cityInput.value.trim();

    if(city === "") {

        showError(
            "Please enter a city name."
        );

        return;
    }

    loadingSpinner.classList.remove("d-none");

    errorMessage.classList.add("d-none");

    const url =
`https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`;

  fetch(url)

        .then(response => {

            if(!response.ok) {

                throw new Error(
                    "City not found"
                );

            }

            return response.json();

        })

        .then(data => {

            displayWeather(data);

            saveHistory(city);

        })

        .catch(error => {

            showError(error.message);

        })

        .finally(() => {

            loadingSpinner.classList.add(
                "d-none"
            );

        });

}

// ======================================
// DISPLAY WEATHER
// ======================================

function displayWeather(data) {
console.log(data);

    cityName.textContent =
        data.location.name;

    countryName.textContent =
        data.location.country;

    weatherCondition.textContent =
        data.current.condition.text;

    temperature.textContent =
        data.current.temp_c + " °C";

    feelsLike.textContent =
        data.current.feelslike_c + " °C";

    humidity.textContent =
        data.current.humidity + "%";

    windSpeed.textContent =
        data.current.wind_kph + " km/h";

    pressure.textContent =
        data.current.pressure_mb + " mb";

    visibility.textContent =
        data.current.vis_km + " km";

    weatherIcon.src =
        data.current.condition.icon;

    currentDateTime.textContent =
        data.location.localtime;

}



// ======================================
// ERROR HANDLER
// ======================================

function showError(message) {

    errorMessage.textContent =
        message;

    errorMessage.classList.remove(
        "d-none"
    );

}

// ======================================
// LOCAL STORAGE
// ======================================

function saveHistory(city) {

    let history =
        JSON.parse(
            localStorage.getItem(
                "weatherHistory"
            )
        ) || [];

    if(!history.includes(city)) {

        history.unshift(city);

        history =
        history.slice(0,5);

        localStorage.setItem(
            "weatherHistory",
            JSON.stringify(history)
        );

    }

    renderHistory();

}

// ======================================
// DISPLAY HISTORY
// ======================================

function renderHistory() {

    const history =
        JSON.parse(
            localStorage.getItem(
                "weatherHistory"
            )
        ) || [];

    historyContainer.innerHTML = "";

    history.forEach(city => {

        const btn =
        document.createElement(
            "button"
        );

        btn.className =
        "btn btn-outline-light";

        btn.textContent =
        city;

        btn.addEventListener(
            "click",
            () => {

                cityInput.value =
                city;

                getWeather();

            }
        );

        historyContainer.appendChild(
            btn
        );

    });

}

// ======================================
// CLEAR HISTORY
// ======================================

clearHistoryBtn.addEventListener(
    "click",
    function() {

        localStorage.removeItem(
            "weatherHistory"
        );

        renderHistory();

    }
);

// INITIAL LOAD
renderHistory();