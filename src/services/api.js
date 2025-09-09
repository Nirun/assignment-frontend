import axios from 'axios';
import config from '../config';

// Base API configuration
const API_BASE_URL = config.API_BASE_URL;

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  login: (credentials) => apiClient.post('/auth/login', credentials),
  register: (userData) => apiClient.post('/auth/register', userData),
};

// Campaign API calls
export const campaignAPI = {
  getAll: () => apiClient.get('/campaigns'),
  getById: async (id) => {
    // Since there's no direct getById endpoint, we get all campaigns and filter by ID
    const response = await apiClient.get('/campaigns');
    const campaign = response.data.find(c => c.campaign_id === parseInt(id));
    if (!campaign) {
      throw new Error('Campaign not found');
    }
    return { data: campaign };
  },
  getBySlug: (slug) => apiClient.get(`/campaigns/${slug}`),
  create: (campaignData) => apiClient.post('/campaigns', campaignData),
  update: (id, campaignData) => apiClient.put(`/campaigns/${id}`, campaignData),
  delete: (id) => apiClient.delete(`/campaigns/${id}`),
};

// User API calls
export const userAPI = {
  getAll: () => apiClient.get('/users'),
  getById: (id) => apiClient.get(`/users/${id}`),
  update: (id, userData) => apiClient.put(`/users/${id}`, userData),
  delete: (id) => apiClient.delete(`/users/${id}`),
};

export default apiClient;
