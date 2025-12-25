import { useState } from "react";
import Login from "./login";
import Welcome from "./Welcome";
import Users from "./Users";

function App() {
  const [page, setPage] = useState("login");

  return (
    <>
      {page === "login" && <Login setPage={setPage} />}
      {page === "welcome" && <Welcome setPage={setPage} />}
      {page === "users" && <Users setPage={setPage} />}
    </>
  );
}

export default App;
