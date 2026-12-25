import { Badge, IconButton } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useContext } from "react";
import { CartContext } from "../../Context/contexts.js";
import { useNavigate } from "react-router-dom";

function CartIcon() {
  const { totalItems } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <IconButton aria-label="Cart" onClick={() => navigate("/cart")}>
      <Badge badgeContent={totalItems} color="error">
        <ShoppingCartIcon sx={{ fontSize: 30 }} />
      </Badge>
    </IconButton>
  );
}

export default CartIcon;
