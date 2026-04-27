import { useEffect } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import { useForm } from 'react-hook-form';

export interface FieldConfig {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
  title: string;
  fields: FieldConfig[];
  initialData?: any;
  loading?: boolean;
}

export function MasterDataFormDialog({ open, onClose, onSubmit, title, fields, initialData, loading }: Props) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    if (open) {
      if (initialData) {
        reset(initialData);
      } else {
        reset({});
      }
    }
  }, [open, initialData, reset]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>{initialData ? `Chỉnh sửa ${title}` : `Thêm mới ${title}`}</DialogTitle>
        <DialogContent dividers>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            {fields.map((field) => (
              <TextField
                key={field.name}
                {...register(field.name, { required: field.required ? 'Bắt buộc' : false })}
                label={field.label}
                type={field.type || 'text'}
                error={!!errors[field.name]}
                helperText={errors[field.name]?.message as string}
                fullWidth
              />
            ))}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={loading}>Hủy</Button>
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Đang lưu...' : 'Lưu lại'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
