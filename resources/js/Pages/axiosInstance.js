import axios from 'axios';

const getCsrfToken = () => {
    if (typeof document === 'undefined') return null;
    const meta = document.querySelector('meta[name="csrf-token"]');
    if (meta?.content) return meta.content;
    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : null;
};

const axiosInstance = axios.create({
    baseURL: window?.API_URL || '/',
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        Accept: 'application/json',
    },
    withCredentials: true,
    timeout: 100000,
    xsrfCookieName: 'XSRF-TOKEN',
    xsrfHeaderName: 'X-XSRF-TOKEN',
});

axiosInstance.interceptors.request.use((config) => {
    const token = getCsrfToken();
    if (token) {
        // meta csrf-token → X-CSRF-TOKEN; cookie fallback → X-XSRF-TOKEN
        const fromMeta = Boolean(document.querySelector('meta[name="csrf-token"]')?.content);
        if (fromMeta) {
            config.headers['X-CSRF-TOKEN'] = token;
        } else {
            config.headers['X-XSRF-TOKEN'] = token;
        }
    }
    return config;
});

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('Axios Error:', error.response || error.message);
        return Promise.reject(error);
    },
);

export default axiosInstance;
