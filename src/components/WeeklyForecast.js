import React from "react";

const WeeklyForecast = ({ weeklyData }) => (
  <div className="weekly-forecast card">
    <h3>Ramalan Seminggu Ini</h3>
    <ul>
      {weeklyData.map(({ day, condition, high, low }, idx) => (
        <li key={idx} className="weekly-item">
          <span>{day}</span>
          <span><strong>{condition}</strong></span>
          <span>{high}/{low}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default WeeklyForecast;