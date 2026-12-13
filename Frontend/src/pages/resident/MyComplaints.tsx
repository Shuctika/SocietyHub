import {
  Box,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";

import { useState } from "react";
import type { Complaint } from "../../types/Complaint";
import {useMyComplaints} from "../../hooks/useMyComplaints";
import ComplaintCard from "../../components/resident/ComplaintCard";

export default function MyComplaints() {
  const {
    data: complaints = [],
    isLoading,
    isError,
  } = useMyComplaints();

  const [selectedComplaint, setSelectedComplaint] =
    useState<Complaint | null>(null);

  const handleViewDetails = (complaint: Complaint) => {
    setSelectedComplaint(complaint);
  };

  const handleCloseDetails = () => {
    setSelectedComplaint(null);
  };

  if (isLoading) {
    return <Typography>Loading complaints...</Typography>;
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
        sx={{fontWeight:"bold",
        mb:3}} 
      >
        My Complaints
      </Typography>

      {complaints.length === 0 ? (
        <Typography color="text.secondary">
          You haven't submitted any complaints yet.
        </Typography>
      ) : (
        <Box
  sx={{
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fill, minmax(320px, 1fr))",
    gap: 2.5,
  }}
>
  {complaints.map((complaint) => (
    <ComplaintCard
      key={complaint.id}
      complaint={complaint}
      onViewDetails={handleViewDetails}
    />
  ))}
</Box>
      )}

      {/* Details Dialog */}
      <Dialog
        open={selectedComplaint !== null}
        onClose={handleCloseDetails}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          Complaint Details
        </DialogTitle>

        <DialogContent>
          {selectedComplaint && (
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2">
                Category
              </Typography>

              <Typography sx={{ mb:2}}>
                {selectedComplaint.categoryName}
              </Typography>

              <Typography variant="subtitle2">
                Description
              </Typography>

              <Typography sx={{ mb:2}}>
                {selectedComplaint.description}
              </Typography>

              <Typography variant="subtitle2">
                Status
              </Typography>

              <Chip
                label={selectedComplaint.status}
                sx={{ mb: 2 }}
              />

              {selectedComplaint.assignedStaffId && (
                <>
                  <Typography
                    variant="h6"
                    sx={{ mt: 2, mb: 2 }}
                  >
                    Assigned Staff
                  </Typography>

                  <Typography variant="subtitle2">
                    Name
                  </Typography>

                  <Typography sx={{ mb:1}}>
                    {selectedComplaint.assignedStaffName ??
                      "Not available"}
                  </Typography>

                  <Typography variant="subtitle2">
                    Department
                  </Typography>

                  <Typography sx={{ mb:1}}>
                    {selectedComplaint.assignedStaffDepartment ??
                      "Not available"}
                  </Typography>

                  <Typography variant="subtitle2">
                    Phone Number
                  </Typography>

                  <Typography>
                    {selectedComplaint.assignedStaffPhoneNumber ??
                      "Not available"}
                  </Typography>
                </>
              )}

              {!selectedComplaint.assignedStaffId && (
                <Typography
                  color="text.secondary"
                  sx={{ mt: 2 }}
                >
                  Staff has not been assigned yet.
                </Typography>
              )}
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
}