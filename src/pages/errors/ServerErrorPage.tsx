import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import { useNavigate } from 'react-router-dom';

export function ServerErrorPage() {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default', p: 3 }}>
      <Paper sx={{ textAlign: 'center', p: 6, maxWidth: 480, width: '100%' }}>
        <ReportProblemIcon sx={{ fontSize: 72, color: 'error.main', mb: 2 }} />
        <Typography variant="h1" sx={{ fontSize: '4rem', fontWeight: 800, color: 'error.main', mb: 1 }}>
          500
        </Typography>
        <Typography variant="h4" sx={{ mb: 1 }}>
          Lỗi hệ thống
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Đã xảy ra lỗi không mong muốn từ phía máy chủ. Vui lòng thử lại sau hoặc liên hệ hỗ trợ kỹ thuật.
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
