import { createTheme } from "@mui/material/styles";

const muiTheme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#000000",
      paper: "#18181b"
    },
    text: {
      primary: "#ffffff",
      secondary: "#a1a1aa"
    }
  }
});

export default muiTheme;
