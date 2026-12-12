import api from './axios';

export async function registerUser(userData) {
    const response = await api.post('/auth/register', userData);
    return response.data;
}

export async function loginUser(userData) {
    const response = await api.post('/auth/login', userData);
    return response.data;
}

export async function getMe() {
    const response = await api.get('/auth/me');
    return response.data;
}