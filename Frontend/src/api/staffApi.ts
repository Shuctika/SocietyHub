import axiosClient from "./axiosClient";

import type { StaffComplaint } from "../types/Complaint";

export const staffApi = {
  getAssignedComplaints: () =>
    axiosClient
      .get<StaffComplaint[]>("staff/assigned")
      .then((res) => res.data),

  startWork: (complaintId: string) =>
    axiosClient
      .put<string>(
        `staff/complaints?id=${complaintId}&action=start`
      )
      .then((res) => res.data),
};