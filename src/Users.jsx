import {
  Box,
  Button,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper
} from "@mui/material";

const users = [
  { id: 1, username: "sarvesh", password: "1231" },
  { id: 2, username: "yash", password: "1231" },
  { id: 3, username: "tanya", password: "1231" }
];

function Users({ setPage }) {
  return (
    <Box sx={{ height: "100vh", backgroundColor: "#e8f5e9", p: 4 }}>
      <Typography variant="h4" color="green">
        Registered Users
      </Typography>

      <Paper sx={{ mt: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>No</TableCell>
              <TableCell>User Name</TableCell>
              <TableCell>Password</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {users.map(u => (
              <TableRow key={u.id}>
                <TableCell>{u.id}</TableCell>
                <TableCell>{u.username}</TableCell>
                <TableCell>{u.password}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <Button
        sx={{ position: "fixed", bottom: 20, right: 20 }}
        variant="outlined"
        color="success"
        onClick={() => setPage("welcome")}
      >
        Back
      </Button>
    </Box>
  );
}

export default Users;
