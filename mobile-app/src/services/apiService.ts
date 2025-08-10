import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`Making request to: ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`Response from ${response.config.url}:`, response.status);
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const authService = {
  login: async (email: string, password: string) => {
    const response = await api.post('/api/login', { email, password });
    return response.data;
  },

  register: async (userData: any) => {
    const response = await api.post('/api/register', userData);
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get('/api/user');
    return response.data;
  },

  logout: async () => {
    const response = await api.post('/api/logout');
    return response.data;
  },
};

export const artworkService = {
  getArtworks: async (filters?: any) => {
    const params = new URLSearchParams(filters).toString();
    const response = await api.get(`/api/artworks?${params}`);
    return response.data;
  },

  getArtwork: async (id: string) => {
    const response = await api.get(`/api/artworks/${id}`);
    return response.data;
  },
};

export const heritageService = {
  getHeritageItems: async (category?: string) => {
    const params = category ? `?category=${category}` : '';
    const response = await api.get(`/api/heritage${params}`);
    return response.data;
  },
};

export default api;