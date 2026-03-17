const API_PROTOCOL: string = import.meta.env.VITE_API_PROTOCOL || 'http';
const API_URL: string = import.meta.env.VITE_API_URL || 'localhost:3000/api';
export const BASE_URL: string = `${API_PROTOCOL}://${API_URL}`;
