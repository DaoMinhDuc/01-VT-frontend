import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { useNavigate } from 'react-router-dom';

export function UnauthorizedPage() {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default', p: 3 }}>
      <Paper sx={{ textAlign: 'center', p: 6, maxWidth: 480, width: '100%' }}>
        <LockOutlinedIcon sx={{ fontSize: 72, color: 'error.main', mb: 2 }} />
        <Typography variant="h1" sx={{ fontSize: '4rem', fontWeight: 800, color: 'error.main', mb: 1 }}>
          401
        </Typography>
        <Typography variant="h4" sx={{ mb: 1 }}>
          Chưa xác thực
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Bạn cần đăng nhập để truy cập trang này. Vui lòng đăng nhập và thử lại.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button variant="outlined" onClick={() => navigate(-1)}>
            Quay lại
          </Button>
          <Button variant="contained" onClick={() => navigate('/login')}>
            Đăng nhập
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
