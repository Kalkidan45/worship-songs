// Use environment variable for API base URL
const API_BASE_URL = import.meta.env.VITE_API_URL || '';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Songs API
  async getSongs() {
    return this.request('/songs');
  }

  async getSong(id) {
    return this.request(`/songs/${id}`);
  }

  async createSong(songData) {
    return this.request('/songs', {
      method: 'POST',
      body: JSON.stringify(songData),
    });
  }

  async updateSong(id, songData) {
    return this.request(`/songs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(songData),
    });
  }

  async deleteSong(id) {
    return this.request(`/songs/${id}`, {
      method: 'DELETE',
    });
  }

  // Categories API
  async getCategories() {
    return this.request('/categories');
  }

  async createCategory(categoryData) {
    return this.request('/categories', {
      method: 'POST',
      body: JSON.stringify(categoryData),
    });
  }

  async updateCategory(id, categoryData) {
    return this.request(`/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(categoryData),
    });
  }

  async deleteCategory(id) {
    return this.request(`/categories/${id}`, {
      method: 'DELETE',
    });
  }

  // Setlists API
  async getSetlists() {
    return this.request('/setlists');
  }

  async getSetlist(id) {
    return this.request(`/setlists/${id}`);
  }

  async createSetlist(setlistData) {
    return this.request('/setlists', {
      method: 'POST',
      body: JSON.stringify(setlistData),
    });
  }

  async updateSetlist(id, setlistData) {
    return this.request(`/setlists/${id}`, {
      method: 'PUT',
      body: JSON.stringify(setlistData),
    });
  }

  async deleteSetlist(id) {
    return this.request(`/setlists/${id}`, {
      method: 'DELETE',
    });
  }

  async addSongToSetlist(setlistId, songId) {
    return this.request(`/setlists/${setlistId}/songs`, {
      method: 'POST',
      body: JSON.stringify({ songId }),
    });
  }

  async removeSongFromSetlist(setlistId, songId) {
    return this.request(`/setlists/${setlistId}/songs/${songId}`, {
      method: 'DELETE',
    });
  }

  async reorderSetlistSongs(setlistId, order) {
    return this.request(`/setlists/${setlistId}/reorder`, {
      method: 'POST',
      body: JSON.stringify({ order }),
    });
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }
}

export const apiService = new ApiService();
export default apiService; 