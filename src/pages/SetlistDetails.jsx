import { useParams, Link } from 'react-router-dom';

import { useAppContext } from '../context/AppContext';

export default function SetlistDetails() {
  const { setlists, songs, categories, updateSetlist, addSongToSetlist, removeSongFromSetlist, reorderSetlistSongs } = useAppContext();
  const { id } = useParams();
  const idx = parseInt(id, 10);
  const setlist = setlists[idx];
  if (!setlist) return <div style={{maxWidth: 700, margin: '2rem auto'}}><Link to="/setlists">&larr; Back</Link><h2>Setlist not found.</h2></div>;

  const addSong = async (songIdx) => {
    if (!setlist.songs.includes(songIdx)) {
      try {
        await addSongToSetlist(setlist._id, songIdx);
      } catch (error) {
        console.error('Failed to add song to setlist:', error);
      }
    }
  };
  
  const removeSong = async (songIdx) => {
    try {
      await removeSongFromSetlist(setlist._id, songIdx);
    } catch (error) {
      console.error('Failed to remove song from setlist:', error);
    }
  };
  
  const moveSong = async (songIdx, direction) => {
    const pos = setlist.songs.indexOf(songIdx);
    if (pos === -1) return;
    const newPos = pos + direction;
    if (newPos < 0 || newPos >= setlist.songs.length) return;
    const newOrder = [...setlist.songs];
    const [removed] = newOrder.splice(pos, 1);
    newOrder.splice(newPos, 0, removed);
    try {
      await reorderSetlistSongs(setlist._id, newOrder);
    } catch (error) {
      console.error('Failed to reorder setlist songs:', error);
    }
  };

  const handlePrint = () => {
    window.print();
  };
  const handleExport = () => {
    const data = {
      name: setlist.name,
      songs: setlist.songs.map(i => songs[i]).filter(Boolean),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${setlist.name.replace(/[^a-z0-9_-]+/gi, '-') || 'setlist'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{maxWidth: 700, margin: '2rem auto'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12}}>
        <Link to="/setlists">&larr; Back to Setlists</Link>
        <div style={{marginLeft: 'auto', display: 'flex', gap: 8}}>
          <button onClick={handleExport}>Export JSON</button>
          <button onClick={handlePrint}>Print</button>
        </div>
      </div>
      <h2>{setlist.name}</h2>
      <h3>Songs in Setlist</h3>
      <ul style={{padding: 0}}>
        {setlist.songs.length === 0 && <li>No songs in setlist.</li>}
        {setlist.songs.map(songIdx => (
          <li key={songIdx} style={{marginBottom: 8, listStyle: 'none', display: 'flex', alignItems: 'center', gap: 8}}>
            <span style={{flex: 1}}>
              <Link to={`/song/${songIdx}`}>{songs[songIdx]?.title || 'Unknown Song'}</Link>
            </span>
            <div style={{display: 'flex', gap: 6}}>
              <button onClick={() => moveSong(songIdx, -1)} title="Move up">↑</button>
              <button onClick={() => moveSong(songIdx, 1)} title="Move down">↓</button>
              <button onClick={() => removeSong(songIdx)} style={{marginLeft: 4}}>Remove</button>
            </div>
          </li>
        ))}
      </ul>
      <h3>Add Song to Setlist</h3>
      <ul style={{padding: 0}}>
        {songs.map((song, i) => !setlist.songs.includes(i) && (
          <li key={i} style={{marginBottom: 8, listStyle: 'none', display: 'flex', alignItems: 'center', gap: 8}}>
            <span style={{flex: 1}}>{song.title}</span>
            <button onClick={() => addSong(i)}>Add</button>
          </li>
        ))}
      </ul>
    </div>
  );
} 