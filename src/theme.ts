'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#003366',       // DVS deep navy blue
      light: '#0055A4',
      dark: '#001f40',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#CC2222',       // Virginia red accent
      light: '#e53935',
      dark: '#8b0000',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f8f9fa',
      paper: '#ffffff',
    },
    text: {
      primary: '#1a1a1a',
      secondary: '#4a4a4a',
    },
    divider: '#d0d7de',
  },
  typography: {
    fontFamily: '"Source Serif 4", "Georgia", serif',
    h1: {
      fontFamily: '"Source Serif 4", "Georgia", serif',
      fontWeight: 700,
      fontSize: '2.5rem',
      lineHeight: 1.2,
    },
    h2: {
      fontFamily: '"Source Serif 4", "Georgia", serif',
      fontWeight: 600,
      fontSize: '1.75rem',
    },
    h3: {
      fontFamily: '"Source Serif 4", "Georgia", serif',
      fontWeight: 600,
      fontSize: '1.25rem',
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.1rem',
    },
    body1: {
      fontFamily: '"Source Sans 3", "Helvetica Neue", sans-serif',
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontFamily: '"Source Sans 3", "Helvetica Neue", sans-serif',
      fontSize: '0.9rem',
    },
    button: {
      fontFamily: '"Source Sans 3", "Helvetica Neue", sans-serif',
      fontWeight: 600,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 4,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          padding: '10px 20px',
          fontWeight: 600,
          fontSize: '0.95rem',
        },
        contained: {
          boxShadow: 'none',
          '&:hover': { boxShadow: '0 2px 8px rgba(0,0,0,0.2)' },
        },
        outlined: {
          borderWidth: 2,
          '&:hover': { borderWidth: 2 },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
          border: '1px solid #e0e0e0',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 4,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          borderBottom: '1px solid #d0d7de',
        },
      },
    },
  },
});

export default theme;
