const API_BASE_URL = 'http://localhost:3001/api';

const getAuthToken = () => {
    return localStorage.getItem('token');
};

const apiRequest = async (endpoint, options = {}) => {
    const token = getAuthToken();
    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers,
        },
        ...options,
    };

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Ошибка запроса');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
};

export const authAPI = {
    register: async (email, password) => {
        return apiRequest('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });
    },

    login: async (email, password) => {
        return apiRequest('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });
    },
};

export const workoutAPI = {
    getAll: async () => {
        return apiRequest('/workouts');
    },

    getById: async (id) => {
        return apiRequest(`/workouts/${id}`);
    },

    getByDay: async (day) => {
        return apiRequest(`/workouts/day/${day}`);
    },
};

export const bookingAPI = {
    getAll: async () => {
        return apiRequest('/bookings');
    },

    create: async (workoutId, date) => {
        return apiRequest('/bookings', {
            method: 'POST',
            body: JSON.stringify({ workoutId, date }),
        });
    },

    cancel: async (bookingId) => {
        return apiRequest(`/bookings/${bookingId}`, {
            method: 'DELETE',
        });
    },
};

export const statsAPI = {
    get: async () => {
        return apiRequest('/stats');
    },
};

export const notificationAPI = {
    getAll: async () => {
        return apiRequest('/notifications');
    },

    markAsRead: async (notificationId) => {
        return apiRequest(`/notifications/${notificationId}/read`, {
            method: 'PUT',
        });
    },
};