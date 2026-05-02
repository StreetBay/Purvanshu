"use client";

import { createTheme, ThemeProvider, CssBaseline } from '@mui/material';
import { ReactNode } from 'react';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#B388FF',
      light: '#D7B8FF',
      dark: '#6750A4',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#7C4DFF',
      light: '#B388FF',
      dark: '#4A148C',
    },
    background: {
      default: '#0D0D1A',
      paper: '#1E1B24',
    },
    text: {
      primary: '#E6E1E5',
      secondary: '#938F99',
    },
    divider: 'rgba(103, 80, 164, 0.2)',
  },
  typography: {
    fontFamily: '"Space Grotesk", "Inter", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      letterSpacing: '-0.03em',
      lineHeight: 1.1,
    },
    h2: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
      lineHeight: 1.15,
    },
    h3: {
      fontWeight: 600,
      letterSpacing: '-0.01em',
    },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 500 },
    body1: {
      fontFamily: '"Inter", sans-serif',
      lineHeight: 1.7,
    },
    body2: {
      fontFamily: '"Inter", sans-serif',
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      fontFamily: '"Space Grotesk", sans-serif',
    },
    overline: {
      fontFamily: '"JetBrains Mono", monospace',
      letterSpacing: '0.15em',
    }
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          padding: '10px 28px',
          borderRadius: '100px',
          fontWeight: 600,
        },
        contained: {
          background: 'linear-gradient(135deg, #6750A4, #B388FF)',
          color: '#fff',
          boxShadow: '0 4px 20px rgba(103, 80, 164, 0.4)',
          '&:hover': {
            boxShadow: '0 6px 30px rgba(103, 80, 164, 0.7)',
            background: 'linear-gradient(135deg, #7A60B6, #C9A8FF)',
          },
        },
        outlined: {
          borderColor: 'rgba(103, 80, 164, 0.5)',
          color: '#B388FF',
          '&:hover': {
            borderColor: '#B388FF',
            background: 'rgba(103, 80, 164, 0.1)',
            boxShadow: '0 0 20px rgba(179, 136, 255, 0.2)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'rgba(30, 27, 36, 0.6)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(103, 80, 164, 0.2)',
          borderRadius: '20px',
          boxShadow: 'none',
          transition: 'border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease',
          '&:hover': {
            borderColor: 'rgba(103, 80, 164, 0.5)',
            boxShadow: '0 0 40px rgba(103, 80, 164, 0.2)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '0.8rem',
          borderRadius: '100px',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(13, 13, 26, 0.85)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(103, 80, 164, 0.15)',
          boxShadow: 'none',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
            background: 'rgba(30, 27, 36, 0.6)',
            '& fieldset': {
              borderColor: 'rgba(103, 80, 164, 0.3)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(103, 80, 164, 0.6)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#B388FF',
            },
          },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: 'rgba(103, 80, 164, 0.2)',
        },
      },
    },
  },
});

export default function ThemeRegistry({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
