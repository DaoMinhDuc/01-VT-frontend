import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import { TableHeadCustom, TableNoData, TableSkeleton } from '@/shared/components/table';
import type { HeadLabel } from '@/shared/components/table';
import type { WarehouseReceipt } from '@/shared/types';
import { DashboardReceiptRow } from '@/pages/dashboard/DashboardReceiptRow';

const TABLE_HEAD: HeadLabel[] = [
  { id: 'receiptNumber', label: 'Số phiếu', width: 140 },
  { id: 'receiptDate', label: 'Ngày', width: 110 },
  { id: 'deliveryPerson', label: 'Người giao', width: 140 },
  { id: 'warehouse', label: 'Kho', width: 120 },
  { id: 'totalAmount', label: 'Tổng tiền', width: 140 },
  { id: 'status', label: 'Trạng thái', width: 110 },
  { id: 'actions', label: '', width: 80 },
];

type DashboardReceiptTableProps = {
  tableData: WarehouseReceipt[];
  isLoading?: boolean;
};

export function DashboardReceiptTable({ tableData, isLoading }: DashboardReceiptTableProps) {
  const displayData = tableData.slice(0, 10);
  const notFound = !isLoading && displayData.length === 0;

  return (
    <TableContainer>
      <Table>
        <TableHeadCustom headLabel={TABLE_HEAD} />
        <TableBody>
          {isLoading
            ? [...Array(5)].map((_, index) => (
                <TableSkeleton key={index} colSpan={TABLE_HEAD.length} />
              ))
            : displayData.map((row) => (
                <DashboardReceiptRow key={row.id} row={row} />
              ))}

          <TableNoData
            notFound={notFound}
            colSpan={TABLE_HEAD.length}
            message="Chưa có phiếu nhập nào"
          />
        </TableBody>
      </Table>
    </TableContainer>
  );
}

