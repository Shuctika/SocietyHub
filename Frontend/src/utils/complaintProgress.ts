// src/utils/complaintProgress.ts

import type {
  ComplaintStatus,
} from "../types/Complaint";

export function getComplaintProgress(
  status: ComplaintStatus
): number {
  switch (status) {
    case "Pending":
      return 20;

    case "Assigned":
      return 40;

    case "Inprogress":
      return 60;

    case "CompletedAwaitingVerification":
      return 80;

    case "Closed":
      return 100;

    default:
      return 0;
  }
}