import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Paper,
  TextField,
} from "@mui/material";

import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

import { useNavigate, useParams } from "react-router-dom";
import { useContext, useState } from "react";
import {
  CartContext,
  MenuContext,
  UserContext,
} from "../../Context/contexts.js";
import toast from "react-hot-toast";
import { getImage } from "../../data/menu.js";
import Navbar from "../../Component/Navbar/Navbar";

function Viewitem() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const { menu } = useContext(MenuContext);
  const { user } = useContext(UserContext);

  const item = menu.find((entry) => entry.id === id);

  const [qty, setQty] = useState(1);

  if (!item) {
    return (
      <>
        <Navbar />
        <Container sx={{ py: 10, textAlign: "center" }}>
          <Typography>This item is no longer on the menu</Typography>
          <Button sx={{ mt: 3 }} onClick={() => navigate("/menu")}>
            Go Back
          </Button>
        </Container>
      </>
    );
  }

  const { name, description, image, price } = item;

  const handleAdd = () => {
    if (!user) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    addToCart(id, qty);
    toast.success(`${qty} x ${name} added to cart`);
  };

  return (
    <>
      <Navbar />

      {/* BACKGROUND */}
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #ece9e6, #ffffff)",
          py: 6,
        }}
      >
        <Container>
          <Paper sx={{ p: 4, borderRadius: 5, boxShadow: 3 }}>
            <Grid container spacing={4}>
              {/* IMAGE */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Box sx={{ position: "relative" }}>
                  <Box
                    component="img"
                    src={getImage(image)}
                    alt={name}
                    sx={{
                      width: "100%",
                      height: 280,
                      objectFit: "cover",
                      borderRadius: 4,
                    }}
                  />
                </Box>
              </Grid>

              {/* CONTENT */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="h4" fontWeight="bold">
                  {name}
                </Typography>

                <Typography
                  variant="h4"
                  sx={{ mt: 2, color: "#ff6f00", fontWeight: "bold" }}
                >
                  ${price.toFixed(2)}
                </Typography>

                <Typography sx={{ mt: 2, color: "text.secondary" }}>
                  {description}
                </Typography>

                {/* QTY */}
                <Box
                  sx={{ mt: 3, display: "flex", alignItems: "center", gap: 2 }}
                >
                  <Typography>Quantity:</Typography>
                  <TextField
                    size="small"
                    type="number"
                    value={qty}
                    onChange={(e) =>
                      setQty(
                        Math.max(1, Math.floor(Number(e.target.value)) || 1),
                      )
                    }
                    sx={{ width: 80 }}
                  />
                </Box>

                {/* BUTTONS */}
                <Box sx={{ mt: 4, display: "flex", gap: 2, flexWrap: "wrap" }}>
                  <Button
                    variant="contained"
                    startIcon={<ShoppingCartIcon />}
                    sx={{
                      backgroundColor: "#ff6f00",
                      borderRadius: "30px",
                      px: 3,
                      "&:hover": { backgroundColor: "#e65c00" },
                    }}
                    onClick={handleAdd}
                  >
                    Add to Cart
                  </Button>

                  <Button onClick={() => navigate("/menu")}>Back</Button>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Container>
      </Box>
    </>
  );
}

export default Viewitem;
