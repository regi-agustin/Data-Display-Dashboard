import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#b71c1c" }, // deep red
    secondary: { main: "#0044ffff" }, // gold
    background: {
      default: "linear-gradient(135deg, #cc6868ff, #B22222, #DAA520)", // red → dark red → gold gradient
      paper: "rgba(255, 255, 255, 0.9)", // slightly transparent white for cards/lists
    },
  },
  typography: {
    fontFamily: "Roboto, sans-serif",
  },
});

export default theme;
