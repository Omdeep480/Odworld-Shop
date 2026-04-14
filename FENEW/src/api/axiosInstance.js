import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:8080/api'
});

axiosInstance.interceptors.request.use((config) => {
  const auth = localStorage.getItem('odworldshop_auth');
  if (auth) {
    const parsed = JSON.parse(auth);
    if (parsed?.token) {
      config.headers.Authorization = `Bearer ${parsed.token}`;
    }
  }
  return config;
});

export default axiosInstance;
