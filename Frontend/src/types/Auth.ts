export type UserRole = "Resident" | "Admin" | "Staff";

export interface LoginDto {
  email: string;
  password: string;
}

export interface LoginResponseDto {
  accessToken: string;
  userId: string;
  societyId: string;
  name: string;
  email: string;
  role: UserRole; // confirmed: backend record field is "Role"
}

export interface CreateSocietyDto {
  societyName: string;
  societyCode: string;
  address: string;
  adminName: string;
  adminEmail: string;
  password: string;
}

export interface RegisterResidentDto {
  societyCode: string;
  name: string;
  email: string;
  password: string;
  flatNumber: string;
  phoneNumber: string;
}

export interface CreateStaffDto {
  name: string;
  email: string;
  password: string;
  department: string;
  phoneNumber: string;
}