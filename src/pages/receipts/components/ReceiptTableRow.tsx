import { useNavigate } from 'react-router-dom';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PrintIcon from '@mui/icons-material/Print';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DeleteIcon from '@mui/icons-material/Delete';
import CancelIcon from '@mui/icons-material/Cancel';
import { StatusChip } from '@/shared/components/common';
import type { WarehouseReceipt } from '@/shared/types';
import { formatCurrency } from '@/shared/utils/numberToWords';
import dayjs from 'dayjs';

type ReceiptTableRowProps = {
  row: WarehouseReceipt;
  onConfirm: (id: number) => void;
  onCancel: (id: number) => void;
  onDelete: (id: number) => void;
};

export function ReceiptTableRow({ row, onConfirm, onCancel, onDelete }: ReceiptTableRowProps) {
  const navigate = useNavigate();

  return (
    <TableRow hover>
      <TableCell sx={{ fontFamily: 'monospace', fontWeight: 600, color: 'primary.main' }}>
        {row.receiptNumber}
      </TableCell>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        {dayjs(row.receiptDate).format('DD/MM/YYYY')}
      </TableCell>
      <TableCell>{row.companyName || row.department?.name || '—'}</TableCell>
      <TableCell>{row.warehouse?.name || '—'}</TableCell>
      <TableCell>{row.deliveryPerson || '—'}</TableCell>
      <TableCell sx={{ fontWeight: 500, whiteSpace: 'nowrap' }}>
        {formatCurrency(Number(row.totalAmount))}
      </TableCell>
      <TableCell>
        <StatusChip status={row.status} />
      </TableCell>
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, justifyContent: 'center' }}>
          <Tooltip title="Xem">
            <IconButton size="small" onClick={() => navigate(`/receipts/${row.id}`)}>
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="In">
            <IconButton size="small" onClick={() => navigate(`/receipts/${row.id}/print`)}>
              <PrintIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          {row.status === 'draft' && (
            <>
              <Tooltip title="Xác nhận">
                <IconButton size="small" color="success" onClick={() => onConfirm(row.id)}>
                  <CheckCircleIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Xóa">
                <IconButton size="small" color="error" onClick={() => onDelete(row.id)}>
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          )}
          {row.status === 'confirmed' && (
            <Tooltip title="Hủy">
              <IconButton size="small" color="error" onClick={() => onCancel(row.id)}>
                <CancelIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        </Box>
      </TableCell>
    </TableRow>
  );
}
