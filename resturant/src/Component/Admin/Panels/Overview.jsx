import { Box, Paper, Typography } from "@mui/material";
import { useContext } from "react";
import { MenuContext } from "../../../Context/contexts.js";
import { readJson } from "../../../utils/storage.js";

export default function Overview() {
  const { menu } = useContext(MenuContext);
  const orders = readJson("orders", []);
  const revenue = orders.reduce((sum, order) => sum + order.total, 0);

  const cards = [
    ["Orders", orders.length],
    ["Revenue", `$${revenue.toFixed(2)}`],
    ["Reservations", readJson("reservations", []).length],
    ["Menu items", menu.length],
    ["Users", readJson("users", []).length],
    ["Messages", readJson("messages", []).length],
  ];

  return (
    <>
      <Typography
        variant="h4"
        sx={{ mb: 3, fontWeight: "bold", color: "#1e1e2f" }}
      >
        Dashboard
      </Typography>

      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: { xs: "1fr 1fr", lg: "repeat(3, 1fr)" },
        }}
      >
        {cards.map(([label, value]) => (
          <Paper key={label} sx={{ p: 3, borderRadius: 3 }}>
            <Typography sx={{ color: "text.secondary" }}>{label}</Typography>
            <Typography
              variant="h4"
              sx={{ fontWeight: "bold", color: "#b45309" }}
            >
              {value}
            </Typography>
          </Paper>
        ))}
      </Box>
    </>
  );
}
