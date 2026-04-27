import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import { Controller, Control, FieldValues, Path } from 'react-hook-form';

type Option = {
  value: string | number;
  label: string;
};

type AppSelectProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  options: Option[];
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
};

export function AppSelect<T extends FieldValues>({
  name,
  control,
  label,
  options,
  placeholder,
  required,
  disabled,
  fullWidth = true,
}: AppSelectProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          select
          label={label}
          required={required}
          disabled={disabled}
          fullWidth={fullWidth}
          error={!!error}
          helperText={error?.message}
          value={field.value ?? ''}
        >
          {placeholder && (
            <MenuItem value="" disabled>
              {placeholder}
            </MenuItem>
          )}
          {options.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </TextField>
      )}
    />
  );
}
