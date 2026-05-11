import { browser } from '$app/environment';

export const auth = $state({
    token: browser ? localStorage.getItem('token') : null,
    user: null as any,
    
    login(token: string, user: any) {
        this.token = token;
        this.user = user;
        localStorage.setItem('token', token);
    },
    
    logout() {
        this.token = null;
        this.user = null;
        localStorage.removeItem('token');
        window.location.href = '/login';
    }
});