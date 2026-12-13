import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";

import type { Complaint } from "../../types/Complaint";

interface ComplaintCardProps {
  complaint: Complaint;
  onViewDetails: (complaint: Complaint) => void;
}

function getProgress(status: Complaint["status"]): number {
  switch (status) {
    case "Pending":
      return 0;

    case "Assigned":
      return 25;

    case "Inprogress":
      return 50;

    case "CompletedAwaitingVerification":
      return 90;

    case "Closed":
      return 100;

    default:
      return 0;
  }
}

function getStatusLabel(status: Complaint["status"]): string {
  switch (status) {
    case "Pending":
      return "Awaiting Assignment";

    case "Assigned":
      return "Assigned to Staff";

    case "Inprogress":
      return "Work in Progress";

    case "CompletedAwaitingVerification":
      return "Awaiting Verification";

    case "Closed":
      return "Completed";

    default:
      return "Unknown";
  }
}

function getStatusDescription(
  status: Complaint["status"]
): string {
  switch (status) {
    case "Pending":
      return "Your complaint is waiting to be assigned to a staff member.";

    case "Assigned":
      return "A staff member has been assigned to your complaint.";

    case "Inprogress":
      return "The assigned staff member is currently working on your complaint.";

    case "CompletedAwaitingVerification":
      return "The work has been completed. Please verify the work using the OTP.";

    case "Closed":
      return "Your complaint has been completed and verified.";

    default:
      return "";
  }
}

function getChipColor(
  status: Complaint["status"]
): "default" | "primary" | "warning" | "success" {
  switch (status) {
    case "Pending":
      return "default";

    case "Assigned":
      return "primary";

    case "Inprogress":
      return "warning";

    case "CompletedAwaitingVerification":
      return "warning";

    case "Closed":
      return "success";

    default:
      return "default";
  }
}

export default function ComplaintCard({
  complaint,
  onViewDetails,
}: ComplaintCardProps) {
  const progress = getProgress(complaint.status);

  return (
    <Card
      elevation={0}
      sx={{
        width: "100%",
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        backgroundColor: "#ffffff",
        transition: "all 0.2s ease",

        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
        },
      }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        {/* Header */}
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 2,
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="h6"
              
              sx={{
                fontWeight:700,
                textTransform: "capitalize",
                mb: 0.75,
              }}
            >
              {complaint.categoryName}
            </Typography>

            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                wordBreak: "break-all",
              }}
            >
              #{complaint.id}
            </Typography>
          </Box>

          <Chip
            label={complaint.status}
            color={getChipColor(complaint.status)}
            size="small"
            sx={{
              flexShrink: 0,
              fontWeight: 500,
            }}
          />
        </Stack>

        {/* Description */}
        <Typography
          sx={{
            mt: 2,
            color: "text.primary",
            lineHeight: 1.6,
          }}
        >
          {complaint.description}
        </Typography>

        {/* Progress */}
        <Box sx={{ mt: 2.5 }}>
          <Stack
            direction="row"          
            sx={{ mb: 0.75,justifyContent:"space-between",
            alignItems:"center" }}
          >
            <Typography
              variant="body2"
              color="text.secondary"
            >
              Progress
            </Typography>

            <Typography
              variant="body2"
              sx={{fontWeight:700}}        
            >
              {progress}%
            </Typography>
          </Stack>

          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 8,
              borderRadius: 10,
              backgroundColor: "#e8f1fb",

              "& .MuiLinearProgress-bar": {
                borderRadius: 10,
              },
            }}
          />
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Status information */}
        <Box>
          <Typography
            variant="body2"
            sx={{ mb: 0.5,fontWeight:700 }}
          >
            {getStatusLabel(complaint.status)}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ lineHeight: 1.5 }}
          >
            {getStatusDescription(complaint.status)}
          </Typography>
        </Box>

        {/* Action */}
        <Box
          sx={{
            display: "flex",
            justifyContent: {
              xs: "stretch",
              sm: "flex-end",
            },
            mt: 2.5,
          }}
        >
          <Button
            variant="outlined"
            fullWidth
            sx={{
              maxWidth: {
                xs: "100%",
                sm: 160,
              },
              borderRadius: 2,
              fontWeight: 600,
            }}
            onClick={() => onViewDetails(complaint)}
          >
            View Details
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}