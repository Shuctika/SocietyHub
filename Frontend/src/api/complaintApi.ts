import axiosClient from "./axiosClient";
import type {
  Complaint,
  CreateComplaintDto,
  RejectCompletionDto,
  VerifyOtpDto,
} from "../types/Complaint";

export const complaintApi = {

  // Resident: create complaint
  createComplaint: (dto: CreateComplaintDto) =>
    axiosClient
      .post<string>("complaints", dto)
      .then((res) => res.data),

  // Resident: get own complaints
  getMyComplaints: () =>
    axiosClient
      .get<Complaint[]>("complaints/my")
      .then((res) => res.data),

  // Resident: get complaint history
  getComplaintHistory: (complaintId: string) =>
    axiosClient
      .get(`complaints/${complaintId}/history`)
      .then((res) => res.data),

  // Resident: verify completed work
  verifyComplaint: (
    complaintId: string,
    dto: VerifyOtpDto
  ) =>
    axiosClient
      .post<string>(
        `complaints/action?id=${complaintId}&action=verify`,
        dto
      )
      .then((res) => res.data),

  // Resident: reject completed work
  rejectComplaint: (
    complaintId: string,
    dto: RejectCompletionDto
  ) =>
    axiosClient
      .post<string>(
        `complaints/reject?id=${complaintId}`,
        dto
      )
      .then((res) => res.data),
};