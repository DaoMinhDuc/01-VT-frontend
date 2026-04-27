import { useState, useCallback, useEffect } from 'react';
import { warehousesApi } from '../api/masters.api';
import type { Warehouse } from '@/shared/types';
import toast from 'react-hot-toast';

export function useWarehouses() {
  const [data, setData] = useState<Warehouse[]>([]);
  const [loading, setLoading] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await warehousesApi.getAll();
      setData(res);
    } catch (err) {
      toast.error('Lỗi khi tải danh sách kho');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleDelete = async (id: number) => {
    try {
      await warehousesApi.delete(id);
      toast.success('Đã xóa kho');
      loadData();
    } catch (err) {
      toast.error('Lỗi khi xóa kho');
    }
  };

  const handleSave = async (payload: Partial<Warehouse>, id?: number) => {
    try {
      if (id) {
        await warehousesApi.update(id, payload);
        toast.success('Cập nhật thành công');
      } else {
        await warehousesApi.create(payload);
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
