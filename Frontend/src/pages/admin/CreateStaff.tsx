import {
  Box,
  Button,
  Paper,
  Typography,
} from "@mui/material";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Path } from "react-hook-form";

import {
  createStaffSchema,
  type CreateStaffFormValues,
} from "../../schemas/authSchemas";

import { useCreateStaff } from "../../hooks/useCreateStaff";
import FormTextField from "../../components/form/FormTextField";
import { textFieldSx } from "../../components/form/formStyles";

interface CreateStaffFormProps {
  onClose: () => void;
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
}

const fields: {
  name: Path<CreateStaffFormValues>;
  label: string;
  type?: string;
}[] = [
  {
    name: "name",
    label: "Name",
    type: "text",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
  },
  {
    name: "password",
    label: "Password",
    type: "password",
  },
  {
    name: "department",
    label: "Department",
    type: "text",
  },
  {
    name: "phoneNumber",
    label: "Phone Number",
    type: "text",
  },
];

export default function CreateStaffForm({
  onClose,
  onSuccess,
  onError,
}: CreateStaffFormProps) {
  const createStaff = useCreateStaff();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateStaffFormValues>({
    resolver: zodResolver(createStaffSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      department: "",
      phoneNumber: "",
    },
  });

  const onSubmit = (data: CreateStaffFormValues) => {
  createStaff.mutate(data, {
    onSuccess: () => {
      reset();
      onSuccess("Staff created successfully!");
      onClose();
    },
    onError: () => {
      onError("Failed to create staff.");
    },
  });
};

  return (
    <Paper
      sx={{
        p: 4,
        bgcolor: "#090f27",
        color: "#ffffff",
      }}
    >
      <Typography
        variant="h5"
        sx={{
          mb: 3,
          color: "#ffffff",
        }}
      >
        Create Staff
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        {fields.map((field) => (
          <FormTextField
            key={field.name}
            label={field.label}
            type={field.type}
            registration={register(field.name)}
            error={errors[field.name]?.message}
            sx={textFieldSx}
          />
        ))}

        <Button
          type="submit"
          variant="contained"
          disabled={createStaff.isPending}
          sx={{ mt: 1 }}
        >
          {createStaff.isPending
            ? "Creating..."
            : "Create Staff"}
        </Button>
      </Box>
    </Paper>
  );
}