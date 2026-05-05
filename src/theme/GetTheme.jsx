import { createTheme } from "@mui/material/styles";
const GetTheme = (mode) => {
  const isLight = mode === "light";
  return createTheme({
    palette: {
      mode,
      primary: {
        main: isLight ? "#1976d2" : "#90caf9",
      },

      secondary: {
        main: isLight ? "#9c27b0" : "#ce93d8",
      },

      background: {
        default: isLight ? "#f5f5f5" : "#121212",
        paper: isLight ? "#ffffff" : "#1e1e1e",
      },

      text: {
        primary: isLight ? "#000000" : "#ffffff",
        secondary: isLight ? "#555" : "#aaa",
      },

      divider: isLight ? "#e0e0e0" : "#333",
    },
  });
};

export default GetTheme;
