import api from '@/core/api/axios.config';

export interface User {
  id: number;
  name: string;
  email: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserData {
  name: string;
  email: string;
  status?: string;
}

export const usersApi = {
  getAll: () => api.get<User[]>('/users').then((r) => r.data),
  getById: (id: number) => api.get<User>(`/users/${id}`).then((r) => r.data),
  create: (data: CreateUserData) => api.post<User>('/users', data).then((r) => r.data),
  update: (id: number, data: Partial<CreateUserData>) =>
    api.put<User>(`/users/${id}`, data).then((r) => r.data),
  delete: (id: number) => api.delete(`/users/${id}`).then((r) => r.data),
};

export default api;
