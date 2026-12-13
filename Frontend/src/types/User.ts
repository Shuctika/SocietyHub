// Mirrors your User model
export interface User {
  id: string;
  societyId: string;
  name: string;
  email: string;
  userRole: "Resident" | "Admin" | "Staff";
  flatNumber?: string;
  phoneNumber?: string;
  department?: string;
  isActive: boolean;
  createdAt: string; // dates arrive as ISO strings over JSON, not Date objects
}