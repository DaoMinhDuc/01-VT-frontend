import { Outlet } from 'react-router-dom';
import Box from '@mui/material/Box';
import { Sidebar } from '@/layouts/Sidebar';

export function MainLayout() {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <Box
        component="main"
        sx={{
          flex: 1,
          minHeight: '100vh',
          bgcolor: 'background.default',
          transition: 'margin 0.25s ease',
        }}
      >
        <Box sx={{ maxWidth: 1200, mx: 'auto', p: 3 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
