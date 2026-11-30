
import React, { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {

  // Load previously saved theme
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });

  // Apply theme whenever it changes
  useEffect(() => {
    const theme = isDarkMode ? "dark" : "light";

    // Apply theme to the root HTML element
    document.documentElement.setAttribute("data-theme", theme);

    // Save selected theme
    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      console.error("Unable to save theme preference:", error);
    }

  }, [isDarkMode]);

  // Toggle between light and dark themes
  const toggleTheme = () => {
    setIsDarkMode((prevMode) => !prevMode);
  };

  return (
    <ThemeContext.Provider
      value={{
        isDarkMode,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

