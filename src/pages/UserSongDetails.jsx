import { useParams, Link } from 'react-router-dom';
import { useRef, useEffect, useState } from 'react';
import { Box, Typography, Button, IconButton, Stack, Chip, Paper, Divider, Tooltip } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PrintIcon from '@mui/icons-material/Print';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';

import { useAppContext } from '../context/AppContext';

export default function UserSongDetails() {
  const { songs, categories, favorites, toggleFavorite, history, addToHistory } = useAppContext();
  const { id } = useParams();
  const song = songs[parseInt(id, 10)];
  const idx = parseInt(id, 10);
  const printRef = useRef();

  useEffect(() => {
    if (!isNaN(idx) && song) {
      addToHistory(idx);
    }
    // eslint-disable-next-line
  }, [idx, song, addToHistory]);
  if (!song) return <Box maxWidth={480} mx="auto" mt={3}><Typography>Song not found.</Typography></Box>;

  const related = songs.filter((s, i) => i !== idx &&
    Object.keys(categories).every(cat => (s[cat] || '') === (song[cat] || ''))
  ).slice(0, 8);

  const handlePrint = () => { window.print(); };
  const handleToggleFavorite = () => { toggleFavorite(idx); };

  return (
    <Box maxWidth={480} mx="auto" mt={2} px={{ xs: 1, sm: 0 }}>
      <Stack direction="row" alignItems="center" spacing={1} mb={1.5}>
        <Button size="small" component={Link} to="/" startIcon={<ArrowBackIcon />}>Back</Button>
        <Tooltip title="Print"><IconButton size="small" onClick={handlePrint}><PrintIcon /></IconButton></Tooltip>
        <Tooltip title={favorites.includes(idx) ? 'Unfavorite' : 'Favorite'}>
          <IconButton size="small" onClick={handleToggleFavorite} color={favorites.includes(idx) ? 'warning' : 'default'}>
            {favorites.includes(idx) ? <StarIcon /> : <StarBorderIcon />}
          </IconButton>
        </Tooltip>
      </Stack>
      <Paper ref={printRef} sx={{ p: { xs: 1.5, sm: 2 }, mb: 2 }} className="print-song">
        <Typography variant="h5" gutterBottom>{song.title}</Typography>
        <Box my={1.5}>
          <b>Categories:</b>{' '}
          {Object.keys(categories).map(cat => song[cat] && (
            <Chip key={cat} label={`${cat}: ${song[cat]}`} size="small" sx={{ mr: 0.5, mb: 0.5 }} />
          ))}
        </Box>
        <Divider sx={{ my: 1.5 }} />
        <Box component="pre" sx={{ background: '#f7f7fa', p: 1.5, borderRadius: 2, fontFamily: 'inherit', whiteSpace: 'pre-wrap' }}>{song.lyrics}</Box>
      </Paper>
      <Divider sx={{ my: 2 }} />
      <Typography variant="subtitle1" gutterBottom>Similar Songs</Typography>
      {related.length === 0 ? (
        <Typography color="text.secondary">No similar songs found.</Typography>
      ) : (
        <Stack direction="row" spacing={1} flexWrap="wrap">
          {related.map((s, i) => (
            <Chip key={`${s.title}-${i}`} label={s.title} component="a" href={`/song/${songs.indexOf(s)}`} clickable variant="outlined" />
          ))}
        </Stack>
      )}
    </Box>
  );
} 