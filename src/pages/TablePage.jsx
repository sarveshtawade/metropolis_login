import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Button,
  Stack,
  Typography
} from "@mui/material";

const data = [
  { id: 1, name: "Sarvesh", pass: "1231" },
  { id: 2, name: "Yash", pass: "2341" },
  { id: 3, name: "Taniya", pass: "3451" }
];

function TablePage({ goBack, goToLogin }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#e8f5e9",
        padding: 4,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start"
      }}
    >
      <Box>
        <Typography variant="h4" sx={{ marginBottom: 2, fontWeight: "bold" }}>
          Registered Users
        </Typography>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>No</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Password</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {data.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.id}</TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.pass}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {/* Buttons slightly above bottom */}
      <Stack
        direction="row"
        spacing={2}
        sx={{ marginTop: 4, justifyContent: "center", marginBottom: "3rem" }}
      >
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
          Back
        </Button>

        <Button
          variant="contained"
          sx={{
            backgroundColor: "#388e3c",
            fontSize: 18,
            paddingY: 1.5,
            width: 180
          }}
          onClick={goToLogin}
        >
          Go to Login
        </Button>
      </Stack>
    </Box>
  );
}

export default TablePage;
