import { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Alert from '@mui/material/Alert';
import { AppDialog, AppButton } from '@/shared/components/common';
import { usersApi, CreateUserData } from '@/features/users/api/users';

interface UserFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export function UserForm({ onSuccess, onCancel }: UserFormProps) {
  const [formData, setFormData] = useState<CreateUserData>({
    name: '',
    email: '',
    status: 'active',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await usersApi.create(formData);
      onSuccess();
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppDialog
      open
      onClose={onCancel}
      title="Thêm Người Dùng Mới"
      maxWidth="xs"
      actions={
        <>
          <AppButton variant="outlined" onClick={onCancel}>Hủy</AppButton>
          <AppButton variant="contained" loading={loading} onClick={handleSubmit}>Lưu</AppButton>
        </>
      }
    >
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 1 }}>
        <TextField
          label="Họ tên"
          placeholder="Nhập họ tên..."
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
          fullWidth
        />
        <TextField
          label="Email"
          type="email"
          placeholder="Nhập email..."
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
          fullWidth
        />
        <TextField
          label="Trạng thái"
          select
          value={formData.status}
          onChange={(e) => setFormData({ ...formData, status: e.target.value })}
          fullWidth
        >
          <MenuItem value="active">✅ Active</MenuItem>
          <MenuItem value="inactive">⛔ Inactive</MenuItem>
        </TextField>
        {error && <Alert severity="error">{error}</Alert>}
      </Box>
    </AppDialog>
  );
}
