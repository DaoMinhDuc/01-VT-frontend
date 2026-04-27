import { Link } from 'react-router-dom';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import Button from '@mui/material/Button';
import { TableHeadCustom, TableNoData, TableSkeleton } from '@/shared/components/table';
import type { HeadLabel } from '@/shared/components/table';
import type { WarehouseReceipt } from '@/shared/types';
import { ReceiptTableRow } from './ReceiptTableRow';

const TABLE_HEAD: HeadLabel[] = [
  { id: 'receiptNumber', label: 'Số phiếu', width: 140 },
  { id: 'receiptDate', label: 'Ngày nhập', width: 120 },
  { id: 'company', label: 'Đơn vị', width: 160 },
  { id: 'warehouse', label: 'Kho', width: 120 },
  { id: 'deliveryPerson', label: 'Người giao', width: 140 },
  { id: 'totalAmount', label: 'Tổng tiền', width: 140 },
  { id: 'status', label: 'Trạng thái', width: 120 },
  { id: 'actions', label: 'Thao tác', width: 140, align: 'center' },
];

type ReceiptTableProps = {
  tableData: WarehouseReceipt[];
  isLoading?: boolean;
  onConfirm: (id: number) => void;
  onCancel: (id: number) => void;
  onDelete: (id: number) => void;
};

export function ReceiptTable({ tableData, isLoading, onConfirm, onCancel, onDelete }: ReceiptTableProps) {
  const notFound = !isLoading && tableData.length === 0;

  return (
    <TableContainer>
      <Table>
        <TableHeadCustom headLabel={TABLE_HEAD} />
        <TableBody>
          {isLoading
            ? [...Array(5)].map((_, index) => (
                <TableSkeleton key={index} colSpan={TABLE_HEAD.length} />
              ))
            : tableData.map((row) => (
                <ReceiptTableRow
                  key={row.id}
                  row={row}
                  onConfirm={onConfirm}
                  onCancel={onCancel}
                  onDelete={onDelete}
                />
              ))}

          <TableNoData
            notFound={notFound}
            colSpan={TABLE_HEAD.length}
            message="Chưa có phiếu nào"
            action={
              <Button component={Link} to="/receipts/new" size="small" sx={{ mt: 1 }}>
                Tạo phiếu đầu tiên →
              </Button>
            }
          />
        </TableBody>
      </Table>
    </TableContainer>
  );
}

