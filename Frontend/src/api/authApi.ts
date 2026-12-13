import axiosClient from "./axiosClient";
import type {
  LoginDto,
  LoginResponseDto,
  CreateSocietyDto,
  RegisterResidentDto
} from "../types/Auth";

export const authApi = {
  login: (dto: LoginDto) =>
    axiosClient
      .post<LoginResponseDto>(
        "auth/login",
        dto
      )
      .then((res) => res.data),

  refresh: () =>
    axiosClient
      .post<{ accessToken: string }>(
        "auth/refresh"
      )
      .then((res) => res.data),
  logout: () =>
    axiosClient
      .post("auth/logout")
      .then((res) => res.data),
  registerSociety: (dto: CreateSocietyDto) =>
    axiosClient
      .post<string>(
        "auth/register-society",
        dto
      )
      .then((res) => res.data),

  registerResident: (dto: RegisterResidentDto) =>
    axiosClient
      .post<string>(
        "auth/register-resident",
        dto
      )
      .then((res) => res.data),
};