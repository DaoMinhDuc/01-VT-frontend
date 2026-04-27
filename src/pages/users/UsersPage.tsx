import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DeleteIcon from '@mui/icons-material/Delete';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import { PageHeader, StatusChip, AppButton } from '@/shared/components/common';
import { UserForm } from '@/pages/users/components/UserForm';
import { usersApi } from '@/features/users/api/users';
import type { User } from '@/features/users/api/users';

export function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await usersApi.getAll();
      setUsers(data);
    } catch {
      setError('Không thể kết nối tới server. Hãy đảm bảo backend đang chạy!');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Bạn có chắc muốn xóa người dùng này?')) return;
    setDeletingId(id);
    try {
      await usersApi.delete(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch {
      alert('Xóa thất bại!');
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('vi-VN', {
      day: '2-digit', month: '2-digit', year: 'numeric',
    });

  return (
    <Box>
      <PageHeader
        title="Quản Lý Người Dùng"
        subtitle="Danh sách tất cả người dùng trong hệ thống"
        action={
          <AppButton variant="contained" onClick={() => setShowForm(true)}>
            Thêm mới
          </AppButton>
        }
      />

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} action={<Button color="inherit" size="small" onClick={fetchUsers}>Thử lại</Button>}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 8, gap: 2 }}>
          <CircularProgress />
          <Typography color="text.secondary">Đang tải dữ liệu...</Typography>
        </Box>
      ) : users.length === 0 && !error ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography sx={{ fontSize: '3rem', mb: 1 }}>📭</Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>Chưa có người dùng nào</Typography>
          <AppButton variant="contained" onClick={() => setShowForm(true)}>
            Thêm người dùng đầu tiên
          </AppButton>
        </Box>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {users.map((user) => (
            <Card key={user.id} sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, transition: 'transform 0.15s', '&:hover': { transform: 'translateX(4px)' } }}>
              <Avatar sx={{ width: 48, height: 48, bgcolor: 'primary.main', fontWeight: 700, borderRadius: 3 }}>
                {user.name.charAt(0).toUpperCase()}
              </Avatar>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>{user.name}</Typography>
                <Typography variant="body2" color="text.secondary">📧 {user.email}</Typography>
                <Typography variant="caption" color="text.secondary">📅 {formatDate(user.createdAt)}</Typography>
              </Box>
              <StatusChip status={user.status} />
              <Tooltip title="Xóa">
                <IconButton color="error" onClick={() => handleDelete(user.id)} disabled={deletingId === user.id}>
                  {deletingId === user.id ? <CircularProgress size={18} /> : <DeleteIcon />}
                </IconButton>
              </Tooltip>
            </Card>
          ))}
        </Box>
      )}

      {showForm && (
        <UserForm
          onSuccess={() => { setShowForm(false); fetchUsers(); }}
          onCancel={() => setShowForm(false)}
        />
      )}
    </Box>
  );
}
