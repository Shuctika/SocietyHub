import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

import AdminSidebar from "../components/admin/AdminSidebar";
import Navbar from "../components/layout/Navbar";

const drawerWidth = 240;

export default function AdminLayout() {
  return (
    <Box sx={{ minHeight: "100vh" }}>

      <Navbar />

      <Box
        sx={{
          display: "flex",
        }}
      >
        <AdminSidebar />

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