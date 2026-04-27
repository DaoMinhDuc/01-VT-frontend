import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Skeleton from '@mui/material/Skeleton';

type TableSkeletonProps = {
  colSpan?: number;
};

export function TableSkeleton({ colSpan = 8 }: TableSkeletonProps) {
  return (
    <TableRow>
      {Array.from({ length: colSpan }).map((_, i) => (
        <TableCell key={i}>
          <Skeleton variant="text" sx={{ fontSize: '0.875rem' }} />
        </TableCell>
      ))}
    </TableRow>
  );
}
