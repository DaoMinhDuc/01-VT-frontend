import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import { PageHeader } from '@/shared/components/common';
import { ReceiptTable } from './components/ReceiptTable';
import { useReceipts } from '@/features/receipts/hooks/useReceipts';

export default function ReceiptListPage() {
  const {
    receipts,
    loading,
    search,
    setSearch,
    handleConfirm,
    handleCancel,
    handleDelete
  } = useReceipts();

  return (
    <Box>
      <PageHeader
        title="Phiếu Nhập Kho"
        subtitle="Quản lý phiếu nhập theo mẫu 01-VT"
        action={
          <Button component={Link} to="/receipts/new" variant="contained" startIcon={<AddIcon />}>
            Tạo phiếu mới
          </Button>
        }
      />

      <Box sx={{ display: 'flex', gap: 1.5, mb: 3 }}>
        <TextField
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm theo số phiếu, người giao, đơn vị..."
          sx={{ flex: 1, maxWidth: 480 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" color="action" />
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>

      <Card>
        <ReceiptTable
          tableData={receipts}
          isLoading={loading}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
          onDelete={handleDelete}
        />
      </Card>
    </Box>
  );
}

