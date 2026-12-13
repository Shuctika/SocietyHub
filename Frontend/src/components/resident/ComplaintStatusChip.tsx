import {
  Chip,
} from "@mui/material";

import type {
  ComplaintStatus,
} from "../../types/Complaint";

interface ComplaintStatusChipProps {
  status: ComplaintStatus;
}

export default function ComplaintStatusChip({
  status,
}: ComplaintStatusChipProps) {

  const getLabel = () => {
    switch (status) {
      case "Pending":
        return "Pending";

      case "Assigned":
        return "Assigned";

      case "Inprogress":
        return "In Progress";

      case "CompletedAwaitingVerification":
        return "Awaiting Verification";

      case "Closed":
        return "Resolved";

      default:
        return status;
    }
  };

  return (
    <Chip
      label={getLabel()}
      size="small"
      variant="outlined"
    />
  );
}