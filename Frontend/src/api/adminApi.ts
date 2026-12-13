import axiosClient from "./axiosClient";
import type { CreateStaffDto } from "../types/Auth";
import type { Complaint } from "../types/Complaint";
import type { AssignComplaintDto, Staff } from "../types/ComplaintAssign";

export const adminApi = {
  createStaff: (data: CreateStaffDto) =>
    axiosClient
      .post("admin/staff", data)
      .then((res) => res.data),
  
  getComplaints: () =>
    axiosClient
      .get<Complaint[]>("admin/complaints")
      .then(res => res.data),

  getStaff: () =>
    axiosClient
      .get<Staff[]>("admin/staff")
      .then(res => res.data),

  assignComplaint: (
  complaintId: string,
  dto: AssignComplaintDto
) =>
  axiosClient
    .post<string>(
      `admin/complaints?id=${complaintId}&action=assign`,
      dto
    )
    .then(res => res.data),
};