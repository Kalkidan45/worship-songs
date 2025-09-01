import { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, IconButton, Drawer, Box, ThemeProvider, createTheme, CssBaseline, CircularProgress, Alert } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import QueueMusicIcon from '@mui/icons-material/QueueMusic';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import LogoutIcon from '@mui/icons-material/Logout';
import LoginIcon from '@mui/icons-material/Login';
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const AdminCategories = lazy(() => import('./pages/AdminCategories'));
const AdminSongs = lazy(() => import('./pages/AdminSongs'));
const UserSongList = lazy(() => import('./pages/UserSongList'));
const UserSongDetails = lazy(() => import('./pages/UserSongDetails'));
const Login = lazy(() => import('./pages/Login'));
const Settings = lazy(() => import('./pages/Settings'));
const SetlistList = lazy(() => import('./pages/SetlistList'));
const SetlistDetails = lazy(() => import('./pages/SetlistDetails'));
import AppDrawer from './AppDrawer';
import { AppProvider, useAppContext } from './context/AppContext';
import './App.css';

function makeTheme(mode) {
  return createTheme({
    palette: {
      mode,
      primary: { main: '#4f46e5' },
      secondary: { main: '#22c55e' },
      background: { default: mode === 'dark' ? '#0b1220' : '#f6f7fb', paper: mode === 'dark' ? '#111827' : '#ffffff' },
      divider: mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'
    },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: 'Inter, Roboto, Arial, sans-serif',
      h1: { fontWeight: 700, letterSpacing: 0.2 },
      h2: { fontWeight: 700, letterSpacing: 0.2 },
      h3: { fontWeight: 600 },
      h4: { fontWeight: 600 },
      h5: { fontWeight: 600 },
      button: { fontWeight: 600 },
      body1: { lineHeight: 1.6 },
      body2: { lineHeight: 1.6 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: { textRendering: 'optimizeLegibility', MozOsxFontSmoothing: 'grayscale', WebkitFontSmoothing: 'antialiased' }
        }
      },
      MuiContainer: {
        defaultProps: { maxWidth: 'lg' }
      },
      MuiAppBar: {
        styleOverrides: {
          root: { boxShadow: '0 2px 12px rgba(0,0,0,0.06)' },
        },
      },
      MuiPaper: {
        defaultProps: { elevation: 1 },
        styleOverrides: {
          root: { borderRadius: 12, border: mode === 'dark' ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)' },
        },
      },
      MuiButton: {
        defaultProps: { size: 'small', color: 'secondary' },
        styleOverrides: {
          root: { textTransform: 'none', fontWeight: 600, borderRadius: 10 },
        },
      },
      MuiTextField: {
        defaultProps: { size: 'small' },
      },
      MuiSelect: {
        defaultProps: { size: 'small' },
      },
      MuiChip: {
        styleOverrides: {
          root: { borderRadius: 8 },
        },
      },
      MuiToolbar: {
        styleOverrides: {
          root: { minHeight: 56 }
        }
      }
    },
  });
}

function AppContent() {
  const { 
    isAdmin, 
    adminUser, 
    categories, 
    songs, 
    favorites, 
    history, 
    setlists, 
    loading, 
    error,
    setAdminStatus,
    toggleFavorite,
    addToHistory
  } = useAppContext();
  
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mode, setMode] = useState(() => {
    try {
      const val = localStorage.getItem('themeMode');
      return val ? JSON.parse(val) : 'light';
    } catch {
      return 'light';
    }
  });
  const theme = makeTheme(mode);

  useEffect(() => { localStorage.setItem('themeMode', JSON.stringify(mode)); }, [mode]);

  if (loading) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
          <CircularProgress />
        </Box>
      </ThemeProvider>
    );
  }

  if (error) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" p={3}>
          <Alert severity="error" sx={{ maxWidth: 600 }}>
            {error}
          </Alert>
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppBar position="fixed" elevation={2} sx={{ background: 'linear-gradient(90deg, #0a2540 0%, #0b1220 100%)', color: '#ffffff' }}>
          <Toolbar>
            <IconButton edge="start" color="inherit" aria-label="menu" onClick={() => setDrawerOpen(true)} sx={{ mr: 2 }}>
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700, letterSpacing: 1 }}>
              Worship Song Chooser
            </Typography>
          </Toolbar>
        </AppBar>
        <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
          <AppDrawer isAdmin={isAdmin} setIsAdmin={setAdminStatus} onClose={() => setDrawerOpen(false)} />
        </Drawer>
        <Box component="main" sx={{ flexGrow: 1, p: { xs: 1, sm: 3 }, mt: 10, minHeight: '100vh', background: theme.palette.background.default }}>
          <Suspense fallback={<div />}>
            <Routes>
              <Route path="/admin/login" element={<Login onLogin={(username) => { setAdminStatus(true, username); }} />} />
              <Route path="/admin/categories" element={isAdmin ? <AdminCategories /> : <Navigate to="/admin/login" />} />
              <Route path="/admin/songs" element={isAdmin ? <AdminSongs /> : <Navigate to="/admin/login" />} />
              <Route path="/settings" element={<Settings onToggleTheme={setMode} />} />
              <Route path="/setlists" element={<SetlistList />} />
              <Route path="/setlist/:id" element={<SetlistDetails />} />
              <Route path="/" element={<UserSongList />} />
              <Route path="/song/:id" element={<UserSongDetails />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </Suspense>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
