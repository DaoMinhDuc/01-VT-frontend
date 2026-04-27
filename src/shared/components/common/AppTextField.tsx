import TextField, { TextFieldProps } from '@mui/material/TextField';
import { Controller, Control, FieldValues, Path } from 'react-hook-form';

type AppTextFieldProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  multiline?: boolean;
  rows?: number;
  disabled?: boolean;
  fullWidth?: boolean;
  slotProps?: TextFieldProps['slotProps'];
};

export function AppTextField<T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  type = 'text',
  required,
  multiline,
  rows,
  disabled,
  fullWidth = true,
  slotProps,
}: AppTextFieldProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          label={label}
          placeholder={placeholder}
          type={type}
          required={required}
          multiline={multiline}
          rows={rows}
          disabled={disabled}
          fullWidth={fullWidth}
          error={!!error}
          helperText={error?.message}
          slotProps={slotProps}
        />
      )}
    />
  );
}
