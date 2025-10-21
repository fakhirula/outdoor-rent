import axios from 'axios';

const url = 'http://outdoorrent-be.test';

export const API = axios.create({
  baseURL: `${url}/api/v1`,
});

// Inject Authorization header before every request
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Untuk akses gambar item
export const itemStorage = `${url}/storage/items`;