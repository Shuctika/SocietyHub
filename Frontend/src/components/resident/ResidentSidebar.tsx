import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import AddIcon from "@mui/icons-material/Add";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import { useLogout } from "../../hooks/useLogout";

import {
  NavLink,
} from "react-router-dom";

const drawerWidth = 240;

const menuItems = [
  {
    label: "Dashboard",
    path: "/resident/dashboard",
    icon: <DashboardIcon />,
  },
  {
    label: "My Complaints",
    path: "/resident/complaints",
    icon: <ReportProblemIcon />,
  },
];

export default function ResidentSidebar() {
// const { user } = useAuth();
  const handleLogout = useLogout();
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
      <Toolbar />

      <Box
        sx={{
          px: 2,
          py: 2,
        }}
      >
        <Typography
          variant="h6"
          sx={{fontWeight:700}}
        >
          SocietyHub
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
        >
          Resident Portal
        </Typography>
      </Box>

      <List>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.path}
            component={NavLink}
            to={item.path}
            sx={{
              mx: 1,
              borderRadius: 2,

              "&.active": {
                backgroundColor: "action.selected",
                fontWeight: 600,
              },
            }}
          >
            <ListItemIcon>
              {item.icon}
            </ListItemIcon>

            <ListItemText
              primary={item.label}
            />
          </ListItemButton>
        ))}
      </List>

      <Box sx={{ mt: "auto" }}>
        <List>
          <ListItemButton>
            <ListItemIcon>
              <AddIcon />
            </ListItemIcon>

            <ListItemText
              primary="New Complaint"
            />
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon>
              <NotificationsIcon />
            </ListItemIcon>

            <ListItemText
              primary="Notifications"
            />
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon>
              <SettingsIcon />
            </ListItemIcon>

            <ListItemText
              primary="Settings"
            />
          </ListItemButton>

         <ListItemButton onClick={handleLogout}>
  <ListItemIcon>
    <LogoutIcon />
  </ListItemIcon>

  <ListItemText primary="Logout" />
</ListItemButton>
        </List>
      </Box>
    </Drawer>
  );
}