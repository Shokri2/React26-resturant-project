import { Grid, Typography, Container, Box } from "@mui/material";
import Menuecards from "./Menuecards.jsx";
import { useContext } from "react";
import { MenuContext } from "../../Context/contexts.js";

function Menuelist() {
  const { menu } = useContext(MenuContext);

  return (
    <Box
      sx={{
        background: "#f8fafc",
        minHeight: "100vh",
        py: 10,
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Typography
          variant="h2"
          align="center"
          sx={{
            fontWeight: "bold",
            color: "#111827",
            mb: 2,
          }}
        >
          OUR MENU
        </Typography>

        <Typography
          align="center"
          sx={{
            color: "#6b7280",
            mb: 7,
            maxWidth: "700px",
            fontSize: "1.1rem",
          }}
        >
          Discover our delicious meals made with fresh ingredients and premium
          quality
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {menu.map((item) => (
            <Grid
              key={item.id}
              size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <Menuecards {...item} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Menuelist;
