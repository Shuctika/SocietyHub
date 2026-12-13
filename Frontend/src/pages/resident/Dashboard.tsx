import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  Typography,
} from "@mui/material";

import { useState } from "react";

import CreateComplaintForm from "./CreateComplaintForm";

import { useMyComplaints } from "../../hooks/useMyComplaints";

import ComplaintStats from "../../components/resident/ComplaintStats";

import ComplaintStatusChart from "../../components/resident/ComplaintStatusChart";

export default function Dashboard() {
  // -----------------------------------------
  // Create Complaint Dialog
  // -----------------------------------------
  
  const [
    openCreateComplaint,
    setOpenCreateComplaint,
  ] = useState(false);

  // -----------------------------------------
  // Get Resident Complaints
  // -----------------------------------------

  const {
    data: complaints = [],
    isLoading,
    isError,
  } = useMyComplaints();

  // -----------------------------------------
  // Complaint Statistics
  // -----------------------------------------

  const complaintStats = {
    total: complaints.length,

    pending: complaints.filter(
      (complaint:any) =>
        complaint.status === "Pending"
    ).length,

    assigned: complaints.filter(
      (complaint:any) =>
        complaint.status === "Assigned"
    ).length,

    inProgress: complaints.filter(
      (complaint:any) =>
        complaint.status === "Inprogress"
    ).length,

    resolved: complaints.filter(
      (complaint:any) =>
        complaint.status === "Closed"
    ).length,
  };

  // -----------------------------------------
  // Selected Complaint
  // -----------------------------------------

  // const [
  //   selectedComplaint,
  //   setSelectedComplaint,
  // ] = useState<Complaint | null>(null);

  // -----------------------------------------
  // Handlers
  // -----------------------------------------

  const handleOpenCreateComplaint = () => {
    setOpenCreateComplaint(true);
  };

  const handleCloseCreateComplaint = () => {
    setOpenCreateComplaint(false);
  };

  // // const handleViewDetails = (
  //   complaint: Complaint
  // ) => {
  //   setSelectedComplaint(complaint);
  // };

  // -----------------------------------------
  // Loading State
  // -----------------------------------------

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          py: 8,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  // -----------------------------------------
  // Error State
  // -----------------------------------------

  if (isError) {
    return (
      <Alert severity="error">
        Failed to load your complaints.
      </Alert>
    );
  }

  // -----------------------------------------
  // Dashboard
  // -----------------------------------------

  return (
    <Box>

      {/* ================================
          Header
          ================================ */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: {
            xs: "flex-start",
            sm: "center",
          },
          flexDirection: {
            xs: "column",
            sm: "row",
          },
          gap: 2,
          mb: 4,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
            }}
          >
            Dashboard
          </Typography>

          <Typography
            color="text.secondary"
          >
            Track your complaints and their
            progress.
          </Typography>
        </Box>

        <Button
          variant="contained"
          onClick={
            handleOpenCreateComplaint
          }
        >
          Create Complaint
        </Button>
      </Box>

      {/* ================================
          Statistics
          ================================ */}

      <ComplaintStats
        stats={complaintStats}
      />

      {/* ================================
          Chart + Recent Complaints
          ================================ */}

      <Grid
        container
        spacing={2}
        sx={{
          mt: 1,
        }}
      >

        {/* Complaint Status Chart */}

        <Grid
          size={{
            xs: 12,
            md: 4,
          }}
        >
          <ComplaintStatusChart
            stats={complaintStats}
          />
        </Grid>

        

      </Grid>

      {/* ================================
          Create Complaint Dialog
          ================================ */}

      <Dialog
        open={openCreateComplaint}
        onClose={
          handleCloseCreateComplaint
        }
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          Create Complaint
        </DialogTitle>

        <DialogContent>
          <CreateComplaintForm
            onClose={
              handleCloseCreateComplaint
            }
          />
        </DialogContent>
      </Dialog>

    </Box>
  );
}