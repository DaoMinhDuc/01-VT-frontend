import { useState, useCallback, useEffect } from 'react';
import { productsApi } from '../api/masters.api';
import type { Product } from '@/shared/types';
import toast from 'react-hot-toast';

export function useProducts() {
  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  const loadData = useCallback(async (q?: string) => {
    setLoading(true);
    try {
      const res = await productsApi.getAll(q);
      setData(res);
    } catch (err) {
      toast.error('Lỗi khi tải danh sách hàng hóa');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSearch = () => loadData(search);

  const handleDelete = async (id: number) => {
    try {
      await productsApi.delete(id);
      toast.success('Đã xóa hàng hóa');
      loadData(search);
    } catch (err) {
      toast.error('Lỗi khi xóa hàng hóa');
    }
  };

  const handleSave = async (payload: Partial<Product>, id?: number) => {
    try {
      if (id) {
        await productsApi.update(id, payload);
        toast.success('Cập nhật thành công');
      } else {
        await productsApi.create(payload);
        toast.success('Thêm mới thành công');
      }
      loadData(search);
    } catch (err) {
      toast.error('Có lỗi xảy ra khi lưu');
      throw err;
    }
  };

  return { data, loading, search, setSearch, handleSearch, handleDelete, handleSave, loadData };
}
