import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const getSystemTheme = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";

  const [theme, setTheme] = useState(() => {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "system") {
    return "light";
  }

  return savedTheme || "light";
});

 useEffect(() => {
  document.body.setAttribute("data-theme", theme);
}, [theme]);

  const setLightTheme = () => {
    localStorage.setItem("theme", "light");
    setTheme("light");
  };

  const setDarkTheme = () => {
    localStorage.setItem("theme", "dark");
    setTheme("dark");
  };

 const setSystemTheme = () => {
  localStorage.setItem("theme", "system");
  setTheme("light");
};

  const resetTheme = () => {
    localStorage.removeItem("theme");
    setTheme(getSystemTheme());
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setLightTheme,
        setDarkTheme,
        setSystemTheme,
        resetTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);