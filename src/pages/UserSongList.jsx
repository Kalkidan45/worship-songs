import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Box, Typography, TextField, Button, Select, MenuItem, List, ListItem, ListItemText, IconButton, Chip, Stack, Paper, Grid, Toolbar, Divider, Collapse } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';

import { useAppContext } from '../context/AppContext';

export default function UserSongList() {
  const { songs, categories, favorites, toggleFavorite, history, addToHistory } = useAppContext();
  const initialFilters = Object.keys(categories).reduce((acc, key) => ({ ...acc, [key]: '' }), {});
  const [filters, setFilters] = useState(initialFilters);
  const [search, setSearch] = useState('');
  const [showFavs, setShowFavs] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const filteredSongs = songs.filter((song, idx) =>
    (!search || song.title.toLowerCase().includes(search.toLowerCase())) &&
    Object.keys(filters).every(cat => !filters[cat] || song[cat] === filters[cat]) &&
    (!showFavs || favorites.includes(idx))
  );

  const handleToggleFavorite = idx => {
    toggleFavorite(idx);
  };

  return (
    <Box maxWidth={1200} mx="auto" mt={2} px={{ xs: 1, sm: 0 }}>
      <Typography variant="h5" gutterBottom>Worship Songs</Typography>
      {history && history.length > 0 && (
        <Box mb={2}>
          <Typography variant="subtitle1" mb={1}>Recently Viewed</Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {history.slice(0, 5).map(idx => songs[idx] && (
              <Chip
                key={idx}
                label={songs[idx].title}
                component="a"
                href={`/song/${idx}`}
                clickable
                color="secondary"
                variant="outlined"
              />
            ))}
          </Stack>
        </Box>
      )}

      <Paper sx={{ p: { xs: 1.5, sm: 2 }, mb: 2 }}>
        <Toolbar disableGutters sx={{ gap: 1, flexWrap: 'wrap' }}>
          <TextField
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by title..."
            variant="outlined"
            size="small"
            className="m-fullwidth"
            sx={{ width: { xs: '100%', sm: 320 } }}
          />
          <Button
            variant={showFavs ? 'contained' : 'outlined'}
            color="warning"
            startIcon={showFavs ? <StarIcon /> : <StarBorderIcon />}
            onClick={() => setShowFavs(f => !f)}
            sx={{ ml: { sm: 'auto' } }}
          >
            Favorites
          </Button>
          <Button variant="text" onClick={() => setShowFilters(v => !v)} sx={{ display: { sm: 'none' } }}>
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </Button>
          <Divider flexItem orientation="vertical" sx={{ display: { xs: 'none', sm: 'block' } }} />
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} flexWrap="wrap" sx={{ display: { xs: 'none', sm: 'flex' } }}>
            {Object.keys(categories).map(catType => (
              <Select
                key={catType}
                value={filters[catType]}
                onChange={e => setFilters(f => ({ ...f, [catType]: e.target.value }))}
                displayEmpty
                size="small"
                sx={{ minWidth: 140 }}
              >
                <MenuItem value=""><em>{catType}</em></MenuItem>
                {categories[catType].map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
              </Select>
            ))}
          </Stack>
        </Toolbar>
        <Collapse in={showFilters} sx={{ display: { sm: 'none' } }}>
          <Stack spacing={1} mt={1}>
            {Object.keys(categories).map(catType => (
              <Select
                key={catType}
                value={filters[catType]}
                onChange={e => setFilters(f => ({ ...f, [catType]: e.target.value }))}
                displayEmpty
                size="small"
                fullWidth
              >
                <MenuItem value=""><em>{catType}</em></MenuItem>
                {categories[catType].map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
              </Select>
            ))}
          </Stack>
        </Collapse>
      </Paper>

      <Grid container spacing={1.5}>
        {filteredSongs.map((song, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Paper sx={{ p: { xs: 1.5, sm: 2 }, height: '100%', display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Typography variant="subtitle1" sx={{ mr: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {song.title}
                </Typography>
                <IconButton edge="end" onClick={() => handleToggleFavorite(idx)} color={favorites.includes(idx) ? 'warning' : 'default'}>
                  {favorites.includes(idx) ? <StarIcon /> : <StarBorderIcon />}
                </IconButton>
              </Stack>
              <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                {Object.keys(categories).map(catType => song[catType] && (
                  <Chip key={catType} label={`${catType}: ${song[catType]}`} size="small" />
                ))}
              </Stack>
              <Button variant="outlined" size="small" sx={{ mt: 'auto', alignSelf: 'flex-start' }} href={`/song/${idx}`}>View</Button>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {filteredSongs.length === 0 && <Typography mt={2}>No songs found.</Typography>}
    </Box>
  );
} 