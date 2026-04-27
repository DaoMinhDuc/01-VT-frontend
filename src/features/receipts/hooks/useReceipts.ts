import { useState } from 'react';
import useSWR from 'swr';
import toast from 'react-hot-toast';
import { receiptsApi } from '@/features/receipts/api/receipts.api';
import { useDebounce } from '@/shared/hooks/useDebounce';

export function useReceipts() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: receipts = [], isLoading: loading, mutate } = useSWR(
    ['receipts', debouncedSearch],
    ([, q]) => receiptsApi.getAll(q),
    {
      onError: () => toast.error('Lỗi tải dữ liệu')
    }
  );

  const handleConfirm = async (id: number) => {
    if (!window.confirm('Xác nhận phiếu này? Sau khi xác nhận sẽ không thể chỉnh sửa.')) return;
    try {
      await receiptsApi.confirm(id);
      toast.success('Đã xác nhận phiếu');
      mutate();
    } catch {
      toast.error('Không thể xác nhận phiếu');
    }
  };

  const handleCancel = async (id: number) => {
    if (!window.confirm('Hủy phiếu này?')) return;
    try {
      await receiptsApi.cancel(id);
      toast.success('Đã hủy phiếu');
      mutate();
    } catch {
      toast.error('Không thể hủy phiếu');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Xóa phiếu nháp này?')) return;
    try {
      await receiptsApi.delete(id);
      toast.success('Đã xóa phiếu');
      mutate();
    } catch {
      toast.error('Không thể xóa phiếu đã xác nhận');
    }
  };

  return {
    receipts,
    loading,
    search,
    setSearch,
    handleConfirm,
    handleCancel,
    handleDelete
  };
}
