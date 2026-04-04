// frontend/src/utils/api.js
export const getHeaders = (tokens) => {
    const headers = { 'Content-Type': 'application/json' };
    if (tokens?.access && tokens.access.length > 20) {
        headers['Authorization'] = `Bearer ${tokens.access}`;
    }
    return headers;
};