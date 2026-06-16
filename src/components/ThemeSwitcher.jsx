
import "./ThemeSwitcher.css"
import { useTheme } from "./ThemeContext";

const ThemeSwitcher = () => {
  const {
    setLightTheme,
    setDarkTheme,
    setSystemTheme,
    resetTheme,
  } = useTheme();

  return (
    <div>
      <button onClick={setLightTheme}>Light</button>
      <button onClick={setDarkTheme}>Dark</button>
      <button onClick={setSystemTheme}>System</button>
      <button onClick={resetTheme}>Reset to System</button>
    </div>
  );
};

export default ThemeSwitcher;