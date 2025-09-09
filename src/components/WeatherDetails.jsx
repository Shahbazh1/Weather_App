import React from "react";

const WeatherDetails = ({
  humidity,
  wind,
  pressure,
  feels_like,
  clouds,
  visibility,
  sunrise,
  sunset
}) => {
  return (
    <div className="mt-6 bg-white/20 backdrop-blur-md rounded-xl p-4 text-left text-white space-y-2">
      <div className="flex justify-between">
        <span>💧 Humidity:</span>
        <span>{humidity}%</span>
      </div>
      <div className="flex justify-between">
        <span>💨 Wind:</span>
        <span>{wind} m/s</span>
      </div>
      <div className="flex justify-between">
        <span>🌡 Feels Like:</span>
        <span>{Math.round(feels_like)}°C</span>
      </div>
      <div className="flex justify-between">
        <span>🌩 Pressure:</span>
        <span>{pressure} hPa</span>
      </div>
      <div className="flex justify-between">
        <span>☁ Clouds:</span>
        <span>{clouds}%</span>
      </div>
      <div className="flex justify-between">
        <span>👁 Visibility:</span>
        <span>{visibility / 1000} km</span>
      </div>
      <div className="flex justify-between">
        <span>🌅 Sunrise:</span>
        <span>{sunrise}</span>
      </div>
      <div className="flex justify-between">
        <span>🌇 Sunset:</span>
        <span>{sunset}</span>
      </div>
    </div>
  );
};

export default WeatherDetails;
