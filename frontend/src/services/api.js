import axios from 'axios';
import toast from 'react-hot-toast';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10 seconds timeout
});

// Request interceptor
api.interceptors.request.use(
    (config) => {
        // You can add auth tokens here if needed in future
        // const token = localStorage.getItem('token');
        // if (token) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        const message = error.response?.data?.error || error.message || 'Something went wrong';

        // Global error notification
        if (error.response) {
            // Server responded with a status code other than 2xx
            if (error.response.status === 429) {
                toast.error('Too many requests. Please try again later.');
            } else if (error.response.status >= 500) {
                toast.error(`Server Error: ${message}`);
            } else {
                // For 400s, specific components might handle it, or we toast here
                // toast.error(message); 
            }
        } else if (error.request) {
            // Request made but no response received
            toast.error('Network Error. Please check your connection.');
        } else {
            toast.error(`Error: ${message}`);
        }

        return Promise.reject(error);
    }
);

export default api;
