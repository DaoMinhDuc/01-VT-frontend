import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import DescriptionIcon from '@mui/icons-material/Description';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { PageHeader, LoadingScreen } from '@/shared/components/common';
import { receiptsApi } from '@/features/receipts/api/receipts.api';
import type { WarehouseReceipt } from '@/shared/types';
import { formatCurrency } from '@/shared/utils/numberToWords';
import { DashboardReceiptTable } from '@/pages/dashboard/DashboardReceiptTable';

const iconMap = [
  { icon: <DescriptionIcon />, color: '#3b82f6', bg: '#eff6ff' },
  { icon: <AccessTimeIcon />, color: '#f59e0b', bg: '#fffbeb' },
  { icon: <CheckCircleIcon />, color: '#10b981', bg: '#ecfdf5' },
  { icon: <TrendingUpIcon />, color: '#4f46e5', bg: '#eef2ff' },
];

export function DashboardPage() {
  const [receipts, setReceipts] = useState<WarehouseReceipt[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    receiptsApi.getAll().then(setReceipts).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingScreen />;

  const stats = {
    total: receipts.length,
    draft: receipts.filter((r) => r.status === 'draft').length,
    confirmed: receipts.filter((r) => r.status === 'confirmed').length,
    totalValue: receipts.filter((r) => r.status === 'confirmed').reduce((s, r) => s + Number(r.totalAmount), 0),
  };

  const statCards = [
    { label: 'Tổng phiếu', value: stats.total },
    { label: 'Chờ xác nhận', value: stats.draft },
    { label: 'Đã xác nhận', value: stats.confirmed },
    { label: 'Tổng giá trị', value: formatCurrency(stats.totalValue) },
  ];

  return (
    <Box>
      <PageHeader
        title="Dashboard"
        subtitle="Tổng quan hệ thống quản lý kho"
        action={
          <Button component={Link} to="/receipts/new" variant="contained" startIcon={<AddIcon />}>
            Tạo phiếu mới
          </Button>
        }
      />

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: 2, mb: 4 }}>
        {statCards.map((card, idx) => (
          <Card key={card.label}>
            <CardContent sx={{ p: 2.5 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  bgcolor: iconMap[idx].bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: iconMap[idx].color,
                  mb: 1.5,
                }}
              >
                {iconMap[idx].icon}
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {card.value}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {card.label}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Card>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Typography variant="h5">Phiếu nhập gần đây</Typography>
          <Button component={Link} to="/receipts" size="small">
            Xem tất cả →
          </Button>
        </Box>
        <DashboardReceiptTable tableData={receipts} />
      </Card>
    </Box>
  );
}
