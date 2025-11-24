// src/components/SettingsView.js
import React from "react";

const SettingsView = ({ settings, onUpdateSetting }) => {
  const handleSave = () => {
    // Settings are auto-saved via useEffect in App.js, but you can add feedback here
    alert("Pengaturan disimpan!");
  };

  return (
    <main className="main-content">
      <div className="settings-container">
        <h2>Pengaturan Aplikasi</h2>
        <div className="settings-list">
          {/* Units */}
          <div className="setting-item">
            <label>Unit Suhu</label>
            <select
              value={settings.units}
              onChange={(e) => onUpdateSetting("units", e.target.value)}
            >
              <option value="metric">Celsius (°C)</option>
              <option value="imperial">Fahrenheit (°F)</option>
            </select>
          </div>

          {/* Theme */}
          <div className="setting-item">
            <label>Tema</label>
            <select
              value={settings.theme}
              onChange={(e) => onUpdateSetting("theme", e.target.value)}
            >
              <option value="dark">Gelap</option>
              <option value="light">Terang</option>
            </select>
          </div>

          {/* Language */}
          <div className="setting-item">
            <label>Bahasa</label>
            <select
              value={settings.language}
              onChange={(e) => onUpdateSetting("language", e.target.value)}
            >
              <option value="id">Indonesia</option>
              <option value="en">English</option>
            </select>
          </div>

          {/* Notifications */}
          <div className="setting-item">
            <label>Notifikasi Cuaca</label>
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={(e) => onUpdateSetting("notifications", e.target.checked)}
            />
          </div>
        </div>

        <button onClick={handleSave} className="save-btn">Simpan Pengaturan</button>

        {/* About Section */}
        <div className="about-section">
          <h3>Tentang Aplikasi</h3>
          <p>Versi: 1.0.0</p>
          <p>Dibuat Samuel Rain.</p>
        </div>
      </div>
    </main>
  );
};

export default SettingsView;