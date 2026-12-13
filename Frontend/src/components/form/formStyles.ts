import type { SxProps, Theme } from "@mui/material";

export const textFieldSx: SxProps<Theme> = {
  "& .MuiInputBase-root": {
    backgroundColor: "#2a2f45",
    color: "#ffffff",
  },

  "& .MuiInputLabel-root": {
    color: "#ffffff",
  },

  "& .MuiInputLabel-root.Mui-focused": {
    color: "#ffffff",
  },

  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "#ffffff",
  },

  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "#ffffff",
  },

  "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
    {
      borderColor: "#ffffff",
    },

  "& .MuiFormHelperText-root": {
    color: "#ffffff",
  },
};