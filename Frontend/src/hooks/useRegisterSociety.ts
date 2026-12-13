import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { authApi } from "../api/authApi";
import type { CreateSocietyDto } from "../types/Auth";

export function useRegisterSociety() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (dto: CreateSocietyDto) => authApi.registerSociety(dto),
    onSuccess: () => {
      // Society + admin created — but they're NOT logged in yet
      // (register endpoint doesn't return a token). Send them to
      // login rather than trying to auto-authenticate here.
      navigate("/login", {
        state: { message: "Society created! Please log in." },
      });
    },
  });
}