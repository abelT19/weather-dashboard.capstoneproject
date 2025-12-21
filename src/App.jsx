import React, { useState, useEffect } from "react";
import Weather from "./component/weather";


const API_KEY = "893bdda59aeeeef79a926302be2143e2";

const DEFAULT_CITY = "London,UK";

function App() {
  const [city, setCity] = useState(DEFAULT_CITY);
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState("");

  
  useEffect(() => {
    fetchWeather(DEFAULT_CITY);
  }, []);

  const fetchWeather = async (searchCity) => {
    const query = searchCity || city;
    if (!query) return;

    try {
      setError("");

      
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${API_KEY}&units=metric`
      );
      const weatherData = await weatherRes.json();
      if (weatherData.cod !== 200) {
        setError(weatherData.message);
        setCurrentWeather(null);
        setForecast([]);
        return;
      }
      setCurrentWeather(weatherData);

      
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${query}&appid=${API_KEY}&units=metric`
      );
      const forecastData = await forecastRes.json();

      
      const dailyForecast = forecastData.list.filter((item) =>
        item.dt_txt.includes("12:00:00")
      );
      setForecast(dailyForecast);

    } catch (err) {
      setError("Failed to fetch data");
      setCurrentWeather(null);
      setForecast([]);
    }
  };

  const handleSearch = () => fetchWeather();
  const handleKeyPress = (e) => { if (e.key === "Enter") handleSearch(); };

  
  const getBackground = () => {
    if (!currentWeather) return "#87CEEB";
    const weatherMain = currentWeather.weather[0].main.toLowerCase();
    if (weatherMain.includes("cloud")) return "#B0C4DE";
    if (weatherMain.includes("rain") || weatherMain.includes("drizzle")) return "#5F9EA0";
    if (weatherMain.includes("snow")) return "#ADD8E6";
    if (weatherMain.includes("clear")) return "#87CEEB";
    if (weatherMain.includes("storm") || weatherMain.includes("thunder")) return "#708090";
    return "#87CEEB";
  };

  return (
    <div style={{
      textAlign: "center",
      fontFamily: "Arial",
      minHeight: "100vh",
      paddingTop: "50px",
      backgroundColor: getBackground(),
      transition: "background-color 0.5s ease"
    }}>
      <h1>Weather Dashboard</h1>
      <input
        type="text"
        placeholder="Enter city (e.g., London,UK)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={handleKeyPress}
        style={{ padding: "10px", width: "250px", fontSize: "16px" }}
      />
      <button
        onClick={handleSearch}
        style={{ padding: "10px", marginLeft: "10px", fontSize: "16px" }}
      >
        Search
      </button>

      {error && <p style={{ color: "red", marginTop: "20px" }}>{error}</p>}

      {currentWeather && <Weather weather={currentWeather} forecast={forecast} />}
    </div>
  );
}

export default App;
