import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';
import { useNavigate } from 'react-router-dom';

export function BadRequestPage() {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default', p: 3 }}>
      <Paper sx={{ textAlign: 'center', p: 6, maxWidth: 480, width: '100%' }}>
        <ErrorOutlineIcon sx={{ fontSize: 72, color: 'warning.main', mb: 2 }} />
        <Typography variant="h1" sx={{ fontSize: '4rem', fontWeight: 800, color: 'warning.main', mb: 1 }}>
          400
        </Typography>
        <Typography variant="h4" sx={{ mb: 1 }}>
          Yêu cầu không hợp lệ
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Yêu cầu của bạn không thể được xử lý. Vui lòng kiểm tra lại thông tin và thử lại.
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
