// src/components/PetaView.js
import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// Component to update map center when city changes
const MapUpdater = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 10);
  }, [center, map]);
  return null;
};

const PetaView = ({ city }) => {
  const [mapCenter, setMapCenter] = useState([-6.2088, 106.8456]); // Default to Jakarta
  const [currentLayer, setCurrentLayer] = useState("temp_new"); // Default layer: temperature

  const apiKey = process.env.REACT_APP_OWM_API_KEY;

  // Geocode city to get coordinates for centering
  useEffect(() => {
    const geocodeCity = async () => {
      try {
        const response = await fetch(
          `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`
        );
        const data = await response.json();
        if (data.length > 0) {
          setMapCenter([data[0].lat, data[0].lon]);
        }
      } catch (error) {
        console.error("Error geocoding city:", error);
      }
    };
    geocodeCity();
  }, [city, apiKey]);

  // Weather layer options (from OpenWeatherMap)
  const layers = {
    temp_new: "Temperature",
    precipitation_new: "Precipitation",
    wind_new: "Wind",
  };

  return (
    <main className="main-content">
      <div className="peta-container">
        <h2>Peta Cuaca - {city}</h2>
        <div className="layer-controls">
          {Object.entries(layers).map(([key, label]) => (
            <button
              key={key}
              className={`layer-btn ${currentLayer === key ? "active" : ""}`}
              onClick={() => setCurrentLayer(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <MapContainer center={mapCenter} zoom={10} style={{ height: "500px", width: "100%" }}>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <TileLayer
            url={`https://tile.openweathermap.org/map/${currentLayer}/{z}/{x}/{y}.png?appid=${apiKey}`}
            attribution='&copy; <a href="https://openweathermap.org/">OpenWeatherMap</a>'
          />
          <MapUpdater center={mapCenter} />
        </MapContainer>
      </div>
    </main>
  );
};

export default PetaView;
