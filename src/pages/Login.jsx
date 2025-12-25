import { useState } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";

const users = [
  { username: "admin", password: "admin123" },
  { username: "test", password: "test123" },
  { username: "user", password: "user123" }
];

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const match = users.find(
      u => u.username === username && u.password === password
    );

    if (match) {
      onLogin();
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        backgroundColor: "#c8e6c9",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      {/* Stylish Metropolis text */}
      <Typography
        variant="h2"
        sx={{
          fontFamily: "'Lucida Handwriting', cursive",
          fontWeight: "bold",
          marginBottom: 4,
          color: "#1b5e20"
        }}
      >
        Metropolis
      </Typography>

      {/* Login heading */}
      <Typography
        variant="h4"
        sx={{ marginBottom: 3, fontWeight: "bold" }}
      >
        Login
      </Typography>

      <TextField
        label="Username"
        sx={{ marginBottom: 2, width: 350, "& .MuiInputBase-input": { fontSize: 18 } }}
        onChange={(e) => setUsername(e.target.value)}
      />

      <TextField
        label="Password"
        type="password"
        sx={{ marginBottom: 2, width: 350, "& .MuiInputBase-input": { fontSize: 18 } }}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button
        variant="contained"
        sx={{ 
          backgroundColor: "#2e7d32", 
          width: 350, 
          paddingY: 1.5,
          fontSize: 18
        }}
        onClick={handleLogin}
      >
        Login
      </Button>
    </Box>
  );
}

export default Login;
