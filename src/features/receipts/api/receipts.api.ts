import api from '@/core/api/axios.config';
import type { WarehouseReceipt } from '@/shared/types';

export const receiptsApi = {
  getAll: (search?: string) =>
    api.get<WarehouseReceipt[]>('/receipts', { params: search ? { search } : {} }).then((r) => r.data),
  getById: (id: number) =>
    api.get<WarehouseReceipt>(`/receipts/${id}`).then((r) => r.data),
  create: (data: Partial<WarehouseReceipt>) =>
    api.post<WarehouseReceipt>('/receipts', data).then((r) => r.data),
  update: (id: number, data: Partial<WarehouseReceipt>) =>
    api.put<WarehouseReceipt>(`/receipts/${id}`, data).then((r) => r.data),
  confirm: (id: number) =>
    api.post<WarehouseReceipt>(`/receipts/${id}/confirm`).then((r) => r.data),
  cancel: (id: number) =>
    api.post<WarehouseReceipt>(`/receipts/${id}/cancel`).then((r) => r.data),
  delete: (id: number) =>
    api.delete(`/receipts/${id}`).then((r) => r.data),
};
