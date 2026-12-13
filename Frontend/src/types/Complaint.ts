export interface CreateComplaintDto {
  categoryId: string | null;
  isOtherCategory: boolean;
  customCategory: string | null;
  description: string;
}

export interface Complaint {
  id: string;
  societyId: string;
  userId: string;

  categoryId: string | null;
  categoryName: string;
  customCategory: string | null;

  description: string;

  assignedStaffId: string | null;
  status: ComplaintStatus;
  assignedStaffName: string | null;
  assignedStaffDepartment: string | null;
  assignedStaffPhoneNumber: string | null;
  completionOtp: string | null;
  otpExpiry: string | null;

  rating: number | null;
  feedback: string | null;

  createdAt: string;
  completedAt: string | null;
}

export interface StaffComplaint {
  id: string;
  categoryName: string;
  description: string;
  status: ComplaintStatus;
  userId: string;
  residentName: string;
  residentPhoneNumber: string;
  residentFlatNumber: string;
  createdAt: string;
}

export interface VerifyOtpDto {
  otp: string;
  rating: number;
  feedback: string | null;
}

export interface RejectCompletionDto {
  reason: string;
}

export type ComplaintStatus =
  | "Pending"
  | "Assigned"
  | "Inprogress"
  | "CompletedAwaitingVerification"
  | "Closed";