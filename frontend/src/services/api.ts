const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
  };
}

export interface User {
  id: string;
  email: string;
}

class ApiService {
  private getToken(): string | null {
    return localStorage.getItem('token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = this.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'An error occurred' }));
      throw new Error(error.message || 'Request failed');
    }

    return response.json();
  }

  async register(data: RegisterRequest): Promise<AuthResponse> {
    return this.request<AuthResponse>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async login(data: LoginRequest): Promise<AuthResponse> {
    return this.request<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getEndpoints() {
    return this.request('/api/endpoints');
  }

  async createEndpoint(data: {
    name: string;
    url: string;
    method: string;
    interval: number;
    bodyType?: string;
    body?: string;
    headers?: Record<string, string>;
  }) {
    console.log('API Service: Creating endpoint with data:', data);
    try {
      const result = await this.request('/api/endpoints', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      console.log('API Service: Endpoint created successfully:', result);
      return result;
    } catch (error) {
      console.error('API Service: Error creating endpoint:', error);
      throw error;
    }
  }

  async deleteEndpoint(id: string) {
    return this.request(`/api/endpoints/${id}`, {
      method: 'DELETE',
    });
  }
}

export const apiService = new ApiService();
