import { z } from "zod";

const societyBranch = z.object({
  role: z.literal("society"),
  societyName: z.string().min(3, "Society name must be at least 3 characters"),
  societyCode: z
    .string()
    .min(4, "Society code must be at least 4 characters")
    .regex(/^[A-Za-z0-9]+$/, "Only letters and numbers allowed"),
  address: z.string().min(5, "Address is too short"),
  adminName: z.string().min(2, "Name is too short"),
  adminEmail: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const residentBranch = z.object({
  role: z.literal("resident"),
  societyCode: z.string().min(1, "Society code is required"),
  name: z.string().min(2, "Name is too short"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  flatNumber: z.string().min(1, "Flat number is required"),
  phoneNumber: z.string().regex(/^\d{10}$/, "Phone number must be exactly 10 digits"),
});

export const createStaffSchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 2 characters"),

  email: z
    .string()
    .min(1, "Email is required")
    .email("Enter a valid email"),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),

  department: z
    .string()
    .min(3, "Department is required"),

  phoneNumber: z
    .string()
    .regex(
      /^\d{10}$/,
      "Phone number must be exactly 10 digits"
    ),
});

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Enter a valid email"),

  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
});
// discriminatedUnion uses the "role" field to decide WHICH branch's rules
// apply — so societyName is required only when role === "society", etc.
// This is one schema, not two, so it's one thing to maintain.
export const registerFormSchema = z.discriminatedUnion("role", [
  societyBranch,
  residentBranch,
]);

export type RegisterFormValues = z.infer<typeof registerFormSchema>;
export type LoginFormValues = z.infer<typeof loginSchema>;
export type CreateStaffFormValues=z.infer<typeof createStaffSchema>;