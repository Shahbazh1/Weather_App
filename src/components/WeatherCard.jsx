import React from "react";
import WeatherDetails from "./WeatherDetails";

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  // Convert sunrise & sunset from timestamp
  const sunrise = new Date(weather.sys.sunrise * 1000).toLocaleTimeString();
  const sunset = new Date(weather.sys.sunset * 1000).toLocaleTimeString();

  return (
    <div className="mt-8 p-6 bg-gradient-to-r from-blue-400 via-blue-300 to-blue-500 rounded-3xl shadow-xl text-center max-w-md mx-auto transition-transform transform hover:scale-105">
      <h2 className="text-2xl font-bold text-white">{weather.name}, {weather.sys.country}</h2>
      <p className="text-white/80 capitalize">{weather.weather[0].description}</p>
      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
        alt="weather icon"
        className="mx-auto"
      />
      <h1 className="text-5xl font-bold text-white">{Math.round(weather.main.temp)}°C</h1>
      
      <WeatherDetails
        humidity={weather.main.humidity}
        wind={weather.wind.speed}
        pressure={weather.main.pressure}
        feels_like={weather.main.feels_like}
        clouds={weather.clouds.all}
        visibility={weather.visibility}
        sunrise={sunrise}
        sunset={sunset}
      />
    </div>
  );
};

export default WeatherCard;
