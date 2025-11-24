import React from "react";

const CurrentWeather = ({ city, precipitation, temperature }) => {
  return (
    <div className="current-weather">
      <h1>{city}</h1>
      <p>Persentase turun hujan: {precipitation}%</p>
      <h2>{temperature}°</h2>
    </div>
  );
};

export default CurrentWeather;