import axios from 'axios';

const API_URL = 'http://localhost/laravel/backend/public/api';

const api = axios.create({
    baseURL: API_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    }
});

export default api; 