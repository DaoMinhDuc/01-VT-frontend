import Chip from '@mui/material/Chip';

const STATUS_MAP: Record<string, { label: string; color: 'warning' | 'success' | 'error' }> = {
  draft: { label: 'Nháp', color: 'warning' },
  confirmed: { label: 'Đã xác nhận', color: 'success' },
  cancelled: { label: 'Đã hủy', color: 'error' },
  active: { label: 'Active', color: 'success' },
  inactive: { label: 'Inactive', color: 'error' },
};

type StatusChipProps = {
  status: string;
};

export function StatusChip({ status }: StatusChipProps) {
  const config = STATUS_MAP[status] || { label: status, color: 'default' as const };
  return (
    <Chip
      label={config.label}
      color={config.color}
      size="small"
      variant="outlined"
      sx={{ fontWeight: 500, borderRadius: '20px' }}
    />
  );
}
