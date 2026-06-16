import { useTheme } from "./ThemeContext";

const AppearanceInfo = () => {
  const {theme} = useTheme();

  return (
    <p>
      Active appearance: <strong>{theme}</strong>
    </p>
  );
};

export default AppearanceInfo;