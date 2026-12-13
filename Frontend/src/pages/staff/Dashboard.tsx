import {
  Box,
  Card,
  CardContent,
  Chip,
  Typography,
} from "@mui/material";

import { useComplaints } from "../../hooks/useComplaints";

export default function StaffDashboard() {
  const {
    data: complaints = [],
    isLoading,
    isError,
  } = useComplaints();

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
        Failed to load assigned complaints.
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
        Staff Dashboard
      </Typography>

      <Typography
      sx={{ color:"text.secondary",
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
              "repeat(auto-fill, minmax(320px, 1fr))",
            gap: 2,
          }}
        >
          {complaints.map((complaint) => (
            <Card key={complaint.id}>
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{fontWeight:700,}}
                  >
                    {complaint.categoryName}
                  </Typography>

                  <Chip
                    label={complaint.status}
                    size="small"
                  />
                </Box>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1 }}
                >
                  #{complaint.id}
                </Typography>

                <Typography sx={{ mt: 2 }}>
                  {complaint.description}
                </Typography>

                <Box
                  sx={{
                    mt: 2,
                    p: 2,
                    borderRadius: 2,
                    backgroundColor:
                      "action.hover",
                  }}
                >
                  <Typography
                  sx={{fontWeight:700,
                  mb:1}}
                  >
                    Resident Details
                  </Typography>

                  <Typography variant="body2">
                    Name: {complaint.residentName}
                  </Typography>

                  <Typography variant="body2">
                    Flat:{" "}
                    {complaint.residentFlatNumber}
                  </Typography>

                  <Typography variant="body2">
                    Phone:{" "}
                    {complaint.residentPhoneNumber}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
}