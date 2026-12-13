import { TextField, type SxProps, type Theme } from "@mui/material";
import type { UseFormRegisterReturn } from "react-hook-form";

interface FormTextFieldProps {
  label: string;
  registration: UseFormRegisterReturn;
  error?: string;
  type?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  sx?: SxProps<Theme>;
  endAdornment?: React.ReactNode;
}

export default function FormTextField({
  label,
  registration,
  error,
  type = "text",
  inputMode,
  sx,
  endAdornment
}: FormTextFieldProps) {
  return (
    <TextField
      label={label}
      type={type}
      inputMode={inputMode}
      {...registration}
      error={!!error}
      helperText={error}
      fullWidth
      sx={sx}
      slotProps={{
        input: {
          endAdornment,
        },
        }}
    />
  );
}