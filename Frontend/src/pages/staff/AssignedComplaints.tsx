import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Typography,
} from "@mui/material";

import { useComplaints } from "../../hooks/useComplaints";
import { useStartWork } from "../../hooks/useStartWork";

export default function StaffComplaints() {
  const {
    data: complaints = [],
    isLoading,
    isError,
  } = useComplaints();
  const startWork = useStartWork();
  if (isLoading) {
    return (
      <Typography>
        Loading complaints...
      </Typography>
    );
  }

  if (isError) {
    return (
      <Typography color="error">
        Failed to load complaints.
      </Typography>
    );
  }

  return (
    <Box>
      <Typography
        variant="h4"
        sx={{fontWeight:700,
        mb:1}}
      >
        My Complaints
      </Typography>

      <Typography
      sx={{color:"text.secondary",
        mb:3}}
      >
        Complaints assigned to you
      </Typography>

      {complaints.length === 0 ? (
        <Typography color="text.secondary">
          No complaints have been assigned to you.
        </Typography>
      ) : (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(360px, 1fr))",
            gap: 3,
          }}
        >
          {complaints.map((complaint) => (
            <Card
              key={complaint.id}
              sx={{
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                transition: "0.2s",

                "&:hover": {
                  boxShadow:
                    "0 6px 18px rgba(0,0,0,0.12)",
                  transform: "translateY(-2px)",
                },
              }}
            >
              <CardContent sx={{ p: 2.5 }}>
                {/* Header */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: 2,
                  }}
                >
                  <Box>
                    <Typography
                      variant="h6"
                      sx={{fontWeight:700}}
                    >
                      {complaint.categoryName}
                    </Typography>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      #{complaint.id}
                    </Typography>
                  </Box>

                  <Chip
                    label={complaint.status}
                    size="small"
                    color={
                      complaint.status ===
                      "Assigned"
                        ? "warning"
                        : complaint.status ===
                          "Inprogress"
                        ? "info"
                        : complaint.status ===
                          "Closed"
                        ? "success"
                        : "default"
                    }
                  />
                </Box>

                {/* Description */}
                <Box sx={{ mt: 2 }}>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    Complaint
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.5,
                      lineHeight: 1.5,
                    }}
                  >
                    {complaint.description}
                  </Typography>
                </Box>

                <Divider sx={{ my: 2 }} />

                {/* Resident Information */}
                <Typography
                  variant="subtitle1"
                  sx={{fontWeight:700,
                    mb:1.5}}
                >
                  Resident Details
                </Typography>

                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns:
                      "1fr 1fr",
                    gap: 1.5,
                  }}
                >
                  <Box>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      Name
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{fontWeight:600}}
                    >
                      {complaint.residentName}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      Flat
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{fontWeight:600}}
                    >
                      {complaint.residentFlatNumber}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      gridColumn: "1 / -1",
                    }}
                  >
                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      Phone
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{fontWeight:600}}
                    >
                      {complaint.residentPhoneNumber}
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                {/* Action */}
                <Button
  fullWidth
  variant="contained"
  disabled={
    complaint.status !== "Assigned" ||
    startWork.isPending
  }
  onClick={() => {
    startWork.mutate(complaint.id);
  }}
>
  {startWork.isPending
    ? "STARTING..."
    : complaint.status === "Assigned"
    ? "START WORK"
    : complaint.status === "Inprogress"
    ? "WORK IN PROGRESS"
    : complaint.status === "Closed"
    ? "COMPLETED"
    : complaint.status}
</Button>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
}