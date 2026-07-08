'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#0077b6',
      dark: '#005a8e',
      light: '#e0f2fe',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#00b4d8',
      dark: '#0096b7',
      light: '#caf0f8',
      contrastText: '#ffffff',
    },
    error:   { main: '#e53e3e' },
    warning: { main: '#ed8936' },
    success: { main: '#38a169' },
    text: {
      primary:   '#1a1a2e',
      secondary: '#4a5568',
    },
    background: {
      default: '#f8fafc',
      paper:   '#ffffff',
    },
    divider: '#e2e8f0',
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', 'Helvetica Neue', Arial, sans-serif",
    h1: { fontWeight: 800, lineHeight: 1.2, letterSpacing: '-0.02em' },
    h2: { fontWeight: 700, lineHeight: 1.25, letterSpacing: '-0.015em' },
    h3: { fontWeight: 700, lineHeight: 1.3 },
    h4: { fontWeight: 600, lineHeight: 1.35 },
    h5: { fontWeight: 600, lineHeight: 1.4 },
    h6: { fontWeight: 600, lineHeight: 1.4 },
    body1: { lineHeight: 1.7, color: '#4a5568' },
    body2: { lineHeight: 1.6, color: '#718096' },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: '0.02em' },
  },
  shape: { borderRadius: 12 },
  shadows: [
    'none',
    '0 1px 3px rgba(0,0,0,0.08)',
    '0 2px 6px rgba(0,0,0,0.08)',
    '0 4px 12px rgba(0,0,0,0.09)',
    '0 6px 16px rgba(0,0,0,0.10)',
    '0 8px 24px rgba(0,0,0,0.10)',
    '0 10px 30px rgba(0,0,0,0.11)',
    '0 12px 36px rgba(0,0,0,0.11)',
    '0 14px 40px rgba(0,0,0,0.12)',
    '0 16px 44px rgba(0,0,0,0.12)',
    '0 18px 48px rgba(0,0,0,0.12)',
    '0 20px 52px rgba(0,0,0,0.12)',
    '0 22px 56px rgba(0,0,0,0.12)',
    '0 24px 60px rgba(0,0,0,0.13)',
    '0 26px 64px rgba(0,0,0,0.13)',
    '0 28px 68px rgba(0,0,0,0.13)',
    '0 30px 72px rgba(0,0,0,0.13)',
    '0 32px 76px rgba(0,0,0,0.14)',
    '0 34px 80px rgba(0,0,0,0.14)',
    '0 36px 84px rgba(0,0,0,0.14)',
    '0 38px 88px rgba(0,0,0,0.14)',
    '0 40px 92px rgba(0,0,0,0.15)',
    '0 42px 96px rgba(0,0,0,0.15)',
    '0 44px 100px rgba(0,0,0,0.15)',
    '0 46px 104px rgba(0,0,0,0.16)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 50,
          padding: '10px 28px',
          fontSize: '0.95rem',
          fontWeight: 600,
          transition: 'all 0.3s ease',
          boxShadow: 'none',
          '&:hover': { boxShadow: '0 4px 16px rgba(0,119,182,0.3)', transform: 'translateY(-1px)' },
        },
        contained: {
          '&:hover': { boxShadow: '0 6px 20px rgba(0,119,182,0.35)' },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
          transition: 'all 0.3s ease',
          '&:hover': { boxShadow: '0 8px 32px rgba(0,0,0,0.12)', transform: 'translateY(-4px)' },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10,
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#0077b6' },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 50, fontWeight: 600 },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { borderRadius: 16 },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          borderRadius: '12px !important',
          marginBottom: 12,
          '&:before': { display: 'none' },
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: { textTransform: 'none', fontWeight: 600, fontSize: '0.95rem' },
      },
    },
  },
});

export default theme;
