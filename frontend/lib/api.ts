const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export interface ApiResponse<T = any> {
    success?: boolean;
    message?: string;
    data?: T;
    [key: string]: any;
}

class ApiClient {
    private baseURL: string;

    constructor(baseURL: string) {
        this.baseURL = baseURL;
    }

    private getHeaders(): HeadersInit {
        const headers: HeadersInit = {
            'Content-Type': 'application/json',
        };

        const token = this.getToken();
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        return headers;
    }

    private getToken(): string | null {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('token');
        }
        return null;
    }

    async request<T = any>(
        endpoint: string,
        options: RequestInit = {}
    ): Promise<T> {
        const url = `${this.baseURL}${endpoint}`;
        const config: RequestInit = {
            ...options,
            headers: {
                ...this.getHeaders(),
                ...options.headers,
            },
        };

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || `HTTP error! status: ${response.status}`);
            }

            return data;
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }

    async get<T = any>(endpoint: string): Promise<T> {
        return this.request<T>(endpoint, { method: 'GET' });
    }

    async post<T = any>(endpoint: string, data?: any): Promise<T> {
        return this.request<T>(endpoint, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    async put<T = any>(endpoint: string, data?: any): Promise<T> {
        return this.request<T>(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    async delete<T = any>(endpoint: string): Promise<T> {
        return this.request<T>(endpoint, { method: 'DELETE' });
    }
}

export const api = new ApiClient(API_URL);

// Auth API
export const authApi = {
    signup: (data: any) => api.post('/api/auth/signup', data),
    login: (data: any) => api.post('/api/auth/login', data),
    getProfile: () => api.get('/api/auth/profile'),
    updateProfile: (data: any) => api.put('/api/auth/profile', data),
};

// Syllabus API
export const syllabusApi = {
    generate: (data: { role: string; skillLevel: string }) => api.post('/api/syllabus/generate', data),
    getSyllabi: (role?: string) => api.get(`/api/syllabus${role ? `?role=${role}` : ''}`),
    updateTopicStatus: (data: { syllabusId: string; topicName: string; status: string }) => 
        api.put('/api/syllabus/topic-status', data),
};

// Test API
export const testApi = {
    generate: (data: { topic: string; difficulty: string; questionCount?: number }) => 
        api.post('/api/test/generate', data),
    submit: (data: { testId: string; answers: number[]; timeSpent: number }) => 
        api.post('/api/test/submit', data),
    getTests: (status?: string, topic?: string) => {
        const params = new URLSearchParams();
        if (status) params.append('status', status);
        if (topic) params.append('topic', topic);
        return api.get(`/api/test${params.toString() ? `?${params.toString()}` : ''}`);
    },
    getTestDetails: (testId: string) => api.get(`/api/test/${testId}`),
};

// Progress API
export const progressApi = {
    getProgress: () => api.get('/api/progress'),
    getAnalytics: () => api.get('/api/progress/analytics'),
    markTopicComplete: (topic: string) => api.post('/api/progress/topic-complete', { topic }),
    startTopic: (topic: string) => api.post('/api/progress/topic-start', { topic }),
};
