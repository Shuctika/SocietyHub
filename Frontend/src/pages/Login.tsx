import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Link as MuiLink,
  InputAdornment,
  IconButton,
} from "@mui/material";

import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormValues } from "../schemas/authSchemas";
import { useLogin } from "../hooks/useAuth";
import {Visibility,VisibilityOff} from "@mui/icons-material"
import { useState } from "react";
import { useNotification } from "../context/NotificationContext";

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });


  const [showPassword, setShowPassword] = useState(false);
   const { showNotification } = useNotification();
  const {
    mutate: doLogin,
    isPending,
  } = useLogin();

  const onSubmit = (data: LoginFormValues) => {
    doLogin(data, {
      onSuccess: () => {
        showNotification(
          "Login successful!",
          "success"
        );
      },

      onError: () => {
        showNotification(
          "Invalid email or password.",
          "error"
        );
      },
    });
  };


  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        bgcolor: "#0f3663",
      }}
    >
      <Paper elevation={3} sx={{ p: 4, width: 360 }}>

        <Typography
          variant="h5"
          sx={{ mb: 2, fontWeight: 400 }}
        >
          Society Login
        </Typography>
        <form onSubmit={handleSubmit(onSubmit)}>

          <TextField
            label="Email"
            type="email"
            fullWidth
            margin="normal"
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            label="Password"
            type={showPassword ? "text" : "password"}
            fullWidth
            margin="normal"
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword((prev) => !prev)}
                      edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            disabled={isPending}
          >
            {isPending ? "Logging in..." : "Login"}
          </Button>

        </form>

        <Typography
          variant="body2"
          sx={{ mt: 2, textAlign: "center" }}
        >
          New here?{" "}
          <MuiLink component={Link} to="/register">
            Create an account
          </MuiLink>
        </Typography>
      </Paper>
    </Box>
  );
}


