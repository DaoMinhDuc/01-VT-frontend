import api from '@/core/api/axios.config';
import type { AuthResponse } from '@/shared/types';

export const authApi = {
  login: (email: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { email, password }).then((r: any) => r.data),
  register: (fullName: string, email: string, password: string) =>
    api.post('/auth/register', { fullName, email, password }).then((r: any) => r.data),
  getProfile: () => api.get('/auth/profile').then((r: any) => r.data),
};

