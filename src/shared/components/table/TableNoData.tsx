import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import Box from '@mui/material/Box';
import { ReactNode } from 'react';

type TableNoDataProps = {
  notFound: boolean;
  colSpan?: number;
  message?: string;
  action?: ReactNode;
};

export function TableNoData({ notFound, colSpan = 8, message = 'Không có dữ liệu', action }: TableNoDataProps) {
  if (!notFound) return null;

  return (
    <TableRow>
      <TableCell colSpan={colSpan} sx={{ textAlign: 'center', py: 6 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
          <SearchOffIcon sx={{ fontSize: 48, color: 'action.disabled' }} />
          <Typography color="text.secondary">{message}</Typography>
          {action}
        </Box>
      </TableCell>
    </TableRow>
  );
}
