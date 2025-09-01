import { useState } from 'react';
import { Link } from 'react-router-dom';

import { useAppContext } from '../context/AppContext';

export default function SetlistList() {
  const { setlists, addSetlist, deleteSetlist } = useAppContext();
  const [newName, setNewName] = useState('');

  const handleAddSetlist = async () => {
    if (!newName.trim()) return;
    try {
      await addSetlist({ name: newName.trim(), songs: [] });
      setNewName('');
    } catch (error) {
      console.error('Failed to add setlist:', error);
    }
  };

  const handleDeleteSetlist = async (id) => {
    try {
      await deleteSetlist(id);
    } catch (error) {
      console.error('Failed to delete setlist:', error);
    }
  };

  return (
    <div style={{maxWidth: 600, margin: '2rem auto'}}>
      <h2>Setlists</h2>
      <div style={{marginBottom: 16}}>
        <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="New setlist name" />
        <button onClick={handleAddSetlist}>Add</button>
      </div>
      <ul style={{padding: 0}}>
        {setlists.map((setlist, idx) => (
          <li key={setlist.name} style={{marginBottom: 8, listStyle: 'none'}}>
            <Link to={`/setlist/${idx}`}>{setlist.name}</Link>
            <button onClick={() => handleDeleteSetlist(setlist._id)} style={{marginLeft: 8}}>Delete</button>
          </li>
        ))}
        {setlists.length === 0 && <li>No setlists yet.</li>}
      </ul>
    </div>
  );
} 