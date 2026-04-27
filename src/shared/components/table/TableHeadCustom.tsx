import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';

export type HeadLabel = {
  id: string;
  label: string;
  width?: number;
  minWidth?: number;
  align?: 'left' | 'center' | 'right';
};

type TableHeadCustomProps = {
  headLabel: HeadLabel[];
};

export function TableHeadCustom({ headLabel }: TableHeadCustomProps) {
  return (
    <TableHead>
      <TableRow>
        {headLabel.map((col) => (
          <TableCell
            key={col.id}
            align={col.align || 'left'}
            sx={{
              width: col.width,
              minWidth: col.minWidth,
            }}
          >
            {col.label}
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}
