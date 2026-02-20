import React from 'react';

const WeatherCard = ({ data }) => {
  if (!data) return null;

  const { name, main, weather, wind } = data;
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@4x.png`;

  return (
    <div className="weather-card" role="region" aria-label={`Weather information for ${name}`}>
      <h2>{name}, {data.sys.country}</h2>
      
      <div className="weather-main">
        <img 
          src={iconUrl} 
          alt={weather[0].description} 
          className="weather-icon" 
        />
        <div className="temp">{Math.round(main.temp)}°C</div>
        <div className="condition">{weather[0].description}</div>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{main.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind Speed</span>
          <span className="detail-value">{wind.speed} m/s</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;