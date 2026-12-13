import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { authApi } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import type { LoginDto, UserRole } from "../types/Auth";

export function useLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (dto: LoginDto) => authApi.login(dto),
    onSuccess: (data) => {
      login(data); // populate AuthContext + localStorage

      const roleRoutes: Record<UserRole, string> = {
        Admin: "/admin/dashboard",
        Resident: "/resident/dashboard",
        Staff: "/staff/dashboard",
      };
      navigate(roleRoutes[data.role]);
    },
  });
}