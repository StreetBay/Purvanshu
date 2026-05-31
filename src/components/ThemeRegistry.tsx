"use client";

import { createTheme, ThemeProvider, CssBaseline } from '@mui/material';
import { ReactNode } from 'react';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#FF4D6D',
      light: '#FF8E9E',
      dark: '#CC2A48',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#00F5D4',
      light: '#6FFFEA',
      dark: '#00B8A9',
      contrastText: '#06060f',
    },
    background: {
      default: '#06060f',
      paper: '#111124',
    },
    text: {
      primary: '#F2F2FF',
      secondary: '#7F8CAD',
    },
    divider: 'rgba(255,255,255,0.07)',
    error:   { main: '#FF4D6D' },
    success: { main: '#22c55e' },
  },
  typography: {
    fontFamily: '"Satoshi", "Inter", "Helvetica", "Arial", sans-serif',
    h1: {
      fontFamily: '"Clash Display", "Satoshi", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.03em',
      lineHeight: 1.05,
    },
    h2: {
      fontFamily: '"Clash Display", "Satoshi", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.025em',
      lineHeight: 1.1,
    },
    h3: {
      fontFamily: '"Clash Display", "Satoshi", sans-serif',
      fontWeight: 600,
      letterSpacing: '-0.02em',
    },
    h4: {
      fontFamily: '"Clash Display", "Satoshi", sans-serif',
      fontWeight: 600,
      letterSpacing: '-0.015em',
    },
    h5: {
      fontFamily: '"Clash Display", "Satoshi", sans-serif',
      fontWeight: 600,
    },
    h6: {
      fontFamily: '"Clash Display", "Satoshi", sans-serif',
      fontWeight: 500,
    },
    body1: {
      fontFamily: '"Satoshi", "Inter", sans-serif',
      lineHeight: 1.75,
    },
    body2: {
      fontFamily: '"Satoshi", "Inter", sans-serif',
      lineHeight: 1.6,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      fontFamily: '"Satoshi", sans-serif',
      letterSpacing: '0.01em',
    },
    overline: {
      fontFamily: '"Fira Code", "JetBrains Mono", monospace',
      letterSpacing: '0.18em',
      fontSize: '0.7rem',
    },
    caption: {
      fontFamily: '"Fira Code", "JetBrains Mono", monospace',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          padding: '11px 26px',
          borderRadius: '8px',
          fontWeight: 600,
          fontSize: '0.9rem',
          transition: 'all 0.18s cubic-bezier(0.16, 1, 0.3, 1)',
        },
        contained: {
          background: 'linear-gradient(135deg, #FF4D6D, #FF8E53)',
          color: '#fff',
          boxShadow: '0 4px 20px rgba(255,77,109,0.35)',
          '&:hover': {
            boxShadow: '0 8px 32px rgba(255,77,109,0.5)',
            transform: 'translateY(-2px)',
            background: 'linear-gradient(135deg, #ff6080, #FF9B65)',
          },
        },
        outlined: {
          borderColor: 'rgba(255,255,255,0.12)',
          color: '#F2F2FF',
          '&:hover': {
            borderColor: '#FF4D6D',
            color: '#FF4D6D',
            background: 'rgba(255,77,109,0.06)',
            boxShadow: '0 0 16px rgba(255,77,109,0.2)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: '#111124',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '16px',
          boxShadow: 'none',
          transition: 'border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease',
          '&:hover': {
            borderColor: 'rgba(255,77,109,0.25)',
            boxShadow: '0 0 0 1px rgba(255,77,109,0.12), 0 24px 48px rgba(0,0,0,0.4)',
            transform: 'translateY(-3px)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: '"Fira Code", monospace',
          fontSize: '0.75rem',
          borderRadius: '6px',
          height: '26px',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(6,6,15,0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          boxShadow: 'none',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '10px',
            background: 'rgba(255,255,255,0.02)',
            fontFamily: '"Satoshi", sans-serif',
            '& fieldset': {
              borderColor: 'rgba(255,255,255,0.1)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(255,77,109,0.35)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#FF4D6D',
              borderWidth: '1px',
            },
          },
          '& .MuiInputLabel-root': {
            fontFamily: '"Satoshi", sans-serif',
            color: '#7F8CAD',
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: '#FF4D6D',
          },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: 'rgba(255,255,255,0.07)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: 'rgba(6,6,15,0.98)',
          backdropFilter: 'blur(24px)',
          borderRight: '1px solid rgba(255,255,255,0.06)',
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
