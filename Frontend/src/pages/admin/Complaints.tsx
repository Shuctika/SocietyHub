import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import { useState } from "react";

import {
  useAdminComplaints,
} from "../../hooks/useAdminComplaints";

import {
  useAdminStaff,
} from "../../hooks/useAdminStaff";

import {
  useAssignComplaint,
} from "../../hooks/useAssignComplaint";

export default function AdminComplaints() {

  const {
    data: complaints = [],
    isLoading: complaintsLoading,
    isError: complaintsError,
  } = useAdminComplaints();

  const {
    data: staff = [],
    isLoading: staffLoading,
  } = useAdminStaff();

  const assignComplaint =
    useAssignComplaint();

  const [selectedStaff, setSelectedStaff] =
    useState<Record<string, string>>({});
const handleAssign = (
  complaintId: string
) => {
  const staffId =
    selectedStaff[complaintId];

  if (!staffId)
    return;

  assignComplaint.mutate({
    complaintId,
    dto: {
      staffId,
      complaintId: ""
    },
  });
};


  if (complaintsLoading) {
    return (
      <Typography>
        Loading complaints...
      </Typography>
    );
  }


  if (complaintsError) {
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
        Complaints
      </Typography>


      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >

        {complaints.map((complaint:any) => (

          <Card key={complaint.id}>

            <CardContent>

              <Box
                sx={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  mb: 1,
                }}
              >

                <Typography
                  variant="h6"
                >
                  {complaint.categoryName}
                </Typography>

                <Chip
                  label={complaint.status}
                />

              </Box>


              <Typography
                color="text.secondary"
                sx={{mb:2}}
              >
                {complaint.description}
              </Typography>


              {complaint.assignedStaffId ? (

                <Typography>
                  Staff assigned
                </Typography>

              ) : (

                <Box
                  sx={{
                    display: "flex",
                    gap: 2,
                    alignItems: "center",
                  }}
                >

                  <TextField
                    select
                    label="Assign Staff"
                    value={
                      selectedStaff[
                        complaint.id
                      ] ?? ""
                    }
                    onChange={(event) =>
                      setSelectedStaff(
                        previous => ({
                          ...previous,
                          [complaint.id]:
                            event.target.value,
                        })
                      )
                    }
                    disabled={staffLoading}
                    sx={{
                      minWidth: 220,
                    }}
                  >

                    <MenuItem value="">
                      Select staff
                    </MenuItem>

                    {staff.map((member) => (
                      <MenuItem
                        key={member.id}
                        value={member.id}
                        >
                        <Box>
                            <Typography>
                            {member.name}
                            </Typography>

                            <Typography
                            variant="caption"
                            color="text.secondary"
                            >
                            {member.department}
                            </Typography>
                        </Box>
                        </MenuItem>
                    ))}

                  </TextField>


                  <Button
                    variant="contained"
                    disabled={
                      !selectedStaff[
                        complaint.id
                      ] ||
                      assignComplaint.isPending
                    }
                    onClick={() =>
                      handleAssign(
                        complaint.id
                      )
                    }
                  >
                    Assign
                  </Button>

                </Box>

              )}

            </CardContent>

          </Card>

        ))}

      </Box>

    </Box>
  );
}