import {
  Box,
  Button,
  IconButton,
  InputAdornment,
} from "@mui/material";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

import { useState } from "react";

import {
  useForm,
} from "react-hook-form";

import {
  zodResolver,
} from "@hookform/resolvers/zod";

import FormTextField
  from "../form/FormTextField";

import {
  textFieldSx,
} from "../form/formStyles";

import {
  createStaffSchema,
  type CreateStaffFormValues,
} from "../../schemas/authSchemas";

import {
  useCreateStaff,
} from "../../hooks/useCreateStaff";

import {
  useNotification,
} from "../../context/NotificationContext";

interface CreateStaffFormProps {
  onClose: () => void;
}

export default function CreateStaffForm({
  onClose,
}: CreateStaffFormProps) {

  const {
    showNotification,
  } = useNotification();

  const createStaff =
    useCreateStaff();

  const [showPassword, setShowPassword] =
    useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
    },
  } = useForm<CreateStaffFormValues>({
    resolver:
      zodResolver(createStaffSchema),

    defaultValues: {
      name: "",
      email: "",
      password: "",
      department: "",
      phoneNumber: "",
    },
  });


  const onSubmit = (
    data: CreateStaffFormValues
  ) => {

    createStaff.mutate(
      data,
      {
        onSuccess: () => {

          reset();

          showNotification(
            "Staff created successfully!",
            "success"
          );

          onClose();
        },

        onError: (error) => {

          console.error(
            "CREATE STAFF ERROR:",
            error
          );

          showNotification(
            "Failed to create staff.",
            "error"
          );
        },
      }
    );
  };


  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
    >

      <FormTextField
        label="Name"
        registration={register("name")}
        error={
          errors.name?.message
        }
        sx={textFieldSx}
      />


      <FormTextField
        label="Email"
        type="email"
        registration={register("email")}
        error={
          errors.email?.message
        }
        sx={textFieldSx}
      />


      <FormTextField
        label="Password"
        type={
          showPassword
            ? "text"
            : "password"
        }
        registration={register("password")}
        error={
          errors.password?.message
        }
        sx={textFieldSx}
        endAdornment={
          <InputAdornment position="end">
            <IconButton
              onClick={() =>
                setShowPassword(
                  previous =>
                    !previous
                )
              }
              edge="end"
            >
              {showPassword ? (
                <VisibilityOff />
              ) : (
                <Visibility />
              )}
            </IconButton>
          </InputAdornment>
        }
      />


      <FormTextField
        label="Department"
        registration={register("department")}
        error={
          errors.department?.message
        }
        sx={textFieldSx}
      />


      <FormTextField
        label="Phone Number"
        registration={register(
          "phoneNumber"
        )}
        error={
          errors.phoneNumber?.message
        }
        inputMode="numeric"
        sx={textFieldSx}
      />


      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          gap: 2,
          mt: 2,
        }}
      >

        <Button
          type="button"
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          variant="contained"
          disabled={
            createStaff.isPending
          }
        >
          {createStaff.isPending
            ? "Creating..."
            : "Create Staff"}
        </Button>

      </Box>

    </Box>
  );
}