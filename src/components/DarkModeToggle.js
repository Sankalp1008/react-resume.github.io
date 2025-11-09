import React, { useState, useEffect } from "react";
import "./DarkModeToggle.css";

const DarkModeToggle = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check for saved user preference
    const savedMode = localStorage.getItem("darkMode") === "true";
    setDarkMode(savedMode);
    if (savedMode) {
      document.body.classList.add("dark-mode");
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("darkMode", newMode.toString());

    if (newMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  };

  return (
    <button
      className={`dark-mode-toggle ${
        darkMode ? "dark-active" : "light-active"
      }`}
      onClick={toggleDarkMode}
      aria-label="Toggle Dark Mode"
      title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      <span className="toggle-icon">
        {darkMode ? (
          <i className="fas fa-sun icon-sun"></i>
        ) : (
          <i className="fas fa-moon icon-moon"></i>
        )}
      </span>
    </button>
  );
};

export default DarkModeToggle;
