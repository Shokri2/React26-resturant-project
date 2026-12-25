import { useContext } from "react";
import { UserContext } from "../../Context/contexts.js";

import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Drawer,
  useMediaQuery,
} from "@mui/material";

import { useTheme } from "@mui/material/styles";

import DashboardIcon from "@mui/icons-material/Dashboard";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import PeopleIcon from "@mui/icons-material/People";
import FeedbackIcon from "@mui/icons-material/Feedback";
import LogoutIcon from "@mui/icons-material/Logout";
import HomeIcon from "@mui/icons-material/Home";
import ReceiptIcon from "@mui/icons-material/Receipt";
import EventIcon from "@mui/icons-material/Event";
import { useNavigate } from "react-router-dom";

const links = [
  { key: "dashboard", label: "Dashboard", icon: <DashboardIcon /> },
  { key: "menu", label: "Manage menu", icon: <RestaurantMenuIcon /> },
  { key: "orders", label: "Orders", icon: <ReceiptIcon /> },
  { key: "reservations", label: "Reservations", icon: <EventIcon /> },
  { key: "users", label: "Users", icon: <PeopleIcon /> },
  { key: "messages", label: "Messages", icon: <FeedbackIcon /> },
];

function Sidebar({ open, toggleSideBar, page, setPage }) {
  const navigate = useNavigate();
  const { user, logout } = useContext(UserContext);

  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const menuItemStyle = {
    borderRadius: 2,
    mb: 1,

    "&:hover, &.Mui-selected, &.Mui-selected:hover": {
      backgroundColor: "#ffffff22",
    },
  };

  const sidebarContent = (
    <Box
      sx={{
        width: 240,

        p: 2,

        bgcolor: "#1e1e2f",

        color: "#fff",

        minHeight: "100vh",
      }}
    >
      <Typography
        sx={{
          mb: 4,

          fontWeight: "bold",

          fontSize: "1.3rem",

          textAlign: "center",
        }}
      >
        Admin Panel
      </Typography>

      <Typography
        sx={{
          mb: 3,

          fontWeight: "bold",

          fontSize: "1rem",
        }}
      >
        Hello, {user?.name}
      </Typography>

      <List>
        {links.map(({ key, label, icon }) => (
          <ListItemButton
            key={key}
            selected={page === key}
            onClick={() => {
              setPage(key);
              if (isMobile) toggleSideBar();
            }}
            sx={menuItemStyle}
          >
            <ListItemIcon sx={{ color: "#fff" }}>{icon}</ListItemIcon>
            <ListItemText primary={label} />
          </ListItemButton>
        ))}

        <ListItemButton onClick={() => navigate("/")} sx={menuItemStyle}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <HomeIcon />
          </ListItemIcon>

          <ListItemText primary="View website" />
        </ListItemButton>

        <ListItemButton onClick={logout} sx={menuItemStyle}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <LogoutIcon />
          </ListItemIcon>

          <ListItemText primary="Logout" />
        </ListItemButton>
      </List>
    </Box>
  );

  if (isMobile) {
    return (
      <Drawer
        anchor="left"
        open={open}
        onClose={toggleSideBar}
        variant="temporary"
      >
        {sidebarContent}
      </Drawer>
    );
  }

  return (
    <Box
      sx={{
        width: open ? 240 : 0,

        overflow: "hidden",

        transition: "0.3s",
      }}
    >
      {sidebarContent}
    </Box>
  );
}

export default Sidebar;
