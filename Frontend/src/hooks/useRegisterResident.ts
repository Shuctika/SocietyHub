import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { authApi } from "../api/authApi";
import type { RegisterResidentDto } from "../types/Auth";

export function useRegisterResident() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (dto: RegisterResidentDto) => authApi.registerResident(dto),
    onSuccess: () => {
      navigate("/login", {
        state: { message: "Registration successful! Please log in." },
      });
    },
  });
}