import {
  Box,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import PeopleIcon from "@mui/icons-material/People";
import CategoryIcon from "@mui/icons-material/Category";
import LogoutIcon from "@mui/icons-material/Logout";

import { useNavigate } from "react-router-dom";
import { useLogout } from "../../hooks/useLogout";

const drawerWidth = 240;

export default function AdminSidebar() {
  const navigate = useNavigate();
  const logout = useLogout();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
        },
      }}
    >
      {/* Header */}

      <Box sx={{ p: 2 }}>
        <Typography
          variant="h6"
          sx={{fontWeight:"bold"}}
        >
          SocietyHub
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
        >
          Admin Panel
        </Typography>
      </Box>

      <Divider />

      {/* Navigation */}

      <List>

        <ListItemButton
          onClick={() =>
            navigate("/admin/dashboard")
          }
        >
          <ListItemIcon>
            <DashboardIcon />
          </ListItemIcon>

          <ListItemText
            primary="Dashboard"
          />
        </ListItemButton>


        <ListItemButton
          onClick={() =>
            navigate("/admin/complaints")
          }
        >
          <ListItemIcon>
            <ReportProblemIcon />
          </ListItemIcon>

          <ListItemText
            primary="Complaints"
          />
        </ListItemButton>


        <ListItemButton
          onClick={() =>
            navigate("/admin/staff")
          }
        >
          <ListItemIcon>
            <PeopleIcon />
          </ListItemIcon>

          <ListItemText
            primary="Staff"
          />
        </ListItemButton>


        <ListItemButton
          onClick={() =>
            navigate("/admin/categories")
          }
        >
          <ListItemIcon>
            <CategoryIcon />
          </ListItemIcon>

          <ListItemText
            primary="Categories"
          />
        </ListItemButton>

      </List>

      {/* Logout */}

      <Box
        sx={{
          marginTop: "auto",
        }}
      >
        <Divider />

        <List>
          <ListItemButton
            onClick={logout}
          >
            <ListItemIcon>
              <LogoutIcon />
            </ListItemIcon>

            <ListItemText
              primary="Logout"
            />
          </ListItemButton>
        </List>
      </Box>

    </Drawer>
  );
}