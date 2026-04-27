import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { PageHeader, LoadingScreen, MasterDataFormDialog } from '@/shared/components/common';
import { useProducts } from '@/features/masters/hooks/useProducts';

export function ProductsPage() {
  const { data, loading, handleDelete, handleSave } = useProducts();
  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState<any>(null);

  const handleOpen = (item?: any) => {
    setEditData(item || null);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditData(null);
  };

  const onSubmit = async (formData: any) => {
    await handleSave(formData, editData?.id);
    handleClose();
  };

  if (loading && data.length === 0) return <LoadingScreen />;

  return (
    <Box>
      <PageHeader
        title="Hàng hóa"
        subtitle="Quản lý danh mục Hàng hóa, Vật tư"
        action={
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpen()}>
            Thêm mới
          </Button>
        }
      />
      <Card sx={{ mt: 3 }}>
        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: 'grey.100' }}>
              <TableRow>
                <TableCell>Mã số</TableCell>
                <TableCell>Tên hàng hóa</TableCell>
                <TableCell>ĐVT</TableCell>
                <TableCell align="right">Đơn giá</TableCell>
                <TableCell align="center" width={100}>Thao tác</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.code}</TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.unitOfMeasure}</TableCell>
                  <TableCell align="right">{Number(row.unitPrice || 0).toLocaleString('vi-VN')} đ</TableCell>
                  <TableCell align="center">
                    <IconButton size="small" color="primary" onClick={() => handleOpen(row)}>
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" color="error" onClick={() => handleDelete(row.id)}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {data.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                    Chưa có dữ liệu
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <MasterDataFormDialog
        open={open}
        onClose={handleClose}
        onSubmit={onSubmit}
        title="Hàng hóa"
        initialData={editData}
        fields={[
          { name: 'code', label: 'Mã số', required: true },
          { name: 'name', label: 'Tên hàng hóa', required: true },
          { name: 'unitOfMeasure', label: 'Đơn vị tính' },
          { name: 'unitPrice', label: 'Đơn giá', type: 'number' },
        ]}
      />
    </Box>
  );
}
