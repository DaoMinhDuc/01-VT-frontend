import Button, { ButtonProps } from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import { ReactNode } from 'react';

type AppButtonProps = ButtonProps & {
  loading?: boolean;
  children: ReactNode;
};

export function AppButton({
  loading,
  disabled,
  children,
  startIcon,
  ...rest
}: AppButtonProps) {
  return (
    <Button
      disabled={disabled || loading}
      startIcon={loading ? <CircularProgress size={16} color="inherit" /> : startIcon}
      {...rest}
    >
      {children}
    </Button>
  );
}
