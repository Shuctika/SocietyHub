import {
  Box,
  LinearProgress,
  Typography,
} from "@mui/material";

import type {
  ComplaintStatus,
} from "../../types/Complaint";

import {
  getComplaintProgress,
} from "../../utils/complaintProgress";

interface ComplaintProgressProps {
  status: ComplaintStatus;
}

export default function ComplaintProgress({
  status,
}: ComplaintProgressProps) {

  const progress =
    getComplaintProgress(status);

  return (
    <Box sx={{ mt: 2 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 0.5,
        }}
      >
        <Typography
          variant="body2"
          color="text.secondary"
        >
          Progress
        </Typography>

        <Typography
          variant="body2"
          sx={{fontWeight:600}}
        >
          {progress}%
        </Typography>
      </Box>

      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{
          height: 8,
          borderRadius: 4,
        }}
      />
    </Box>
  );
}