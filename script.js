const API_KEY = "9286cbceeabf6403fb2be4e60bcabf3a";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const errorBox = document.getElementById("errorBox");
const alertBox = document.getElementById("alertBox");

const currentWeather = document.getElementById("currentWeather");
const forecastSection = document.getElementById("forecastSection");
const forecastCards = document.getElementById("forecastCards");

const cityNameEl = document.getElementById("cityName");
const tempEl = document.getElementById("temp");
const windEl = document.getElementById("wind");
const humidityEl = document.getElementById("humidity");
const conditionEl = document.getElementById("condition");
const weatherIcon = document.getElementById("weatherIcon");

const recentContainer = document.getElementById("recentContainer");
const recentDropdown = document.getElementById("recentDropdown");
const unitToggle = document.getElementById("unitToggle");
const body = document.getElementById("body");

let currentTempC = null;
let isCelsius = true;

/* ---------- EVENTS ---------- */
searchBtn.onclick = () => {
  const city = cityInput.value.trim();
  if (!city) return showError("Please enter a city name");
  fetchWeatherByCity(city);
};

locationBtn.onclick = () => {
  navigator.geolocation.getCurrentPosition(pos => {
    fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
  });
};

unitToggle.onclick = () => toggleTemp();

recentDropdown.onchange = () => {
  if (recentDropdown.value) fetchWeatherByCity(recentDropdown.value);
};

/* ---------- FETCH ---------- */
async function fetchWeatherByCity(city) {
  try {
    clearError();
    saveRecent(city);

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );
    if (!res.ok) throw new Error("City not found");

    const data = await res.json();
    displayCurrentWeather(data);
    fetchForecast(data.coord.lat, data.coord.lon);
  } catch (err) {
    showError(err.message);
  }
}

async function fetchWeatherByCoords(lat, lon) {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
  );
  const data = await res.json();
  displayCurrentWeather(data);
  fetchForecast(lat, lon);
}

/* ---------- DISPLAY ---------- */
function displayCurrentWeather(data) {
  currentWeather.classList.remove("hidden");
  forecastSection.classList.remove("hidden");

  currentTempC = data.main.temp;
  isCelsius = true;
  unitToggle.textContent = "°F";

  cityNameEl.textContent = `${data.name} (${new Date().toLocaleDateString()})`;
  tempEl.textContent = `Temperature: ${currentTempC.toFixed(1)} °C`;
  windEl.textContent = `Wind: ${data.wind.speed} m/s`;
  humidityEl.textContent = `Humidity: ${data.main.humidity}%`;

  const condition = data.weather[0].main;
  conditionEl.textContent = condition;

  weatherIcon.textContent = getIcon(condition, currentTempC);
  handleAlert(currentTempC);
  changeBackground(condition);
}

/* ---------- ICON ---------- */
function getIcon(condition, temp) {
  if (condition.includes("Rain")) return " 🌧️ ";
  if (condition.includes("Cloud")) return " ☁️ ";
  if (temp > 30) return "☀️";
  if (temp < 10) return "❄️";
  return "🌤️";
}

/* ---------- TOGGLE ---------- */
function toggleTemp() {
  if (currentTempC === null) return;
  if (isCelsius) {
    tempEl.textContent = `Temperature: ${((currentTempC * 9) / 5 + 32).toFixed(1)} °F`;
    unitToggle.textContent = "°C";
  } else {
    tempEl.textContent = `Temperature: ${currentTempC.toFixed(1)} °C`;
    unitToggle.textContent = "°F";
  }
  isCelsius = !isCelsius;
}

/* ---------- ALERT ---------- */
function handleAlert(temp) {
  if (temp > 40) {
    alertBox.classList.remove("hidden");
    alertBox.textContent = "⚠ Extreme Heat Alert!";
  } else {
    alertBox.classList.add("hidden");
  }
}

/* ---------- BACKGROUND ---------- */
function changeBackground(condition) {
  if (condition.includes("Rain")) {
    body.className =
      "min-h-screen flex justify-center items-center p-4 bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900";
  }
}

/* ---------- FORECAST ---------- */
async function fetchForecast(lat, lon) {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
  );
  const data = await res.json();

  forecastCards.innerHTML = "";
  data.list.filter(i => i.dt_txt.includes("12:00:00")).slice(0, 5).forEach(day => {
    forecastCards.innerHTML += `
      <div class="bg-slate-700 text-white p-3 rounded text-center">
        <p class="font-semibold">${day.dt_txt.split(" ")[0]}</p>
        <p>🌡 ${day.main.temp} °C</p>
        <p>💨 ${day.wind.speed} m/s</p>
        <p>💧 ${day.main.humidity}%</p>
      </div>`;
  });
}

/* ---------- RECENT ---------- */
function saveRecent(city) {
  let cities = JSON.parse(localStorage.getItem("cities")) || [];
  if (!cities.includes(city)) cities.unshift(city);
  cities = cities.slice(0, 5);
  localStorage.setItem("cities", JSON.stringify(cities));
  loadRecent();
}

function loadRecent() {
  const cities = JSON.parse(localStorage.getItem("cities")) || [];
  if (!cities.length) return;
  recentContainer.classList.remove("hidden");
  recentDropdown.innerHTML = "<option>Select city</option>";
  cities.forEach(c => {
    recentDropdown.innerHTML += `<option>${c}</option>`;
  });
}
loadRecent();

/* ---------- ERROR ---------- */
function showError(msg) {
  errorBox.textContent = msg;
  errorBox.classList.remove("hidden");
}
function clearError() {
  errorBox.classList.add("hidden");
}