// src/components/Sidebar.js
import React from "react";

const Sidebar = ({ currentView, onViewChange }) => {
  return (
    <div className="sidebar">
      <div className={`menu-item ${currentView === "cuaca" ? "active" : ""}`} onClick={() => onViewChange("cuaca")}>
        <img src="/icons/cloud.svg" alt="Cuaca" />
        <span>Cuaca</span>
      </div>
      <div className={`menu-item ${currentView === "kota" ? "active" : ""}`} onClick={() => onViewChange("kota")}>
        <img src="/icons/list.svg" alt="Kota" />
        <span>Kota</span>
      </div>
      {/* Placeholder for Peta and Settings */}
      <div className={`menu-item ${currentView === "peta" ? "active" : ""}`} onClick={() => onViewChange("peta")}>
        <img src="/icons/map.svg" alt="Peta" />
        <span>Peta</span>
      </div>
      <div className={`menu-item ${currentView === "settings" ? "active" : ""}`} onClick={() => onViewChange("settings")}>
        <img src="/icons/settings.svg" alt="Settings" />
        <span>Settings</span>
      </div>
    </div>
  );
};

export default Sidebar;