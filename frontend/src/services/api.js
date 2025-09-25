import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 30000, // 30 seconds timeout for AI generation
});

// Request interceptor for logging
api.interceptors.request.use(
    (config) => {
        console.log('API Request:', config.method.toUpperCase(), config.url);
        return config;
    },
    (error) => {
        console.error('API Request Error:', error);
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => {
        console.log('API Response:', response.status, response.config.url);
        return response;
    },
    (error) => {
        console.error('API Response Error:', error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export const quizService = {
    generateQuiz: async (quizData) => {
        try {
            const response = await api.post('/generate-quiz', quizData);
            return response.data;
        } catch (error) {
            throw new Error(
                error.response?.data?.detail || 
                'Failed to generate quiz. Please check your internet connection and try again.'
            );
        }
    },
    
    getQuiz: async (quizId) => {
        try {
            const response = await api.get(`/quiz/${quizId}`);
            return response.data;
        } catch (error) {
            throw new Error(
                error.response?.data?.detail || 
                'Failed to retrieve quiz. Please try again.'
            );
        }
    },
    
    submitQuiz: async (quizId, submission) => {
        try {
            const response = await api.post(`/quiz/${quizId}/submit`, submission);
            return response.data;
        } catch (error) {
            throw new Error(
                error.response?.data?.detail || 
                'Failed to submit quiz. Please try again.'
            );
        }
    },

    getQuizResults: async (quizId) => {
        try {
            const response = await api.get(`/quiz/${quizId}/results`);
            return response.data;
        } catch (error) {
            throw new Error(
                error.response?.data?.detail || 
                'Failed to retrieve quiz results. Please try again.'
            );
        }
    }
};

export default api;
