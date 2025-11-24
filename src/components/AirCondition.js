  import React from "react";

  const AirCondition = ({ feelsLike, windSpeed, precipitation, uvIndex }) => {
    return (
      <div className="air-condition card">
        <h3>Kondisi Udara</h3>
        <div className="condition-grid">
          {/* Top-left */}
          <div className="condition-item">
            <img src="/icons/thermometer.svg" alt="Thermometer" className="icon" />
            <div className="condition-text">
              <span>Terasa Seperti</span>
              <strong>{feelsLike}°</strong>
            </div>
          </div>
          {/* Top-right */}
          <div className="condition-item">
            <img src="/icons/wind.svg" alt="Wind" className="icon" />
            <div className="condition-text">
              <span>Angin</span>
              <strong>{windSpeed} km/h</strong>
            </div>
          </div>
          {/* Bottom-left */}
          <div className="condition-item">
            <img src="/icons/rain.svg" alt="Rain" className="icon" />
            <div className="condition-text">
              <span>Persentase Hujan</span>
              <strong>{precipitation}%</strong>
            </div>
          </div>
          {/* Bottom-right */}
          <div className="condition-item">
            <img src="/icons/uv.svg" alt="UV Index" className="icon" />
            <div className="condition-text">
              <span>Indeks UV</span>
              <strong>{uvIndex}</strong>
            </div>
          </div>
        </div>
      </div>
    );
  };

  export default AirCondition;