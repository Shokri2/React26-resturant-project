import { Box, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import Sidebar from "../../Sidebar/Sidebar.jsx";
import MenuManage from "../Manage/MenuMange.jsx";
import Overview from "../Panels/Overview.jsx";
import RecordsTable from "../Panels/RecordsTable.jsx";
import { readJson } from "../../../utils/storage.js";
import {
  formatDate,
  orderColumns,
  reservationColumns,
} from "../../../utils/columns.js";

const pages = {
  dashboard: () => <Overview />,
  menu: () => <MenuManage />,
  orders: () => (
    <RecordsTable
      title="Orders"
      empty="No orders yet"
      rows={readJson("orders", [])}
      columns={[
        { label: "Customer", render: (row) => row.user || "-" },
        ...orderColumns,
      ]}
    />
  ),
  reservations: () => (
    <RecordsTable
      title="Reservations"
      empty="No reservations yet"
      rows={readJson("reservations", [])}
      columns={reservationColumns}
    />
  ),
  users: () => (
    <RecordsTable
      title="Users"
      empty="No users yet"
      rows={readJson("users", [])}
      columns={[
        { label: "Name", render: (row) => row.name },
        { label: "Email", render: (row) => row.email },
        { label: "Role", render: (row) => row.role },
      ]}
    />
  ),
  messages: () => (
    <RecordsTable
      title="Messages"
      empty="No messages yet"
      rows={readJson("messages", [])}
      columns={[
        { label: "From", render: (row) => `${row.name} (${row.email})` },
        { label: "Subject", render: (row) => row.subject || "-" },
        { label: "Message", render: (row) => row.message },
        { label: "Date", render: (row) => formatDate(row.createdAt) },
      ]}
    />
  ),
};

export default function Dashboard() {
  const [open, setOpen] = useState(true);
  const [page, setPage] = useState("dashboard");

  const toggleSideBar = () => setOpen((prev) => !prev);

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", background: "#f4f4f4" }}>
      <Sidebar
        open={open}
        toggleSideBar={toggleSideBar}
        page={page}
        setPage={setPage}
      />

      <Box sx={{ flex: 1, minWidth: 0, p: { xs: 2, md: 4 } }}>
        <IconButton
          onClick={toggleSideBar}
          aria-label="Toggle sidebar"
          sx={{
            mb: 3,
            bgcolor: "#1e1e2f",
            color: "#fff",
            "&:hover": { bgcolor: "#2c2c44" },
          }}
        >
          <MenuIcon />
        </IconButton>

        {pages[page]()}
      </Box>
    </Box>
  );
}
