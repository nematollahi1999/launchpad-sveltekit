import { browser } from '$app/environment';

const BASE_URL = 'http://127.0.0.1:8000/api';

export const api = {
    get token() {
        return browser ? localStorage.getItem('token') : null;
    },

    async request(endpoint: string, method = 'GET', body?: any) {
        const headers: HeadersInit = {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        };

        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }

        const response = await fetch(`${BASE_URL}${endpoint}`, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined
        });

        if (response.status === 401 && browser) {
            localStorage.removeItem('token');
            window.location.href = '/';
        }

        const data = await response.json();
        if (!response.ok) throw data;
        return data;
    }
};