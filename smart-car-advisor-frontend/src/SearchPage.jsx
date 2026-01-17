import React, { useState } from "react";
import { Box, TextField, Button, Typography, Stack, Paper, InputAdornment } from "@mui/material";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import SearchIcon from "@mui/icons-material/Search";
const GoldLoader = () => (
  <Box
    sx={{
      width: 50,
      height: 50,
      borderRadius: "50%",
      border: "4px solid rgba(255,215,100,0.25)",
      borderTopColor: "#f6c453",
      animation: "spin 1s linear infinite",
      margin: "0 auto",

      "@keyframes spin": {
        "0%": { transform: "rotate(0deg)" },
        "100%": { transform: "rotate(360deg)" }
      }
    }}
  />
);



function SearchPage() {
  const [query, setQuery] = useState("");
const [loading, setLoading] = useState(false);
const [result, setResult] = useState("");

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#050505",
        position: "relative",
        overflow: "hidden",

        // Animations globales
        "@keyframes float": {
          "0%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-15px)" },
          "100%": { transform: "translateY(0px)" },
        },
        "@keyframes diagonalMove": {
          "0%": { transform: "translate(0, 0)" },
          "100%": { transform: "translate(30px, -30px)" },
        },
        "@keyframes shimmer": {
          "0%": { opacity: 0.3 },
          "50%": { opacity: 1 },
          "100%": { opacity: 0.3 },
        },
      }}
    >

      {/* BACKGROUND : halos + beam vertical */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(circle at 20% 0%, rgba(246,196,83,0.18) 0%, transparent 60%),
            radial-gradient(circle at 80% 100%, rgba(255,255,255,0.06) 0%, transparent 60%)
          `,
          pointerEvents: "none",
        }}
      />

      {/* Light beam (Apple Vision Style) */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "40%",
          height: "100%",
          background: "linear-gradient(180deg, rgba(255,255,255,0.07) 0%, rgba(0,0,0,0) 80%)",
          filter: "blur(40px)",
          opacity: 0.35,
        }}
      />

      {/* Étoiles animées diagonales */}
      <Box sx={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {Array.from({ length: 45 }).map((_, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute",
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: "2px",
              height: "2px",
              backgroundColor: "rgba(246,196,83,0.7)",
              borderRadius: "50%",
              opacity: 0.7,
              animation: "diagonalMove 14s linear infinite",
              animationDelay: `${i * 0.5}s`,
              filter: "blur(1px)",
            }}
          />
        ))}
      </Box>

      {/* Mini voitures flottantes (opacité augmentée) */}
      <Box sx={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Box
            key={i}
            component="img"
            src="/logo.png"
            alt="bg-car"
            sx={{
              position: "absolute",
              top: `${15 + i * 18}%`,
              left: `${10 + i * 15}%`,
              width: 110,
              opacity: 0.12,
              filter: "blur(1px)",
              animation: "float 10s ease-in-out infinite",
              animationDelay: `${i * 1.2}s`,
            }}
          />
        ))}
      </Box>

      {/* CONTENU */}
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 2,
          px: 3,
        }}
      >
        <Stack spacing={4} sx={{ width: "100%", maxWidth: 650 }}>
{/* BOUTON RETOUR */}
<Box
  onClick={() => window.location.href = "/"}
  sx={{
    position: "absolute",
    top: 25,
    left: 25,
    display: "flex",
    alignItems: "center",
    gap: 1,
    padding: "10px 18px",
    borderRadius: "14px",

    // ----- Background premium -----
    background: "linear-gradient(135deg, rgba(255,214,102,0.18), rgba(246,196,83,0.12))",
    border: "1px solid rgba(246,196,83,0.35)",
    backdropFilter: "blur(18px)",

    // ----- Glow léger -----
    boxShadow: `
      0 0 8px rgba(246,196,83,0.25),
      inset 0 0 6px rgba(255,255,255,0.05)
    `,

    // ----- Texte -----
    fontWeight: 600,
    fontSize: "15px",
    color: "#f6c453",
    cursor: "pointer",
    transition: "0.25s ease",

    "&:hover": {
      background: "linear-gradient(135deg, rgba(255,214,102,0.32), rgba(246,196,83,0.18))",
      boxShadow: `
        0 0 14px rgba(246,196,83,0.45),
        inset 0 0 8px rgba(255,255,255,0.08)
      `,
      transform: "translateX(-3px)",
    },
  }}
>
  <span style={{ fontSize: "18px", marginRight: "4px" }}>←</span>
  Retour
</Box>


          {/* TITRE PREMIUM */}
          <Typography
  variant="h3"
  sx={{
    textAlign: "center",
    fontWeight: 700,
    color: "transparent",
    background: "linear-gradient(180deg, #fff 0%, #f8e3a1 40%, #caa552 100%)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",

    // Glow subtil
    textShadow: `
      0 0 12px rgba(255,225,150,0.25),
      0 0 22px rgba(255,200,100,0.18)
    `,

    letterSpacing: "1px",
    mb: 2,

    // Effet luxe : léger relief
    filter: "drop-shadow(0px 3px 6px rgba(0,0,0,0.4))",

    // Animation lente + premium
    "@keyframes fadeInGlow": {
      "0%": { opacity: 0, filter: "blur(6px)" },
      "100%": { opacity: 1, filter: "blur(0)" }
    },
    animation: "fadeInGlow 1.4s ease-out",
  }}
>
  Laissez l’IA trouver votre prochaine voiture.
</Typography>


          {/* BLOC DE RECHERCHE : glassmorphism + GLOW */}
          <Paper
            elevation={6}
            sx={{
              p: 3,
              borderRadius: 4,
              backdropFilter: "blur(20px)",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(246,196,83,0.35)",
              boxShadow: `
                0 0 25px rgba(246,196,83,0.25),
                0 0 40px rgba(0,0,0,0.8)
              `,
              transition: "0.3s",
              "&:hover": {
                boxShadow: `
                  0 0 35px rgba(246,196,83,0.45),
                  0 0 50px rgba(0,0,0,0.9)
                `,
              },
            }}
          >

            <Stack spacing={3}>

              {/* CHAMP + ICONES */}
              <TextField
                autoFocus
                fullWidth
                variant="outlined"
                placeholder="Exemple : SUV luxe • budget 200 000 dh • puissance 150+"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: "#f6c453" }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <DirectionsCarIcon sx={{ color: "#f6c453" }} />
                    </InputAdornment>
                  ),
                  style: { color: "#fff", fontSize: 18 },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    background: "rgba(255,255,255,0.04)",
                    borderRadius: "12px",
                    "& fieldset": { borderColor: "rgba(255,255,255,0.2)" },
                    "&:hover fieldset": {
                      borderColor: "rgba(246,196,83,0.8)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "rgba(246,196,83,1)",
                      boxShadow: "0 0 15px rgba(246,196,83,0.5)",
                    },
                  },
                }}
              />

              {/* BOUTON RECHERCHE PREMIUM */}
<Button
  variant="contained"
  fullWidth
  disabled={loading}
  onClick={async () => {
  if (!query.trim()) return;

  setLoading(true);
  try {
    const response = await fetch("http://127.0.0.1:8000/recommend", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query }),
    });

    const data = await response.json();
    setResult(data.ai_message);

  } catch (error) {
    setResult("Erreur : impossible de contacter le serveur.");
  } finally {
    setLoading(false);
  }
}}

  sx={{
    py: 1.8,
    borderRadius: "14px",
    fontSize: 18,
    fontWeight: 700,
    display: "flex",
    gap: 1,
    justifyContent: "center",
    textTransform: "none",
    background: "linear-gradient(135deg, #f6c453, #d49a22, #ffe47a)",
    color: "#1a1a1a",
    boxShadow: `
      0 10px 30px rgba(0, 0, 0, 0.8),
      0 0 25px rgba(255,215,0,0.5)
    `,
    "&:hover": {
      transform: loading ? "none" : "translateY(-3px)",
      background: loading
        ? "linear-gradient(135deg, #f6c453, #d49a22, #ffe47a)"
        : "linear-gradient(135deg, #ffd978, #f6c453, #fff3a3)",
      boxShadow: loading
        ? `
            0 10px 30px rgba(0, 0, 0, 0.8),
            0 0 25px rgba(255,215,0,0.5)
          `
        : `
            0 14px 40px rgba(0,0,0,0.9),
            0 0 30px rgba(255,215,0,0.8)
          `,
    },
  }}
>
  {loading ? (
    // ---- LOADER PREMIUM OR ----
    <Box
      sx={{
        width: 26,
        height: 26,
        borderRadius: "50%",
        border: "3px solid rgba(255,215,100,0.35)",
        borderTopColor: "#1a1a1a",
        animation: "spin 0.9s linear infinite",

        "@keyframes spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        }
      }}
    />
  ) : (
    <>
      <DirectionsCarIcon />
      Rechercher
    </>
  )}
</Button>


            </Stack>
          </Paper>

          {/* ZONE RÉSULTATS */}
<Box
  sx={{
    mt: 6,
    p: 4,
    minHeight: "260px",

    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",

    background: "rgba(0, 0, 0, 0.35)",
    backdropFilter: "blur(16px)",
    borderRadius: "24px",

    border: "1px solid rgba(246,196,83,0.35)",
    boxShadow: `
      0 0 20px rgba(246,196,83,0.18),
      inset 0 0 12px rgba(255,255,255,0.04)
    `,

    opacity: 0,
    animation: "fadeIn 1.2s ease forwards",

    "@keyframes fadeIn": {
      "0%": { opacity: 0, transform: "translateY(12px)" },
      "100%": { opacity: 1, transform: "translateY(0)" }
    },
  }}
>

  <Typography
  sx={{
    color: "rgba(255,255,255,0.85)",
    fontSize: "18px",
    lineHeight: 1.6,
    maxWidth: "90%",
    whiteSpace: "pre-line",
    textShadow: "0 0 12px rgba(0,0,0,0.45)",
  }}
>
  {loading
    ? "Recherche en cours..."
    : result
      ? result
      : "🚗 En attente d’une recherche…\n\nLes résultats recommandés par l’IA apparaîtront ici."}
</Typography>


</Box>

        </Stack>
      </Box>
    </Box>
  );
}

export default SearchPage;
