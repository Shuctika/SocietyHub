import { useState } from "react";

import {
  useForm,
  type FieldErrors,
  type Path,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
  Box,
  Button,
  Typography,
  Paper,
  ToggleButtonGroup,
  ToggleButton,
  Link as MuiLink,
  InputAdornment,
  IconButton,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

import { Link } from "react-router-dom";

import {
  registerFormSchema,
  type RegisterFormValues,
} from "../schemas/authSchemas";

import { useRegisterSociety } from "../hooks/useRegisterSociety";
import { useRegisterResident } from "../hooks/useRegisterResident";

import FormTextField from "../components/form/FormTextField";
import { textFieldSx } from "../components/form/formStyles";

import { useNotification } from "../context/NotificationContext";


function SocietyFields({
  register,
  errors,
  showPassword,
  setShowPassword,
}: {
  register: ReturnType<
    typeof useForm<RegisterFormValues>
  >["register"];

  errors: FieldErrors<
    Extract<RegisterFormValues, { role: "society" }>
  >;

  showPassword: boolean;

  setShowPassword: React.Dispatch<
    React.SetStateAction<boolean>
  >;
}) {
  const fields: {
    name: Path<
      Extract<RegisterFormValues, { role: "society" }>
    >;
    label: string;
    type?: string;
  }[] = [
    {
      name: "societyName",
      label: "Society Name",
    },
    {
      name: "societyCode",
      label: "Society Code",
    },
    {
      name: "address",
      label: "Address",
    },
    {
      name: "adminName",
      label: "Admin Name",
    },
    {
      name: "adminEmail",
      label: "Admin Email",
      type: "email",
    },
  ];

  return (
    <>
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

      <FormTextField
        label="Password"
        type={showPassword ? "text" : "password"}
        registration={register("password")}
        error={errors.password?.message}
        sx={textFieldSx}
        endAdornment={
          <InputAdornment position="end">
            <IconButton
              onClick={() =>
                setShowPassword((prev) => !prev)
              }
              edge="end"
              sx={{ color: "white" }}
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
    </>
  );
}


function ResidentFields({
  register,
  errors,
  showPassword,
  setShowPassword,
}: {
  register: ReturnType<
    typeof useForm<RegisterFormValues>
  >["register"];

  errors: FieldErrors<
    Extract<RegisterFormValues, { role: "resident" }>
  >;

  showPassword: boolean;

  setShowPassword: React.Dispatch<
    React.SetStateAction<boolean>
  >;
}) {
  const fields: {
    name: Path<
      Extract<RegisterFormValues, { role: "resident" }>
    >;
    label: string;
    type?: string;
    inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  }[] = [
    {
      name: "societyCode",
      label: "Society Code",
    },
    {
      name: "name",
      label: "Full Name",
    },
    {
      name: "email",
      label: "Email",
      type: "email",
    },
    {
      name: "flatNumber",
      label: "Flat Number",
    },
    {
      name: "phoneNumber",
      label: "Phone Number",
      inputMode: "numeric",
    },
  ];

  return (
    <>
      {fields.map((field) => (
        <FormTextField
          key={field.name}
          label={field.label}
          type={field.type}
          inputMode={field.inputMode}
          registration={register(field.name)}
          error={errors[field.name]?.message}
          sx={textFieldSx}
        />
      ))}

      <FormTextField
        label="Password"
        type={showPassword ? "text" : "password"}
        registration={register("password")}
        error={errors.password?.message}
        sx={textFieldSx}
        endAdornment={
          <InputAdornment position="end">
            <IconButton
              onClick={() =>
                setShowPassword((prev) => !prev)
              }
              edge="end"
              sx={{ color: "white" }}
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
    </>
  );
}


export default function Register() {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      role: "resident",
    } as Partial<RegisterFormValues>,
  });

  const role = watch("role");

  const [showPassword, setShowPassword] =
    useState(false);

  const { showNotification } = useNotification();

  const registerSociety = useRegisterSociety();
  const registerResident = useRegisterResident();

  const societyErrors = errors as FieldErrors<
    Extract<RegisterFormValues, { role: "society" }>
  >;

  const residentErrors = errors as FieldErrors<
    Extract<RegisterFormValues, { role: "resident" }>
  >;


  const onSubmit = (data: RegisterFormValues) => {

    // -----------------------------
    // Society Registration
    // -----------------------------

    if (data.role === "society") {
      registerSociety.mutate(
        {
          societyName: data.societyName,
          societyCode: data.societyCode,
          address: data.address,
          adminName: data.adminName,
          adminEmail: data.adminEmail,
          password: data.password,
        },
        {
          onSuccess: () => {
            showNotification(
              "Society registered successfully!",
              "success"
            );
          },

          onError: () => {
            showNotification(
              "Failed to register society.",
              "error"
            );
          },
        }
      );

      return;
    }


    // -----------------------------
    // Resident Registration
    // -----------------------------

    registerResident.mutate(
      {
        societyCode: data.societyCode,
        name: data.name,
        email: data.email,
        flatNumber: data.flatNumber,
        phoneNumber: data.phoneNumber,
        password: data.password,
      },
      {
        onSuccess: () => {
          showNotification(
            "Account created successfully!",
            "success"
          );
        },

        onError: () => {
          showNotification(
            "Failed to create account.",
            "error"
          );
        },
      }
    );

  };


  const isPending =
    registerSociety.isPending ||
    registerResident.isPending;


  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        bgcolor: "#131f55",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: 420,
          bgcolor: "#090f27",
        }}
      >
        <Typography
          variant="h5"
          sx={{
            mb: 2,
            fontWeight: 600,
            color: "#ffffff",
          }}
        >
          Create an Account
        </Typography>


        {/* Role Selection */}

        <ToggleButtonGroup
          value={role}
          exclusive
          fullWidth
          sx={{
            mb: 3,
            bgcolor: "#383e44",
          }}
          onChange={(_, newRole) => {
            if (newRole) {
              setValue("role", newRole);
            }
          }}
        >
          <ToggleButton
            value="resident"
            sx={{
              color: "#ffffff",
              bgcolor: "#383e44",

              "&.Mui-selected": {
                bgcolor: "#2f79c2",
                color: "#ffffff",
              },

              "&.Mui-selected:hover": {
                bgcolor: "#2f79c2",
              },
            }}
          >
            I'm a Resident
          </ToggleButton>


          <ToggleButton
            value="society"
            sx={{
              color: "#ffffff",
              bgcolor: "#383e44",

              "&.Mui-selected": {
                bgcolor: "#2f79c2",
                color: "#ffffff",
              },

              "&.Mui-selected:hover": {
                bgcolor: "#2f79c2",
              },
            }}
          >
            Register a Society
          </ToggleButton>
        </ToggleButtonGroup>


        <form onSubmit={handleSubmit(onSubmit)}>

          <input
            type="hidden"
            {...register("role")}
          />


          {/* Society Fields */}

          {role === "society" && (
            <SocietyFields
              register={register}
              errors={societyErrors}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
            />
          )}


          {/* Resident Fields */}

          {role === "resident" && (
            <ResidentFields
              register={register}
              errors={residentErrors}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
            />
          )}


          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            disabled={isPending}
          >
            {isPending
              ? "Creating..."
              : "Create Account"}
          </Button>

        </form>


        <Typography
          variant="body2"
          sx={{
            mt: 2,
            textAlign: "center",
            color: "#ffffff",
          }}
        >
          Already have an account?{" "}

          <MuiLink
            sx={{ color: "#6aa2eb" }}
            component={Link}
            to="/login"
          >
            Log in
          </MuiLink>
        </Typography>

      </Paper>
    </Box>
  );
}