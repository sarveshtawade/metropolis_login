import { Box, Typography, Button, Stack } from "@mui/material";

function Welcome({ goBack, goToTable }) {
  return (
    <Box
      sx={{
        height: "100vh",
        backgroundColor: "#c8e6c9",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      {/* Fancy Welcome text */}
      <Typography
        variant="h2"
        sx={{
          fontFamily: "'Lucida Handwriting', cursive",
          fontWeight: "bold",
          fontSize: "3rem",
          color: "#1b5e20",
          marginBottom: 4,
          textShadow: "2px 2px 5px rgba(0,0,0,0.3)"
        }}
      >
        Welcome to Metropolis
      </Typography>

      {/* Buttons */}
      <Stack spacing={2} direction="row">
        {/* Back button */}
        <Button
          variant="contained"
          sx={{ 
            backgroundColor: "#2e7d32",
            fontSize: 18,
            paddingY: 1.5,
            width: 180
          }}
          onClick={goBack}
        >
          Back to Login
        </Button>

        {/* Go to Table button */}
        <Button
          variant="contained"
          sx={{ 
            backgroundColor: "#1565c0",
            fontSize: 18,
            paddingY: 1.5,
            width: 180
          }}
          onClick={goToTable}
        >
          Go to Table
        </Button>
      </Stack>
    </Box>
  );
}

export default Welcome;
