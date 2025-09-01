import { useState } from 'react';
import { Box, Paper, TextField, Button, Typography, Stack, Alert, Snackbar } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [snackbar, setSnackbar] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = e => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      onLogin(username);
      setSnackbar(true);
      navigate('/admin/categories');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <Box maxWidth={380} mx="auto" mt={8}>
      <Paper sx={{ p: 3 }} elevation={3}>
        <Typography variant="h5" mb={2}>Admin Login</Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField label="Username" value={username} onChange={e => setUsername(e.target.value)} fullWidth required />
            <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} fullWidth required />
            <Button type="submit" variant="contained">Login</Button>
          </Stack>
        </form>
      </Paper>
      <Snackbar open={snackbar} autoHideDuration={2000} onClose={() => setSnackbar(false)}>
        <Alert severity="success" sx={{ width: '100%' }}>Logged in successfully</Alert>
      </Snackbar>
    </Box>
  );
} 