import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

import StaffSidebar from "../components/staff/StaffSidebar";
import StaffNavbar from "../components/staff/StaffNavbar";

const drawerWidth = 240;

export default function StaffLayout() {
  return (
    <Box sx={{ minHeight: "100vh" }}>
      <StaffNavbar />

      <Box
        sx={{
          display: "flex",
          minHeight: "calc(100vh - 64px)",
        }}
      >
        <StaffSidebar />

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            width: {
              xs: "100%",
              md: `calc(100% - ${drawerWidth}px)`,
            },
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}