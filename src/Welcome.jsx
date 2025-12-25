import { Box, Button, Typography } from "@mui/material";

function Welcome({ setPage }) {
  return (
    <Box sx={{ height: "100vh", backgroundColor: "#e8f5e9", p: 4 }}>
      <Typography variant="h4" color="green">
        Welcome to Metropolis
      </Typography>

      <Button
        variant="contained"
        color="success"
        sx={{ mt: 4 }}
        onClick={() => setPage("users")}
      >
        Users
      </Button>

      <Button
        sx={{ position: "fixed", bottom: 20, right: 20 }}
        variant="outlined"
        color="success"
        onClick={() => setPage("login")}
      >
        Back to Login
      </Button>
    </Box>
  );
}

export default Welcome;
