import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import DashboardIcon from '@mui/icons-material/Dashboard';
import DescriptionIcon from '@mui/icons-material/Description';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import BusinessIcon from '@mui/icons-material/Business';
import WarehouseIcon from '@mui/icons-material/Warehouse';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { useAuthStore } from '@/core/store/authStore';

const DRAWER_WIDTH = 240;
const DRAWER_COLLAPSED = 64;

const navItems = [
  { to: '/', icon: <DashboardIcon />, label: 'Dashboard', end: true },
  { to: '/receipts', icon: <DescriptionIcon />, label: 'Phiếu Nhập Kho' },
  { to: '/masters/products', icon: <Inventory2Icon />, label: 'Hàng Hóa' },
  { to: '/masters/departments', icon: <BusinessIcon />, label: 'Bộ Phận' },
  { to: '/masters/warehouses', icon: <WarehouseIcon />, label: 'Kho Hàng' },
  { to: '/masters/suppliers', icon: <LocalShippingIcon />, label: 'Nhà Cung Cấp' },
];

export function Sidebar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const width = collapsed ? DRAWER_COLLAPSED : DRAWER_WIDTH;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width,
          transition: 'width 0.25s ease',
          overflowX: 'hidden',
          bgcolor: '#0f172a',
          color: '#e2e8f0',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 2, py: 2.5 }}>
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: 2,
            background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <WarehouseIcon sx={{ fontSize: 18, color: '#fff' }} />
        </Box>
        {!collapsed && (
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="body2" sx={{ fontWeight: 700, color: '#fff', lineHeight: 1.3 }}>
              Quản Lý Kho
            </Typography>
            <Typography variant="caption" sx={{ color: '#818cf8' }}>
              Mẫu 01-VT
            </Typography>
          </Box>
        )}
        <IconButton
          size="small"
          onClick={() => setCollapsed(!collapsed)}
          sx={{ ml: 'auto', color: '#94a3b8', '&:hover': { color: '#fff' } }}
        >
          {collapsed ? <MenuIcon fontSize="small" /> : <CloseIcon fontSize="small" />}
        </IconButton>
      </Box>

      <Divider sx={{ borderColor: 'rgba(148,163,184,0.15)' }} />

      <List sx={{ flex: 1, py: 1.5, px: 1 }}>
        {navItems.map(({ to, icon, label, end }) => (
          <ListItemButton
            key={to}
            component={NavLink}
            to={to}
            end={end}
            sx={{
              borderRadius: 2,
              mb: 0.5,
              px: collapsed ? 1.5 : 2,
              py: 1,
              justifyContent: collapsed ? 'center' : 'flex-start',
              color: '#94a3b8',
              '&:hover': { bgcolor: 'rgba(99,102,241,0.1)', color: '#fff' },
              '&.active': { bgcolor: '#4f46e5', color: '#fff', '& .MuiListItemIcon-root': { color: '#fff' } },
            }}
          >
            <Tooltip title={collapsed ? label : ''} placement="right">
              <ListItemIcon sx={{ minWidth: collapsed ? 0 : 36, color: 'inherit', justifyContent: 'center' }}>
                {icon}
              </ListItemIcon>
            </Tooltip>
            {!collapsed && <ListItemText primary={label} slotProps={{ primary: { sx: { fontSize: '0.8125rem', fontWeight: 500 } } }} />}
            {!collapsed && <ChevronRightIcon sx={{ fontSize: 16, opacity: 0, '.MuiListItemButton-root:hover &': { opacity: 0.5 } }} />}
          </ListItemButton>
        ))}
      </List>

      <Divider sx={{ borderColor: 'rgba(148,163,184,0.15)' }} />

      <Box sx={{ p: 2 }}>
        {!collapsed && user && (
          <Box sx={{ mb: 1.5 }}>
            <Typography variant="caption" sx={{ fontWeight: 600, color: '#fff', display: 'block' }}>
              {user.fullName}
            </Typography>
            <Typography variant="caption" sx={{ color: '#94a3b8' }}>
              {user.email}
            </Typography>
          </Box>
        )}
        <Tooltip title={collapsed ? 'Đăng xuất' : ''} placement="right">
          <ListItemButton
            onClick={handleLogout}
            sx={{
              borderRadius: 2,
              px: collapsed ? 1.5 : 2,
              py: 0.75,
              justifyContent: collapsed ? 'center' : 'flex-start',
              color: '#94a3b8',
              '&:hover': { color: '#f87171', bgcolor: 'rgba(239,68,68,0.1)' },
            }}
          >
            <ListItemIcon sx={{ minWidth: collapsed ? 0 : 32, color: 'inherit' }}>
              <LogoutIcon fontSize="small" />
            </ListItemIcon>
            {!collapsed && (
              <Typography variant="caption" sx={{ fontWeight: 500 }}>
                Đăng xuất
              </Typography>
            )}
          </ListItemButton>
        </Tooltip>
      </Box>
    </Drawer>
  );
}

export { DRAWER_WIDTH, DRAWER_COLLAPSED };
