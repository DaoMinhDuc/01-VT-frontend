import api from '@/core/api/axios.config';
import type { Department, Warehouse, Supplier, Product, ProductCategory } from '@/shared/types';

export const departmentsApi = {
  getAll: () => api.get<Department[]>('/departments').then((r: any) => r.data),
  create: (data: Partial<Department>) => api.post<Department>('/departments', data).then((r: any) => r.data),
  update: (id: number, data: Partial<Department>) => api.put<Department>(`/departments/${id}`, data).then((r: any) => r.data),
  delete: (id: number) => api.delete(`/departments/${id}`).then((r: any) => r.data),
};

export const warehousesApi = {
  getAll: () => api.get<Warehouse[]>('/warehouses').then((r: any) => r.data),
  create: (data: Partial<Warehouse>) => api.post<Warehouse>('/warehouses', data).then((r: any) => r.data),
  update: (id: number, data: Partial<Warehouse>) => api.put<Warehouse>(`/warehouses/${id}`, data).then((r: any) => r.data),
  delete: (id: number) => api.delete(`/warehouses/${id}`).then((r: any) => r.data),
};

export const suppliersApi = {
  getAll: () => api.get<Supplier[]>('/suppliers').then((r: any) => r.data),
  create: (data: Partial<Supplier>) => api.post<Supplier>('/suppliers', data).then((r: any) => r.data),
  update: (id: number, data: Partial<Supplier>) => api.put<Supplier>(`/suppliers/${id}`, data).then((r: any) => r.data),
  delete: (id: number) => api.delete(`/suppliers/${id}`).then((r: any) => r.data),
};

export const productsApi = {
  getAll: (search?: string) => api.get<Product[]>('/products', { params: search ? { search } : {} }).then((r: any) => r.data),
  getCategories: () => api.get<ProductCategory[]>('/products/categories').then((r: any) => r.data),
  create: (data: Partial<Product>) => api.post<Product>('/products', data).then((r: any) => r.data),
  update: (id: number, data: Partial<Product>) => api.put<Product>(`/products/${id}`, data).then((r: any) => r.data),
  delete: (id: number) => api.delete(`/products/${id}`).then((r: any) => r.data),
};

