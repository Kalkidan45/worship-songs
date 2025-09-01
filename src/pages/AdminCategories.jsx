import { useState } from 'react';
import { Box, Typography, Paper, Button, TextField, Select, MenuItem, Stack, Snackbar, Alert, FormControl, InputLabel, Container, Grid, List, ListItem, ListItemText, IconButton, Divider, Dialog, DialogTitle, DialogContent, DialogActions, InputAdornment, Chip } from '@mui/material';
import { ListItemButton, Tooltip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import Badge from '@mui/material/Badge';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { Collapse } from '@mui/material';

import { useAppContext } from '../context/AppContext';

export default function AdminCategories() {
  const { categories, addCategory, updateCategory, deleteCategory, isAdmin, setCategories } = useAppContext();
  const [selectedType, setSelectedType] = useState(Object.keys(categories)[0]);
  const [newCat, setNewCat] = useState('');
  const [editIdx, setEditIdx] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [catTypes, setCatTypes] = useState(Object.keys(categories));
  const [search, setSearch] = useState('');
  const [showTypesMobile, setShowTypesMobile] = useState(false);

  // Type dialogs
  const [isAddTypeOpen, setIsAddTypeOpen] = useState(false);
  const [isRenameTypeOpen, setIsRenameTypeOpen] = useState(false);
  const [isDeleteTypeOpen, setIsDeleteTypeOpen] = useState(false);
  const [newType, setNewType] = useState('');
  const [renameTypeValue, setRenameTypeValue] = useState('');
  const [typeToEditIdx, setTypeToEditIdx] = useState(null);
  const [typeToDeleteIdx, setTypeToDeleteIdx] = useState(null);

  if (!isAdmin) {
    return <Box maxWidth={500} mx="auto" mt={5}><Alert severity="error">Admin access required to manage categories.</Alert></Box>;
  }

  const handleAddCategory = () => {
    if (!newCat.trim()) {
      setSnackbar({ open: true, message: 'Category name required', severity: 'error' });
      return;
    }
    addCategory(selectedType, newCat.trim());
    setNewCat('');
    setSnackbar({ open: true, message: 'Category added!', severity: 'success' });
  };

  const startEdit = idx => {
    setEditIdx(idx);
    setEditValue(categories[selectedType][idx]);
  };
  const saveEdit = idx => {
    if (!editValue.trim()) {
      setSnackbar({ open: true, message: 'Category name required', severity: 'error' });
      return;
    }
    updateCategory(selectedType, idx, editValue.trim());
    setEditIdx(null);
    setEditValue('');
    setSnackbar({ open: true, message: 'Category updated!', severity: 'success' });
  };
  const handleDeleteCategory = idx => {
    deleteCategory(selectedType, idx);
    setSnackbar({ open: true, message: 'Category deleted!', severity: 'success' });
  };

  // Type management
  const openAddType = () => { setNewType(''); setIsAddTypeOpen(true); };
  const handleAddType = () => {
    const value = newType.trim();
    if (!value) {
      setSnackbar({ open: true, message: 'Type name required', severity: 'error' });
      return;
    }
    if (catTypes.includes(value)) {
      setSnackbar({ open: true, message: 'Type already exists', severity: 'error' });
      return;
    }
    setCatTypes(types => [...types, value]);
    setCategories(prev => ({ ...prev, [value]: [] }));
    setSelectedType(value);
    setIsAddTypeOpen(false);
    setSnackbar({ open: true, message: 'Type added!', severity: 'success' });
  };
  const openRenameType = (idx) => {
    setTypeToEditIdx(idx);
    setRenameTypeValue(catTypes[idx]);
    setIsRenameTypeOpen(true);
  };
  const handleSaveRenameType = () => {
    const value = renameTypeValue.trim();
    if (!value) {
      setSnackbar({ open: true, message: 'Type name required', severity: 'error' });
      return;
    }
    const oldType = catTypes[typeToEditIdx];
    const updatedTypes = catTypes.map((t, i) => i === typeToEditIdx ? value : t);
    setCatTypes(updatedTypes);
    setCategories(prev => {
      const newCats = { ...prev };
      newCats[value] = newCats[oldType] || [];
      delete newCats[oldType];
      return newCats;
    });
    if (selectedType === oldType) setSelectedType(value);
    setIsRenameTypeOpen(false);
    setSnackbar({ open: true, message: 'Type updated!', severity: 'success' });
  };
  const openDeleteType = (idx) => {
    setTypeToDeleteIdx(idx);
    setIsDeleteTypeOpen(true);
  };
  const handleConfirmDeleteType = () => {
    const type = catTypes[typeToDeleteIdx];
    setCatTypes(types => types.filter((_, i) => i !== typeToDeleteIdx));
    setCategories(prev => {
      const newCats = { ...prev };
      delete newCats[type];
      return newCats;
    });
    const next = catTypes.filter((_, i) => i !== typeToDeleteIdx)[0] || '';
    setSelectedType(next);
    setIsDeleteTypeOpen(false);
    setSnackbar({ open: true, message: 'Type deleted!', severity: 'success' });
  };

  const filteredCategories = (categories[selectedType] || []).filter(c =>
    !search || c.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Container maxWidth="lg" sx={{ my: { xs: 2, md: 4 }, px: { xs: 1, md: 2 } }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{ xs: 'stretch', sm: 'center' }} justifyContent="space-between" mb={1.5}>
        <Typography variant="h5">Manage Categories</Typography>
        <Button variant="text" startIcon={showTypesMobile ? <ExpandLessIcon /> : <ExpandMoreIcon />} onClick={() => setShowTypesMobile(v => !v)} sx={{ display: { md: 'none' }, alignSelf: { xs: 'flex-end', sm: 'auto' } }}>
          {showTypesMobile ? 'Hide Types' : 'Show Types'}
        </Button>
      </Stack>
      <Grid container spacing={3}>
        {/* Left: Types */}
        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ p: { xs: 1.5, md: 2 }, display: { xs: 'none', md: 'block' }, position: { md: 'sticky' }, top: { md: 88 } }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" mb={1}>
              <Typography variant="h6">Category Types</Typography>
              <Button startIcon={<AddIcon />} variant="contained" size="small" onClick={openAddType}>Add</Button>
            </Stack>
            <Divider sx={{ mb: 1 }} />
            <List dense sx={{ maxHeight: { md: 'calc(100vh - 200px)' }, overflowY: 'auto' }}>
              {catTypes.map((type, idx) => (
                <ListItem key={type} disableGutters secondaryAction={
                  <Stack direction="row" spacing={0.5}>
                    <Tooltip title="Rename">
                      <IconButton size="small" onClick={(e) => { e.stopPropagation(); openRenameType(idx); }} aria-label="Rename type"><EditIcon fontSize="small" /></IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton size="small" color="error" onClick={(e) => { e.stopPropagation(); openDeleteType(idx); }} aria-label="Delete type"><DeleteIcon fontSize="small" /></IconButton>
                    </Tooltip>
                  </Stack>
                }>
                  <ListItemButton selected={type === selectedType} onClick={() => setSelectedType(type)} sx={{ borderRadius: 1 }}>
                    <ListItemText primary={type} />
                    <Chip size="small" label={(categories[type] || []).length} variant="outlined" />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Paper>
          {/* Mobile Collapsible Types */}
          <Collapse in={showTypesMobile} sx={{ display: { md: 'none' } }}>
            <Paper elevation={1} sx={{ p: 1.5, mb: 2 }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between" mb={1}>
                <Typography variant="subtitle1">Category Types</Typography>
                <Button startIcon={<AddIcon />} variant="contained" size="small" onClick={openAddType}>Add</Button>
              </Stack>
              <Divider sx={{ mb: 1 }} />
              <List dense>
                {catTypes.map((type, idx) => (
                  <ListItem key={type} disableGutters secondaryAction={
                    <Stack direction="row" spacing={0.5}>
                      <IconButton size="small" onClick={(e) => { e.stopPropagation(); openRenameType(idx); }} aria-label="Rename type"><EditIcon fontSize="small" /></IconButton>
                      <IconButton size="small" color="error" onClick={(e) => { e.stopPropagation(); openDeleteType(idx); }} aria-label="Delete type"><DeleteIcon fontSize="small" /></IconButton>
                    </Stack>
                  }>
                    <ListItemButton selected={type === selectedType} onClick={() => setSelectedType(type)} sx={{ borderRadius: 1 }}>
                      <ListItemText primary={type} />
                      <Chip size="small" label={(categories[type] || []).length} variant="outlined" />
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Collapse>
        </Grid>

        {/* Right: Categories */}
        <Grid item xs={12} md={8}>
          <Paper elevation={3} sx={{ p: { xs: 1.5, md: 2 } }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems={{ xs: 'stretch', sm: 'center' }} justifyContent="space-between" mb={1.5}>
              <Typography variant="subtitle1">Values for {selectedType || '...'}</Typography>
              <TextField
                placeholder="Search values"
                value={search}
                onChange={e => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: <InputAdornment position="start">🔎</InputAdornment>
                }}
                size="small"
                sx={{ width: { xs: '100%', sm: 280 } }}
              />
            </Stack>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} mb={1.5}>
              <TextField
                label={`Add new ${selectedType || 'value'}`}
                value={newCat}
                onChange={e => setNewCat(e.target.value)}
                fullWidth
                size="small"
              />
              <Button onClick={handleAddCategory} variant="contained" startIcon={<AddIcon />} size="small">Add</Button>
            </Stack>

            <Divider sx={{ mb: 1.5 }} />

            {filteredCategories.length === 0 ? (
              <Typography color="text.secondary">No values yet. Add your first one above.</Typography>
            ) : (
              <TableContainer>
                <Table size="small" sx={{ minWidth: 480, '& td, & th': { py: { xs: 0.75, sm: 1 } } }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Value</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredCategories.map((cat, idx) => {
                      const originalIdx = (categories[selectedType] || []).indexOf(cat);
                      const isEditing = editIdx === originalIdx;
                      return (
                        <TableRow key={`${cat}-${idx}`} hover>
                          <TableCell sx={{ width: '70%' }}>
                            {isEditing ? (
                              <TextField size="small" value={editValue} onChange={e => setEditValue(e.target.value)} fullWidth />
                            ) : (
                              <Typography>{cat}</Typography>
                            )}
                          </TableCell>
                          <TableCell align="right">
                            {isEditing ? (
                              <Stack direction="row" spacing={1} justifyContent="flex-end">
                                <Button size="small" variant="contained" onClick={() => saveEdit(originalIdx)}>Save</Button>
                                <Button size="small" variant="text" onClick={() => { setEditIdx(null); setEditValue(''); }}>Cancel</Button>
                              </Stack>
                            ) : (
                              <Stack direction="row" spacing={1} justifyContent="flex-end">
                                <Tooltip title="Edit">
                                  <IconButton size="small" onClick={() => startEdit(originalIdx)} aria-label="Edit value"><EditIcon fontSize="small" /></IconButton>
                                </Tooltip>
                                <Tooltip title="Delete">
                                  <IconButton size="small" color="error" onClick={() => handleDeleteCategory(originalIdx)} aria-label="Delete value"><DeleteIcon fontSize="small" /></IconButton>
                                </Tooltip>
                              </Stack>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Paper>
        </Grid>
      </Grid>

      {/* Add Type Dialog */}
      <Dialog open={isAddTypeOpen} onClose={() => setIsAddTypeOpen(false)}>
        <DialogTitle>Add Category Type</DialogTitle>
        <DialogContent>
          <TextField autoFocus margin="dense" label="Type name" fullWidth value={newType} onChange={e => setNewType(e.target.value)} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsAddTypeOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddType}>Add</Button>
        </DialogActions>
      </Dialog>

      {/* Rename Type Dialog */}
      <Dialog open={isRenameTypeOpen} onClose={() => setIsRenameTypeOpen(false)}>
        <DialogTitle>Rename Category Type</DialogTitle>
        <DialogContent>
          <TextField autoFocus margin="dense" label="New type name" fullWidth value={renameTypeValue} onChange={e => setRenameTypeValue(e.target.value)} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsRenameTypeOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveRenameType}>Save</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Type Confirm */}
      <Dialog open={isDeleteTypeOpen} onClose={() => setIsDeleteTypeOpen(false)}>
        <DialogTitle>Delete Category Type</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this type? This action cannot be undone.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsDeleteTypeOpen(false)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={handleConfirmDeleteType}>Delete</Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar(s => ({ ...s, open: false }))}>
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>{snackbar.message}</Alert>
      </Snackbar>
    </Container>
  );
} 