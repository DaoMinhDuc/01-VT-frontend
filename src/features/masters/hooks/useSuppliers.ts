import { useState, useCallback, useEffect } from 'react';
import { suppliersApi } from '../api/masters.api';
import type { Supplier } from '@/shared/types';
import toast from 'react-hot-toast';

export function useSuppliers() {
  const [data, setData] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await suppliersApi.getAll();
      setData(res);
    } catch (err) {
      toast.error('Lỗi khi tải danh sách nhà cung cấp');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleDelete = async (id: number) => {
    try {
      await suppliersApi.delete(id);
      toast.success('Đã xóa nhà cung cấp');
      loadData();
    } catch (err) {
      toast.error('Lỗi khi xóa nhà cung cấp');
    }
  };

  const handleSave = async (payload: Partial<Supplier>, id?: number) => {
    try {
      if (id) {
        await suppliersApi.update(id, payload);
        toast.success('Cập nhật thành công');
      } else {
        await suppliersApi.create(payload);
        toast.success('Thêm mới thành công');
      }
      loadData();
    } catch (err) {
      toast.error('Có lỗi xảy ra khi lưu');
      throw err;
    }
  };

  return { data, loading, handleDelete, handleSave, loadData };
}
