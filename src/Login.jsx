import { useState } from "react";
import { TextField, Button, Box, Typography, Paper } from "@mui/material";

const users = [
  { username: "sarvesh", password: "1231" },
  { username: "yash", password: "1231" },
  { username: "tanya", password: "1231" }
];

function Login({ setPage }) {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const found = users.find(
      u => u.username === userId && u.password === password
    );

    if (found) {
      setPage("welcome");
    } else {
      setError("Invalid User ID or Password");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        backgroundColor: "#e8f5e9",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      {/* BIG METROPOLIS TITLE */}
      <Typography
        variant="h2"
        sx={{
          color: "#1b5e20",
          fontWeight: "bold",
          mb: 3,
          letterSpacing: 2
        }}
      >
        Metropolis
      </Typography>

      {/* LOGIN BOX */}
      <Paper sx={{ padding: 4, width: 350 }}>
        <Typography
          variant="h4"
          align="center"
          color="green"
          sx={{ mb: 2 }}
        >
          Login
        </Typography>

        <TextField
          fullWidth
          label="User ID"
          margin="normal"
          onChange={e => setUserId(e.target.value)}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          onChange={e => setPassword(e.target.value)}
        />

        {error && (
          <Typography color="error" align="center" sx={{ mt: 1 }}>
            {error}
          </Typography>
        )}

        <Button
          fullWidth
          sx={{ mt: 2 }}
          variant="contained"
          color="success"
          onClick={handleLogin}
        >
          Submit
        </Button>
      </Paper>
    </Box>
  );
}

export default Login;
