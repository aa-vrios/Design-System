import { createTheme } from '@mui/material';

const themeAA = createTheme({
  typography: {
    fontFamily: 'Plus Jakarta Sans',
  },
  palette: {
    primary: {
      main: '#00ACC1',
      contrastText: '#FFF',
    },
    secondary: {
      main: '#FBC02D',
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 900,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
});

export default themeAA;
