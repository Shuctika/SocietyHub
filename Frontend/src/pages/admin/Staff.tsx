import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";

import { useState } from "react";

import CreateStaffForm
  from "../../components/admin/CreateStaffForm";

import { useAdminStaff }
  from "../../hooks/useAdminStaff";

export default function AdminStaff() {

  const [openCreate, setOpenCreate] =
    useState(false);

  const {
    data: staff = [],
    isLoading,
    isError,
  } = useAdminStaff();

  return (
    <Box>

      {/* Header */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{fontWeight:"bold"}}
          >
            Staff
          </Typography>

          <Typography
            color="text.secondary"
          >
            Manage society staff
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() =>
            setOpenCreate(true)
          }
        >
          Add Staff
        </Button>
      </Box>


      {isLoading && (
        <Typography>
          Loading staff...
        </Typography>
      )}


      {isError && (
        <Typography color="error">
          Failed to load staff.
        </Typography>
      )}


      {!isLoading && !isError && (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 2,
          }}
        >
          {staff.map((member:any) => (
            <Card key={member.id}>
              <CardContent>

                <Typography
                  variant="h6"
                >
                  {member.name}
                </Typography>

                <Typography>
                  {member.email}
                </Typography>

                <Typography
                  color="text.secondary"
                >
                  {member.department}
                </Typography>

              </CardContent>
            </Card>
          ))}
        </Box>
      )}


      {/* Create Staff */}

      <Dialog
        open={openCreate}
        onClose={() =>
          setOpenCreate(false)
        }
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          Create Staff
        </DialogTitle>

        <DialogContent>
          <CreateStaffForm
            onClose={() =>
              setOpenCreate(false)
            }
          />
        </DialogContent>
      </Dialog>

    </Box>
  );
}