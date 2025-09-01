import { useState } from 'react';
import { TextField, Button, Select, MenuItem, Paper, Typography, Box, Stack, InputLabel, FormControl, Snackbar, Alert } from '@mui/material';

export default function AdminSongs({ songs, setSongs, categories, isAdmin }) {
  const [form, setForm] = useState({
    title: '',
    lyrics: '',
    chords: '',
    Rhythm: '',
    'Song Type': '',
    Key: '',
    Language: '',
    Theme: '',
  });
  const [editIdx, setEditIdx] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  if (!isAdmin) {
    return <Box maxWidth={500} mx="auto" mt={5}><Alert severity="error">Admin access required to manage songs.</Alert></Box>;
  }

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.title.trim()) {
      setSnackbar({ open: true, message: 'Title is required', severity: 'error' });
      return;
    }
    if (editIdx !== null) {
      setSongs(songs => songs.map((s, i) => i === editIdx ? { ...form } : s));
      setEditIdx(null);
      setSnackbar({ open: true, message: 'Song updated!', severity: 'success' });
    } else {
      setSongs(songs => [...songs, { ...form }]);
      setSnackbar({ open: true, message: 'Song added!', severity: 'success' });
    }
    setForm({ title: '', lyrics: '', chords: '', Rhythm: '', 'Song Type': '', Key: '', Language: '', Theme: '' });
  };

  const handleEdit = idx => {
    const { title, lyrics, chords, Rhythm, 'Song Type': SongType, Key, Language, Theme } = songs[idx] || {};
    setForm({ title: title || '', lyrics: lyrics || '', chords: chords || '', Rhythm: Rhythm || '', 'Song Type': SongType || '', Key: Key || '', Language: Language || '', Theme: Theme || '' });
    setEditIdx(idx);
  };

  const handleDelete = idx => {
    setSongs(songs => songs.filter((_, i) => i !== idx));
    if (editIdx === idx) setEditIdx(null);
  };

  return (
    <Box maxWidth={700} mx="auto" my={{ xs: 2, sm: 4 }} px={{ xs: 1, sm: 0 }}>
      <Typography variant="h5" mb={2}>Manage Songs</Typography>
      <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 2 }} elevation={3}>
        <form onSubmit={handleSubmit}>
          <Stack spacing={1.5}>
            <TextField name="title" label="Title" value={form.title} onChange={handleChange} required fullWidth size="small" />
            <TextField name="chords" label="Chords" value={form.chords} onChange={handleChange} fullWidth size="small" />
            <TextField name="lyrics" label="Lyrics" value={form.lyrics} onChange={handleChange} multiline rows={3} fullWidth size="small" />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} flexWrap="wrap">
              {Object.keys(categories).map(catType => (
                <FormControl key={catType} sx={{ minWidth: 140, flex: 1 }} size="small">
                  <InputLabel>{catType}</InputLabel>
                  <Select
                    name={catType}
                    value={form[catType]}
                    label={catType}
                    onChange={handleChange}
                  >
                    <MenuItem value=""><em>None</em></MenuItem>
                    {categories[catType].map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
                  </Select>
                </FormControl>
              ))}
            </Stack>
            <Stack direction="row" spacing={1}>
              <Button type="submit" variant="contained" color="primary">{editIdx !== null ? 'Update' : 'Add'} Song</Button>
              {editIdx !== null && <Button type="button" variant="outlined" color="secondary" onClick={() => { setEditIdx(null); setForm({title: '', lyrics: '', chords: '', Rhythm: '', 'Song Type': '', Key: '', Language: '', Theme: ''}); }}>Cancel</Button>}
            </Stack>
          </Stack>
        </form>
      </Paper>
      <Stack spacing={1.5}>
        {songs.map((song, idx) => (
          <Paper key={idx} sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 2, boxShadow: 1 }}>
            <Typography variant="subtitle1">{song.title}</Typography>
            <Typography variant="body2" color="text.secondary">Chords: {song.chords}</Typography>
            <Typography variant="body2" color="text.secondary">Categories: {Object.keys(categories).map(catType => song[catType] && <span key={catType}>{catType}: <b>{song[catType]}</b>&nbsp;</span>)}</Typography>
            <Stack direction="row" spacing={1} mt={1}>
              <Button size="small" variant="outlined" onClick={() => handleEdit(idx)}>Edit</Button>
              <Button size="small" variant="outlined" color="error" onClick={() => handleDelete(idx)}>Delete</Button>
            </Stack>
          </Paper>
        ))}
      </Stack>
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar(s => ({ ...s, open: false }))}>
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
} 