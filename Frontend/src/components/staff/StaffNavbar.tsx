import {
  AppBar,
  Avatar,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from "@mui/material";

import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";

import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLogout } from "../../hooks/useLogout";

export default function StaffNavbar() {
  const { user } = useAuth();
  const logout = useLogout();

  const [anchorEl, setAnchorEl] =
    useState<null | HTMLElement>(null);

  const handleMenuOpen = (
    event: React.MouseEvent<HTMLElement>
  ) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    handleMenuClose();
    await logout();
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: "#1f2438",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <Toolbar
        sx={{
          minHeight: 64,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {/* LEFT SIDE */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Typography
            variant="h6"
            sx={{fontWeight:700,
              color:"white"}}
          >
            SocietyHub
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "rgba(255,255,255,0.65)",
              borderLeft:
                "1px solid rgba(255,255,255,0.25)",
              pl: 2,
            }}
          >
            Staff Portal
          </Typography>
        </Box>

        {/* RIGHT SIDE */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          {/* STAFF NAME */}
          <Box
            sx={{
              textAlign: "right",
              display: {
                xs: "none",
                sm: "block",
              },
            }}
          >
            <Typography
              variant="body2"
              sx={{fontWeight:600,
              color:"white"}}
            >
              {user?.name}
            </Typography>

            <Typography
              variant="caption"
              sx={{
                color: "rgba(255,255,255,0.6)",
              }}
            >
              Staff
            </Typography>
          </Box>

          {/* PROFILE */}
          <IconButton
            onClick={handleMenuOpen}
            sx={{ p: 0.5 }}
          >
            <Avatar
              sx={{
                width: 40,
                height: 40,
                bgcolor: "#3f4663",
              }}
            >
              {user?.name ? (
                user.name.charAt(0).toUpperCase()
              ) : (
                <AccountCircleIcon />
              )}
            </Avatar>
          </IconButton>

          {/* MENU */}
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
          >
            <MenuItem onClick={handleLogout}>
              <LogoutIcon
                fontSize="small"
                sx={{ mr: 1 }}
              />

              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}