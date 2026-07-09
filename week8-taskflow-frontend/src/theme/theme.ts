import { createTheme } from "@mui/material/styles";

const theme = createTheme({

  palette: {

    primary: {
      main: "#1976d2",
    },

    secondary: {
      main: "#7b1fa2",
    },

    background: {
      default: "#f4f6f8",
    },
  },

  typography: {

    fontFamily: "Inter, Roboto, sans-serif",

    h4: {
      fontWeight: 700,
    },

    h5: {
      fontWeight: 600,
    },

  },

  shape: {
    borderRadius: 12,
  },

});

export default theme;