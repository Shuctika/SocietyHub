import { Box, Typography } from "@mui/material";

export default function Unauthorized() {
  return (
    <Box sx={{textAlign:"center", mt:10}}>
      <Typography variant="h4">403 — Not Authorized</Typography>
      <Typography color="text.secondary">
        You don't have permission to view this page.
      </Typography>
    </Box>
  );
}