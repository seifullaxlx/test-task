import axios from 'axios';

const api = axios.create({
    // baseURL: 'http://localhost:8080/api/', <--- УДАЛИ ЭТО
    baseURL: '/api/', // <--- ОСТАВЬ ТАК
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getProducts = (params?: any) => api.get('products/', { params });
export const getProduct = (id: number | string) => api.get(`products/${id}/`);

export default api;
