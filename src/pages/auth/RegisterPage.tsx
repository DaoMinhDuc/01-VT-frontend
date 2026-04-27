import { useNavigate, Link } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import WarehouseIcon from '@mui/icons-material/Warehouse';
import { AppButton } from '@/shared/components/common';
import { authApi } from '@/features/auth/api/auth.api';
import toast from 'react-hot-toast';

const schema = z.object({
  fullName: z.string().min(2, 'Họ tên ít nhất 2 ký tự'),
  email: z.string().email('Email không hợp lệ'),
  password: z.string().min(6, 'Mật khẩu ít nhất 6 ký tự'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: 'Mật khẩu xác nhận không khớp',
  path: ['confirmPassword'],
});
type FormData = z.infer<typeof schema>;

const fields = [
  { name: 'fullName' as const, label: 'Họ và tên', type: 'text', placeholder: 'Nguyễn Văn A' },
  { name: 'email' as const, label: 'Email', type: 'email', placeholder: 'admin@example.com' },
  { name: 'password' as const, label: 'Mật khẩu', type: 'password', placeholder: '••••••••' },
  { name: 'confirmPassword' as const, label: 'Xác nhận mật khẩu', type: 'password', placeholder: '••••••••' },
];

export function RegisterPage() {
  const navigate = useNavigate();
  const { control, handleSubmit, formState: { isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { fullName: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = async (data: FormData) => {
    try {
      await authApi.register(data.fullName, data.email, data.password);
      toast.success('Đăng ký thành công! Hãy đăng nhập.');
      navigate('/login');
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(error.response?.data?.message || 'Đăng ký thất bại');
    }
  };


  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 3,
      }}
    >
      <Box sx={{ width: '100%', maxWidth: 420 }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 64,
              height: 64,
              borderRadius: 4,
              background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
              mb: 2,
              boxShadow: '0 8px 32px rgba(79,70,229,0.3)',
            }}
          >
            <WarehouseIcon sx={{ fontSize: 32, color: '#fff' }} />
          </Box>
          <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
            Tạo Tài Khoản
          </Typography>
        </Box>

        <Paper
          sx={{
            p: 4,
            bgcolor: 'rgba(255,255,255,0.07)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 4,
            boxShadow: '0 24px 48px rgba(0,0,0,0.3)',
          }}
        >
          <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {fields.map(({ name, label, type, placeholder }) => (
              <Controller
                key={name}
                name={name}
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <TextField
                    {...field}
                    label={label}
                    type={type}
                    placeholder={placeholder}
                    error={!!error}
                    helperText={error?.message}
                    fullWidth
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        bgcolor: 'rgba(255,255,255,0.05)',
                        '& fieldset': { borderColor: 'rgba(255,255,255,0.15)' },
                        '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
                        '&.Mui-focused fieldset': { borderColor: '#6366f1' },
                      },
                      '& .MuiInputLabel-root': { color: '#94a3b8' },
                      '& .MuiInputLabel-root.Mui-focused': { color: '#818cf8' },
                    }}
                  />
                )}
              />
            ))}

            <AppButton type="submit" variant="contained" fullWidth loading={isSubmitting} size="large" sx={{ mt: 1 }}>
              Đăng ký
            </AppButton>
          </Box>

          <Typography variant="body2" sx={{ textAlign: 'center', color: '#94a3b8', mt: 3 }}>
            Đã có tài khoản?{' '}
            <Link to="/login" style={{ color: '#818cf8', textDecoration: 'none', fontWeight: 500 }}>
              Đăng nhập
            </Link>
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}
