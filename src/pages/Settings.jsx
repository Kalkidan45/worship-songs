import { useState } from 'react';
import { Box, Typography, Paper, Stack, Button, Divider, Snackbar, Alert } from '@mui/material';

import { useAppContext } from '../context/AppContext';

export default function Settings({ onToggleTheme }) {
  const { categories, songs, favorites, history } = useAppContext();
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const exportData = () => {
    const blob = new Blob([JSON.stringify({ categories, songs, favorites, history }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'worship-song-chooser-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = async () => {
      const file = input.files && input.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        const data = JSON.parse(text);
        // Note: Import functionality would need to be implemented with API calls
        // For now, just show a message that this feature is not available
        setSnackbar({ open: true, message: 'Import feature not available with database storage', severity: 'info' });
      } catch (e) {
        setSnackbar({ open: true, message: 'Invalid file', severity: 'error' });
      }
    };
    input.click();
  };

  return (
    <Box maxWidth={700} mx="auto" my={4}>
      <Typography variant="h4" mb={2}>Settings</Typography>
      <Paper sx={{ p: 3 }}>
        <Stack spacing={2}>
          <Typography variant="h6">Appearance</Typography>
          <Stack direction="row" spacing={1}>
            <Button variant="contained" onClick={() => onToggleTheme && onToggleTheme('light')}>Light</Button>
            <Button variant="outlined" onClick={() => onToggleTheme && onToggleTheme('dark')}>Dark</Button>
          </Stack>
          <Divider />
          <Typography variant="h6">Data</Typography>
          <Stack direction="row" spacing={1}>
            <Button variant="contained" onClick={exportData}>Export</Button>
            <Button variant="outlined" onClick={importData}>Import</Button>
          </Stack>
        </Stack>
      </Paper>
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar(s => ({ ...s, open: false }))}>
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
} 