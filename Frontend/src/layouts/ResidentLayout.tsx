import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

import ResidentSidebar from "../components/resident/ResidentSidebar";

const drawerWidth = 240;

export default function ResidentLayout() {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      <ResidentSidebar />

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
  );
}