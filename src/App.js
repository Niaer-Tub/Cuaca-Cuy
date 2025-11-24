// src/App.js
import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import HourlyForecast from "./components/HourlyForecast";
import AirCondition from "./components/AirCondition";
import WeeklyForecast from "./components/WeeklyForecast";
import KotaView from "./components/KotaView";
import PetaView from "./components/PetaView";
import SettingsView from "./components/SettingsView";

import "./App.css";

function App() {
  const [settings, setSettings] = useState({
    units: "metric", // "metric" (Celsius) or "imperial" (Fahrenheit)
    theme: "dark", // "dark" or "light"
    language: "id", // "id" (Indonesian) or "en" (English)
    notifications: false, // true/false
  });
  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem("appSettings");
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);
  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("appSettings", JSON.stringify(settings));
  }, [settings]);
  // Function to update a setting
  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const [city, setCity] = useState("Jakarta");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState(null);

  // New state for view switching
  const [currentView, setCurrentView] = useState("cuaca"); // "cuaca" or "kota"

  // New state for favorite cities (loaded from localStorage)
  const [favoriteCities, setFavoriteCities] = useState([]);

  // Load favorites on mount
  useEffect(() => {
    const saved = localStorage.getItem("favoriteCities");
    if (saved) {
      setFavoriteCities(JSON.parse(saved));
    }
  }, []);

  // Save favorites to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("favoriteCities", JSON.stringify(favoriteCities));
  }, [favoriteCities]);

  const apiKey = process.env.REACT_APP_OWM_API_KEY;

  useEffect(() => {
    if (!city) return;

    const fetchData = async () => {
      try {
        setError(null);
        // Fetch current weather
        const responseWeather = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );
        if (!responseWeather.ok) {
          throw new Error("City not found");
        }
        const dataWeather = await responseWeather.json();

        // Fetch forecast (5 day / 3 hour)
        const responseForecast = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`
        );
        const dataForecast = await responseForecast.json();

        setWeather(dataWeather);
        setForecast(dataForecast);
      } catch (err) {
        setError(err.message);
        setWeather(null);
        setForecast(null);
      }
    };

    fetchData();
  }, [city, apiKey]);

  if (error) {
    return (
      <div className="app">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
        <main className="main-content">
          <SearchBar city={city} setCity={setCity} />
          <p style={{ color: "red" }}>Error: {error}</p>
        </main>
      </div>
    );
  }

  if (!weather || !forecast) {
    return (
      <div className="app">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
        <main className="main-content">
          <SearchBar city={city} setCity={setCity} />
          <p>Loading...</p>
        </main>
      </div>
    );
  }

  // Prepare data for components

  // Precipitation for past hour or fallback 0
  const precipitation = Math.round(weather?.rain?.["1h"] || 0);

  // Current temperature rounded
  const temperature = Math.round(weather.main.temp);

  // Air condition values
  const feelsLike = Math.round(weather.main.feels_like);

  // Wind speed m/s to km/h rounded with 1 decimal
  const windSpeed = (weather.wind.speed * 3.6).toFixed(1);

  // UV index is not provided by current API calls, hardcode or extend API to get UV data
  const uvIndex = 3;

  // Hourly forecast: next 5 intervals (each 3 hours apart)
  const hourlyData = forecast.list.slice(0, 5).map((entry) => ({
    time: new Date(entry.dt_txt).getHours() + ":00",
    temp: Math.round(entry.main.temp),
  }));

  // Weekly forecast simplified from 5-day forecast grouped by day
  const daysMap = {};
  forecast.list.forEach((entry) => {
    const day = new Date(entry.dt_txt).toLocaleDateString("id-ID", {
      weekday: "long",
    });
    if (!daysMap[day]) {
      daysMap[day] = {
        temps: [],
        conditions: [],
      };
    }
    daysMap[day].temps.push(entry.main.temp);
    daysMap[day].conditions.push(entry.weather[0].main);
  });

  const weeklyData = Object.entries(daysMap).map(([day, data]) => {
    const high = Math.round(Math.max(...data.temps));
    const low = Math.round(Math.min(...data.temps));
    // Most frequent condition
    const condition =
      data.conditions.sort(
        (a, b) =>
          data.conditions.filter((v) => v === a).length -
          data.conditions.filter((v) => v === b).length
      ).pop() || "Cerah";

    return { day, condition, high, low };
  });

  // Function to add a city to favorites
  const addFavoriteCity = (newCity) => {
    if (!favoriteCities.includes(newCity)) {
      setFavoriteCities([...favoriteCities, newCity]);
    }
  };

  // Function to remove a city from favorites
  const removeFavoriteCity = (cityToRemove) => {
    setFavoriteCities(favoriteCities.filter(c => c !== cityToRemove));
  };

  // Function to select a city (switch to Cuaca view with that city)
  const selectCity = (selectedCity) => {
    setCity(selectedCity);
    setCurrentView("cuaca");
  };
  

  // Render based on view
  const renderContent = () => {
    if (currentView === "cuaca") {
      return (
        <main className="main-content">
          <div className="left-content">
            <SearchBar city={city} setCity={setCity} />
            {/* Add a button to add current city to favorites */}
            <button onClick={() => addFavoriteCity(city)} className="add-fav-btn">
              Tambah ke Favorit
            </button>
            <CurrentWeather
              city={weather.name}
              precipitation={precipitation}
              temperature={temperature}
            />
            <HourlyForecast hourlyData={hourlyData} />
            <AirCondition
              feelsLike={feelsLike}
              windSpeed={windSpeed}
              precipitation={precipitation}
              uvIndex={uvIndex}
            />
          </div>
          <WeeklyForecast weeklyData={weeklyData} />
        </main>
      );
    } else if (currentView === "kota") {
      return <KotaView favoriteCities={favoriteCities} onSelectCity={selectCity} onRemoveCity={removeFavoriteCity} />;
    }else if (currentView === "peta") {
      return <PetaView city={city} />;
    }   else if (currentView === "settings") {
      return <SettingsView settings={settings} onUpdateSetting={updateSetting} />;
    }
  };

  return (
    <div className="app">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      {renderContent()}
    </div>
  );
}

export default App;