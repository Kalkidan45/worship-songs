import { List, ListItem, ListItemIcon, ListItemText, Button, Box } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import QueueMusicIcon from '@mui/icons-material/QueueMusic';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import LogoutIcon from '@mui/icons-material/Logout';
import LoginIcon from '@mui/icons-material/Login';
import { useNavigate } from 'react-router-dom';
import SettingsIcon from '@mui/icons-material/Settings';
import PlaylistPlayIcon from '@mui/icons-material/PlaylistPlay';

export default function AppDrawer({ isAdmin, setIsAdmin, onClose }) {
  const navigate = useNavigate();
  const handleLogout = () => {
    setIsAdmin(false, null);
    navigate('/');
    if (onClose) onClose();
  };
  return (
    <Box sx={{ width: 260 }} role="presentation" onClick={onClose}>
      <List>
        <ListItem button onClick={() => { navigate('/'); if (onClose) onClose(); }}>
          <ListItemIcon><HomeIcon /></ListItemIcon>
          <ListItemText primary="Songs" />
        </ListItem>
        <ListItem button onClick={() => { navigate('/setlists'); if (onClose) onClose(); }}>
          <ListItemIcon><PlaylistPlayIcon /></ListItemIcon>
          <ListItemText primary="Setlists" />
        </ListItem>
        {isAdmin && (
          <>
            <ListItem button onClick={() => { navigate('/admin/categories'); if (onClose) onClose(); }}>
              <ListItemIcon><AdminPanelSettingsIcon /></ListItemIcon>
              <ListItemText primary="Manage Categories" />
            </ListItem>
            <ListItem button onClick={() => { navigate('/admin/songs'); if (onClose) onClose(); }}>
              <ListItemIcon><QueueMusicIcon /></ListItemIcon>
              <ListItemText primary="Manage Songs" />
            </ListItem>
          </>
        )}
        <ListItem button onClick={() => { navigate('/settings'); if (onClose) onClose(); }}>
          <ListItemIcon><SettingsIcon /></ListItemIcon>
          <ListItemText primary="Settings" />
        </ListItem>
      </List>
      <Box sx={{ mt: 2, px: 2 }}>
        {isAdmin ? (
          <Button variant="contained" color="secondary" fullWidth startIcon={<LogoutIcon />} onClick={handleLogout}>
            Logout
          </Button>
        ) : (
          <Button variant="contained" color="secondary" fullWidth startIcon={<LoginIcon />} sx={{ fontWeight: 700 }} onClick={() => { navigate('/admin/login'); if (onClose) onClose(); }}>
            Admin Login
          </Button>
        )}
      </Box>
    </Box>
  );
} 