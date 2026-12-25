import { Box, Container } from "@mui/material";
import { useContext } from "react";
import { UserContext } from "../../../Context/contexts.js";
import { readJson } from "../../../utils/storage.js";
import { orderColumns, reservationColumns } from "../../../utils/columns.js";
import RecordsTable from "../../Admin/Panels/RecordsTable.jsx";
import Navbar from "../../Navbar/Navbar.jsx";

export default function Dashboard() {
  const { user } = useContext(UserContext);
  const own = (key) =>
    readJson(key, []).filter((row) => row.userId === user.id);

  return (
    <>
      <Navbar />
      <Box sx={{ minHeight: "100vh", background: "#f8fafc", py: 6 }}>
        <Container sx={{ display: "grid", gap: 6 }}>
          <Box>
            <RecordsTable
              title="My orders"
              empty="You have no orders yet"
              rows={own("orders")}
              columns={orderColumns}
            />
          </Box>
          <Box>
            <RecordsTable
              title="My reservations"
              empty="You have no reservations yet"
              rows={own("reservations")}
              columns={reservationColumns}
            />
          </Box>
        </Container>
      </Box>
    </>
  );
}
