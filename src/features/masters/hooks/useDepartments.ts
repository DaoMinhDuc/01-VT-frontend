import { useState, useCallback, useEffect } from 'react';
import { departmentsApi } from '../api/masters.api';
import type { Department } from '@/shared/types';
import toast from 'react-hot-toast';

export function useDepartments() {
  const [data, setData] = useState<Department[]>([]);
  const [loading, setLoading] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await departmentsApi.getAll();
      setData(res);
    } catch (err) {
      toast.error('Lỗi khi tải danh sách bộ phận');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleDelete = async (id: number) => {
    try {
      await departmentsApi.delete(id);
      toast.success('Đã xóa bộ phận');
      loadData();
    } catch (err) {
      toast.error('Lỗi khi xóa bộ phận');
    }
  };

  const handleSave = async (payload: Partial<Department>, id?: number) => {
    try {
      if (id) {
        await departmentsApi.update(id, payload);
        toast.success('Cập nhật thành công');
      } else {
        await departmentsApi.create(payload);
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
