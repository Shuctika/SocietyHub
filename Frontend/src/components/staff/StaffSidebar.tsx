import {
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import AssignmentIcon from "@mui/icons-material/Assignment";

import { useNavigate } from "react-router-dom";

export default function StaffSidebar() {
  const navigate = useNavigate();

  return (
    <Box sx={{ width: 240 }}>
      <List>
        <ListItemButton
          onClick={() =>
            navigate("/staff/dashboard")
          }
        >
          <ListItemIcon>
            <DashboardIcon />
          </ListItemIcon>

          <ListItemText primary="Dashboard" />
        </ListItemButton>

        <ListItemButton
          onClick={() =>
            navigate("/staff/complaints")
          }
        >
          <ListItemIcon>
            <AssignmentIcon />
          </ListItemIcon>

          <ListItemText
            primary="My Complaints"
          />
        </ListItemButton>
      </List>

      <Divider />
    </Box>
  );
}