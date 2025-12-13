import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth token handling
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('token', token);
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
  }
};

export const getAuthToken = () => localStorage.getItem('token');

// Initialize header from storage on load
const existing = getAuthToken();
if (existing) api.defaults.headers.common['Authorization'] = `Bearer ${existing}`;

export const getCurrentUser = () => {
  try {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const setCurrentUser = (user) => {
  if (user) localStorage.setItem('user', JSON.stringify(user));
  else localStorage.removeItem('user');
};

// Auth endpoints
export const register = async (email, password) => {
  const res = await api.post('/auth/register', { email, password });
  return res.data; // contains message and verifyUrl (in dev)
};

export const login = async (email, password) => {
  const res = await api.post('/auth/login', { email, password });
  const { token, user } = res.data;
  setAuthToken(token);
  setCurrentUser(user);
  return { token, user };
};

export const verifyEmail = async (token) => {
  const res = await api.get(`/auth/verify`, { params: { token } });
  return res.data;
};

// Password reset helpers
export const requestPasswordReset = async (email) => {
  const res = await api.post('/auth/request-reset', { email });
  return res.data;
};

export const resetPassword = async (token, newPassword) => {
  const res = await api.post('/auth/reset', { token, newPassword });
  return res.data;
};

export const fetchPGListings = async (filters = {}) => {
  try {
    const response = await api.get('/pglistings', { params: filters });
    return response.data;
  } catch (error) {
    console.error('Error fetching PG listings:', error);
    throw error;
  }
};

export const fetchPGListingById = async (id) => {
  try {
    const response = await api.get(`/pglistings/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching PG listing:', error);
    throw error;
  }
};

export const ratePGListing = async (id, userId, value) => {
  try {
    const response = await api.post(`/pglistings/${id}/rate`, { userId, value });
    return response.data;
  } catch (error) {
    console.error('Error rating PG listing:', error);
    throw error;
  }
};

export const createPGListing = async (listingData) => {
  try {
    const response = await api.post('/pglistings', listingData);
    return response.data;
  } catch (error) {
    console.error('Error creating PG listing:', error);
    throw error;
  }
};

export const deletePGListing = async (id) => {
  const res = await api.delete(`/pglistings/${id}`);
  return res.data;
};

export const getMyPGListings = async () => {
  const res = await api.get('/pglistings/mine');
  return res.data;
};

export const fetchRoommatePosts = async (filters = {}) => {
  try {
    const response = await api.get('/roommates', { params: filters });
    return response.data;
  } catch (error) {
    console.error('Error fetching roommate posts:', error);
    throw error;
  }
};

export const createRoommatePost = async (postData) => {
  try {
    const response = await api.post('/roommates', postData);
    return response.data;
  } catch (error) {
    console.error('Error creating roommate post:', error);
    throw error;
  }
};

export const deleteRoommatePost = async (id) => {
  const res = await api.delete(`/roommates/${id}`);
  return res.data;
};

export const getMyRoommatePosts = async () => {
  const res = await api.get('/roommates/mine');
  return res.data;
};

export const getPGCount = async () => {
  try {
    const response = await api.get('/pglistings/stats/count');
    return response.data.count;
  } catch (error) {
    console.error('Error fetching PG count:', error);
    return 0;
  }
};

export const getRoommateCount = async () => {
  try {
    const response = await api.get('/roommates/stats/count');
    return response.data.count;
  } catch (error) {
    console.error('Error fetching roommate count:', error);
    return 0;
  }
};

export default api;
