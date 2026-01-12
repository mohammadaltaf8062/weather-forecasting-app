# Weather Forecast Dashboard 🌦️

A responsive weather forecast web application that allows users to check real-time weather conditions for any city or their current location. The application fetches live data from the OpenWeatherMap API and displays current weather details along with a 5-day forecast.

---

##  Technologies Used

- **HTML5** – Semantic structure and accessibility
- **Tailwind CSS** – Styling and responsive design
- **JavaScript (ES6)** – Logic, API integration, and interactivity
- **OpenWeatherMap API** – Live weather data
- **Git & GitHub** – Version control

---

##  Features

###  Weather Search
- Search weather by **city name**
- Fetch weather using **current location (Geolocation API)**

###  Weather Details
- Current temperature
- Wind speed
- Humidity
- Weather condition (Clear, Cloudy, Rainy, etc.)
- Dynamic weather icons based on condition and temperature

###  Temperature Unit Toggle
- Toggle between **°C and °F**
- Applies only to **today’s temperature**

###  Weather Alerts
- Displays a **custom alert** when temperature exceeds **40°C**
- Alerts are shown in the UI (not browser alerts)

###  Recent Searches
- Stores recently searched cities using **localStorage**
- Displays them in a dropdown menu
- Clicking a city updates the weather instantly

###  5-Day Forecast
- Displays forecast for the next 5 days
- Each card shows:
  - Date
  - Temperature
  - Wind speed
  - Humidity
- Uses relevant icons for better readability

###  Dynamic UI
- Weather icon changes dynamically (☀️ 🌤️ ☁️ 🌧️ ❄️)
- Background changes for rainy weather
- Fully responsive for:
  - Desktop
  - Tablet (iPad Mini)
  - Mobile (iPhone SE)

---

##  Project Structure

Weather-Forecast-App/
│
├── index.html # Main HTML file
├── script.js # JavaScript logic and API handling
├── README.md # Project documentation


> No nested folders are used, as per the submission guidelines.

---

##  How to Run the Project

1. Clone the repository or download the ZIP file
2. Open the project folder
3. Open `index.html` in web browser  
   *(Live Server recommended for better experience)*

---

##  API Configuration

This project uses the **OpenWeatherMap API**.

To use your own API key:
1. Create an account at https://openweathermap.org
2. Generate an API key
3. Replace the key in `script.js`:
   ```js
   const API_KEY = "YOUR_API_KEY_HERE";

   GitHub Repo Link - "https://github.com/mohammadaltaf8062/weather-forecasting-app"