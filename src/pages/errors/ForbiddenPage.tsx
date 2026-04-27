import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import BlockIcon from '@mui/icons-material/Block';
import { useNavigate } from 'react-router-dom';

export function ForbiddenPage() {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default', p: 3 }}>
      <Paper sx={{ textAlign: 'center', p: 6, maxWidth: 480, width: '100%' }}>
        <BlockIcon sx={{ fontSize: '72px', color: 'error.light', mb: 2 }} />
        <Typography variant="h1" sx={{ fontSize: '64px', fontWeight: 800, color: 'error.light', mb: 1 }}>
          403
        </Typography>
        <Typography variant="h4" sx={{ mb: 1 }}>
          Không có quyền truy cập
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Bạn không có quyền truy cập trang này. Vui lòng liên hệ quản trị viên nếu bạn cho rằng đây là lỗi.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button variant="outlined" onClick={() => navigate(-1)}>
            Quay lại
          </Button>
          <Button variant="contained" onClick={() => navigate('/')}>
            Về trang chủ
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
