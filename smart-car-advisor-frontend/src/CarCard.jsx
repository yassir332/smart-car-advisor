import React from "react";
import { Box, Typography } from "@mui/material";

function CarCard({ marque, modele, prix, puissance, consommation }) {
  return (
    <Box
      sx={{
        p: 3,
        borderRadius: 4,
        background: "rgba(255,255,255,0.07)",
        backdropFilter: "blur(14px)",
        border: "1px solid rgba(246,196,83,0.35)",
        boxShadow: `
          0 0 25px rgba(246,196,83,0.15),
          0 0 35px rgba(0,0,0,0.6)
        `,
        transition: "0.25s ease",
        cursor: "pointer",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: `
            0 0 35px rgba(246,196,83,0.45),
            0 0 50px rgba(0,0,0,0.9)
          `,
        },
      }}
    >
      {/* Titre */}
      <Typography
        variant="h6"
        sx={{
          fontWeight: 700,
          mb: 1,
          color: "#f6c453",
          textShadow: "0 0 12px rgba(0,0,0,0.5)",
        }}
      >
        {marque} {modele}
      </Typography>

      {/* Prix */}
      <Typography sx={{ fontSize: 18, color: "#fff", mb: 1 }}>
        💰 Prix : {prix} DH
      </Typography>

      {/* Puissance */}
      <Typography sx={{ fontSize: 17, color: "#ddd", mb: 1 }}>
        ⚡ Puissance : {puissance} ch
      </Typography>

      {/* Consommation */}
      <Typography sx={{ fontSize: 17, color: "#ddd" }}>
        ⛽ Consommation : {consommation} L/100km
      </Typography>
    </Box>
  );
}

export default CarCard;
