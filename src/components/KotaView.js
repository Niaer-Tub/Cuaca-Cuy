// src/components/KotaView.js
import React, { useState, useEffect } from "react";

const KotaView = ({ favoriteCities, onSelectCity, onRemoveCity }) => {
  const [cityWeather, setCityWeather] = useState({});
  const [newCity, setNewCity] = useState("");

  const apiKey = process.env.REACT_APP_OWM_API_KEY;

  // Fetch weather for each favorite city
  useEffect(() => {
    const fetchCityWeather = async () => {
      const weatherData = {};
      for (const city of favoriteCities) {
        try {
          const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
          );
          const data = await response.json();
          weatherData[city] = {
            temp: Math.round(data.main.temp),
            condition: data.weather[0].main,
          };
        } catch (error) {
          console.error(`Error fetching weather for ${city}:`, error);
        }
      }
      setCityWeather(weatherData);
    };
    if (favoriteCities.length > 0) fetchCityWeather();
  }, [favoriteCities, apiKey]);

  const handleAddCity = () => {
    if (newCity && !favoriteCities.includes(newCity)) {
      // Note: In a real app, validate city exists via API
      onSelectCity(newCity); // Switch to Cuaca and set as current
      setNewCity("");
    }
  };

  return (
    <main className="main-content">
      <div className="kota-container">
        <h2>Kota Favorit</h2>
        <div className="add-city">
          <input
            type="text"
            placeholder="Tambah kota baru"
            value={newCity}
            onChange={(e) => setNewCity(e.target.value)}
            className="search-bar"
          />
          <button onClick={handleAddCity} className="add-btn">Tambah</button>
        </div>
        <div className="cities-list">
          {favoriteCities.length === 0 ? (
            <p>Tidak ada kota favorit. Tambahkan satu!</p>
          ) : (
            favoriteCities.map((city) => (
              <div key={city} className="city-card card">
                <h3>{city}</h3>
                {cityWeather[city] ? (
                  <>
                    <p>{cityWeather[city].temp}°C</p>
                    <p>{cityWeather[city].condition}</p>
                  </>
                ) : (
                  <p>Loading...</p>
                )}
                <div className="city-actions">
                  <button onClick={() => onSelectCity(city)} className="select-btn">Pilih</button>
                  <button onClick={() => onRemoveCity(city)} className="remove-btn">Hapus</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
};

export default KotaView;