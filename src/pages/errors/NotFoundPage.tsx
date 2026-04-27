import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import { useNavigate } from 'react-router-dom';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default', p: 3 }}>
      <Paper sx={{ textAlign: 'center', p: 6, maxWidth: 480, width: '100%' }}>
        <SearchOffIcon sx={{ fontSize: 72, color: 'primary.main', mb: 2 }} />
        <Typography variant="h1" sx={{ fontSize: '4rem', fontWeight: 800, color: 'primary.main', mb: 1 }}>
          404
        </Typography>
        <Typography variant="h4" sx={{ mb: 1 }}>
          Không tìm thấy trang
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Trang bạn đang tìm không tồn tại hoặc đã được di chuyển. Vui lòng kiểm tra lại đường dẫn.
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
