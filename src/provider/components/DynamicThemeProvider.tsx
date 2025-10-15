// DynamicThemeProvider.tsx
import React, { createContext, useContext, useState, useMemo } from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { getTheme } from "../../theme/theme";

interface ThemeContextType {
  color: string;
  setColor: (newColor: string) => void;
}

const ThemeColorContext = createContext<ThemeContextType>({
  color: "#9f1d2d",
  setColor: () => {},
});

export const useThemeColor = () => useContext(ThemeColorContext);

export const DynamicThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [color, setColorState] = useState(
    localStorage.getItem("themeColor") || "#9f1d2d"
  );

  const setColor = (newColor: string) => {
    setColorState(newColor);
    localStorage.setItem("themeColor", newColor);
  };

  const theme = useMemo(() => getTheme(color), [color]);

  return (
    <ThemeColorContext.Provider value={{ color, setColor }}>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        {children}
      </ThemeProvider>
    </ThemeColorContext.Provider>
  );
};
