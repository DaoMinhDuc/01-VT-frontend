import { useNavigate } from 'react-router-dom';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Button from '@mui/material/Button';
import { StatusChip } from '@/shared/components/common';
import type { WarehouseReceipt } from '@/shared/types';
import { formatCurrency } from '@/shared/utils/numberToWords';
import dayjs from 'dayjs';

type DashboardReceiptRowProps = {
  row: WarehouseReceipt;
};

export function DashboardReceiptRow({ row }: DashboardReceiptRowProps) {
  const navigate = useNavigate();

  return (
    <TableRow hover sx={{ cursor: 'pointer' }} onClick={() => navigate(`/receipts/${row.id}`)}>
      <TableCell sx={{ fontFamily: 'monospace', fontWeight: 600, color: 'primary.main' }}>
        {row.receiptNumber}
      </TableCell>
      <TableCell>{dayjs(row.receiptDate).format('DD/MM/YYYY')}</TableCell>
      <TableCell>{row.deliveryPerson || '—'}</TableCell>
      <TableCell>{row.warehouse?.name || '—'}</TableCell>
      <TableCell sx={{ fontWeight: 500 }}>{formatCurrency(Number(row.totalAmount))}</TableCell>
      <TableCell><StatusChip status={row.status} /></TableCell>
      <TableCell>
        <Button size="small" onClick={(e) => { e.stopPropagation(); navigate(`/receipts/${row.id}`); }}>
          Xem
        </Button>
      </TableCell>
    </TableRow>
  );
}
