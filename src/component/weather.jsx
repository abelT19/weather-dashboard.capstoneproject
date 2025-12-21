import React from "react";
import "./weather.css";

function Weather({ weather, forecast }) {
  return (
    <div>
      {/* Current Weather */}
      <div className="weather-card">
        <h2>{weather.name}, {weather.sys.country}</h2>
        <img
          src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt={weather.weather[0].main}
        />
        <p className="temp">{weather.main.temp}°C</p>
        <p>{weather.weather[0].main}</p>
        <p>Humidity: {weather.main.humidity}%</p>
        <p>Wind: {weather.wind.speed} m/s</p>
      </div>

      {/* 5-Day Forecast */}
      {forecast.length > 0 && (
        <div className="forecast-container">
          {forecast.map((day) => (
            <div key={day.dt} className="forecast-card">
              <p>{new Date(day.dt_txt).toLocaleDateString()}</p>
              <img
                src={`http://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                alt={day.weather[0].main}
              />
              <p>{day.main.temp}°C</p>
              <p>{day.weather[0].main}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Weather;
