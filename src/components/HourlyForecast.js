import React from "react";

const HourlyForecast = ({ hourlyData }) => {
  return (
    <div className="hourly-forecast card">
      <h3>Ramalan Hari Ini</h3>
      <div className="hourly-list">
        {hourlyData.map(({ time, temp }, idx) => (
          <div key={idx} className="hourly-item">
            <p>{time}</p>
            <p>{temp}°</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HourlyForecast;