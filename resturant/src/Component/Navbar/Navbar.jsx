import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Theme from "../../Theme/Theme.jsx";
import { UserContext } from "../../Context/contexts.js";
import CartIcon from "../../Pages/CartIcon/CartIcon.jsx";
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Button,
  Container,
  Drawer,
  IconButton,
  Divider,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";

function Navbar() {
  const { logout, user } = useContext(UserContext);
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const go = (path) => {
    setOpen(false);
    navigate(path);
  };

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          bgcolor: "rgba(233, 230, 230, 0.77)",
          backdropFilter: "blur(10px)",
          color: "#000",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              variant="h5"
              sx={{ fontWeight: "bold", cursor: "pointer" }}
              onClick={() => navigate("/")}
            >
              Steak House
            </Typography>

            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3, ml: -9 }}>
              <Button
                onClick={() => navigate("/")}
                sx={{
                  color: "#333",
                  fontSize: "16px",
                  fontWeight: "bold",
                  textTransform: "none",
                }}
              >
                Home
              </Button>
              <Button
                onClick={() => navigate("/reservations")}
                sx={{
                  color: "#333",
                  fontSize: "16px",
                  fontWeight: "bold",
                  textTransform: "none",
                }}
              >
                Reservations
              </Button>
              <Button
                onClick={() => navigate("/contact")}
                sx={{
                  color: "#333",
                  fontSize: "16px",
                  fontWeight: "bold",
                  textTransform: "none",
                }}
              >
                Contact
              </Button>

              <Button
                onClick={() => navigate("/menu")}
                sx={{
                  color: "#333",
                  fontSize: "16px",
                  fontWeight: "bold",
                  textTransform: "none",
                }}
              >
                Menu
              </Button>
              <CartIcon />
            </Box>

            <IconButton aria-label="Open menu" onClick={() => setOpen(true)}>
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box
          sx={{
            width: 250,
            p: 3,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          {/* These links are hidden from the top bar on small screens */}
          <Box sx={{ display: { xs: "grid", md: "none" }, gap: 1 }}>
            <Button onClick={() => go("/")}>Home</Button>
            <Button onClick={() => go("/menu")}>Menu</Button>
            <Button onClick={() => go("/reservations")}>Reservations</Button>
            <Button onClick={() => go("/contact")}>Contact</Button>
            <Button onClick={() => go("/cart")}>Cart</Button>
            <Divider />
          </Box>

          <Typography variant="h6">Account</Typography>

          {user ? (
            <>
              <Typography>{user.name}</Typography>
              <Button
                variant="outlined"
                onClick={() =>
                  go(
                    user.role === "admin"
                      ? "/admin/dashboard"
                      : "/user/dashboard",
                  )
                }
              >
                {user.role === "admin" ? "Admin panel" : "My orders"}
              </Button>
              <Button variant="contained" color="error" onClick={logout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button variant="contained" onClick={() => go("/login")}>
                Login
              </Button>

              <Button variant="outlined" onClick={() => go("/register")}>
                Register
              </Button>
            </>
          )}

          <Divider sx={{ my: 2 }} />

          <Typography variant="h6">Settings</Typography>
          <Theme />
        </Box>
      </Drawer>
    </>
  );
}

export default Navbar;
