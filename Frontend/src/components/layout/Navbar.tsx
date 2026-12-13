  import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    Button,
  } from "@mui/material";

  import { useNavigate } from "react-router-dom";
  import { useAuth } from "../../context/AuthContext";

  export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
      await logout();

      navigate("/login", {
        replace: true,
      });
    };

    return (
      <AppBar position="static">
        <Toolbar>
          <Typography
            variant="h6"
            sx={{ flexGrow: 1 }}
          >
            SocietyHub
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Typography>
              {user?.name}
            </Typography>

            <Typography>
              {user?.role}
            </Typography>

            <Button
              color="inherit"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
    );
  }