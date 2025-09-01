import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import apiService from '../services/api.js';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // State
  const [songs, setSongs] = useState([]);
  const [categories, setCategories] = useState({});
  const [setlists, setSetlists] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [history, setHistory] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load initial data
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Load categories and convert to the format expected by the app
        const categoriesData = await apiService.getCategories();
        const categoriesMap = {};
        categoriesData.forEach(cat => {
          categoriesMap[cat.name] = cat.values;
        });
        setCategories(categoriesMap);

        // Load songs
        const songsData = await apiService.getSongs();
        setSongs(songsData);

        // Load setlists
        const setlistsData = await apiService.getSetlists();
        setSetlists(setlistsData);

        // Load user preferences from localStorage (these can stay local)
        const storedFavorites = localStorage.getItem('favorites');
        if (storedFavorites) {
          setFavorites(JSON.parse(storedFavorites));
        }

        const storedHistory = localStorage.getItem('history');
        if (storedHistory) {
          setHistory(JSON.parse(storedHistory));
        }

        const storedIsAdmin = localStorage.getItem('isAdmin');
        if (storedIsAdmin) {
          setIsAdmin(JSON.parse(storedIsAdmin));
        }

        const storedAdminUser = localStorage.getItem('adminUser');
        if (storedAdminUser) {
          setAdminUser(JSON.parse(storedAdminUser));
        }

      } catch (err) {
        console.error('Failed to load initial data:', err);
        setError('Failed to load data from server');
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, []);

  // Songs operations
  const addSong = useCallback(async (songData) => {
    try {
      const newSong = await apiService.createSong(songData);
      setSongs(prev => [newSong, ...prev]);
      return newSong;
    } catch (err) {
      console.error('Failed to add song:', err);
      throw err;
    }
  }, []);

  const updateSong = useCallback(async (id, songData) => {
    try {
      const updatedSong = await apiService.updateSong(id, songData);
      setSongs(prev => prev.map(song => song._id === id ? updatedSong : song));
      return updatedSong;
    } catch (err) {
      console.error('Failed to update song:', err);
      throw err;
    }
  }, []);

  const deleteSong = useCallback(async (id) => {
    try {
      await apiService.deleteSong(id);
      setSongs(prev => prev.filter(song => song._id !== id));
    } catch (err) {
      console.error('Failed to delete song:', err);
      throw err;
    }
  }, []);

  // Categories operations
  const addCategory = useCallback(async (categoryData) => {
    try {
      const newCategory = await apiService.createCategory(categoryData);
      setCategories(prev => ({
        ...prev,
        [newCategory.name]: newCategory.values
      }));
      return newCategory;
    } catch (err) {
      console.error('Failed to add category:', err);
      throw err;
    }
  }, []);

  const updateCategory = useCallback(async (id, categoryData) => {
    try {
      const updatedCategory = await apiService.updateCategory(id, categoryData);
      setCategories(prev => ({
        ...prev,
        [updatedCategory.name]: updatedCategory.values
      }));
      return updatedCategory;
    } catch (err) {
      console.error('Failed to update category:', err);
      throw err;
    }
  }, []);

  const deleteCategory = useCallback(async (id) => {
    try {
      await apiService.deleteCategory(id);
      // Note: We'd need to know the category name to remove it from state
      // For now, we'll reload categories
      const categoriesData = await apiService.getCategories();
      const categoriesMap = {};
      categoriesData.forEach(cat => {
        categoriesMap[cat.name] = cat.values;
      });
      setCategories(categoriesMap);
    } catch (err) {
      console.error('Failed to delete category:', err);
      throw err;
    }
  }, []);

  // Setlists operations
  const addSetlist = useCallback(async (setlistData) => {
    try {
      const newSetlist = await apiService.createSetlist(setlistData);
      setSetlists(prev => [newSetlist, ...prev]);
      return newSetlist;
    } catch (err) {
      console.error('Failed to add setlist:', err);
      throw err;
    }
  }, []);

  const updateSetlist = useCallback(async (id, setlistData) => {
    try {
      const updatedSetlist = await apiService.updateSetlist(id, setlistData);
      setSetlists(prev => prev.map(setlist => setlist._id === id ? updatedSetlist : setlist));
      return updatedSetlist;
    } catch (err) {
      console.error('Failed to update setlist:', err);
      throw err;
    }
  }, []);

  const deleteSetlist = useCallback(async (id) => {
    try {
      await apiService.deleteSetlist(id);
      setSetlists(prev => prev.filter(setlist => setlist._id !== id));
    } catch (err) {
      console.error('Failed to delete setlist:', err);
      throw err;
    }
  }, []);

  const addSongToSetlist = useCallback(async (setlistId, songId) => {
    try {
      const updatedSetlist = await apiService.addSongToSetlist(setlistId, songId);
      setSetlists(prev => prev.map(setlist => setlist._id === setlistId ? updatedSetlist : setlist));
      return updatedSetlist;
    } catch (err) {
      console.error('Failed to add song to setlist:', err);
      throw err;
    }
  }, []);

  const removeSongFromSetlist = useCallback(async (setlistId, songId) => {
    try {
      const updatedSetlist = await apiService.removeSongFromSetlist(setlistId, songId);
      setSetlists(prev => prev.map(setlist => setlist._id === setlistId ? updatedSetlist : setlist));
      return updatedSetlist;
    } catch (err) {
      console.error('Failed to remove song from setlist:', err);
      throw err;
    }
  }, []);

  const reorderSetlistSongs = useCallback(async (setlistId, order) => {
    try {
      const updatedSetlist = await apiService.reorderSetlistSongs(setlistId, order);
      setSetlists(prev => prev.map(setlist => setlist._id === setlistId ? updatedSetlist : setlist));
      return updatedSetlist;
    } catch (err) {
      console.error('Failed to reorder setlist songs:', err);
      throw err;
    }
  }, []);

  // User preferences (these stay in localStorage)
  const toggleFavorite = useCallback((songId) => {
    setFavorites(prev => {
      const newFavorites = prev.includes(songId) 
        ? prev.filter(id => id !== songId)
        : [...prev, songId];
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
      return newFavorites;
    });
  }, []);

  const addToHistory = useCallback((songId) => {
    setHistory(prev => {
      const newHistory = [songId, ...prev.filter(id => id !== songId)].slice(0, 10);
      localStorage.setItem('history', JSON.stringify(newHistory));
      return newHistory;
    });
  }, []);

  const setAdminStatus = useCallback((status, username = null) => {
    setIsAdmin(status);
    setAdminUser(username);
    localStorage.setItem('isAdmin', JSON.stringify(status));
    localStorage.setItem('adminUser', JSON.stringify(username));
  }, []);

  const value = {
    // State
    songs,
    categories,
    setlists,
    favorites,
    history,
    isAdmin,
    adminUser,
    loading,
    error,
    
    // Songs operations
    addSong,
    updateSong,
    deleteSong,
    
    // Categories operations
    addCategory,
    updateCategory,
    deleteCategory,
    
    // Setlists operations
    addSetlist,
    updateSetlist,
    deleteSetlist,
    addSongToSetlist,
    removeSongFromSetlist,
    reorderSetlistSongs,
    
    // User preferences
    toggleFavorite,
    addToHistory,
    setAdminStatus,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}; 