import React from 'react';
import { Box, Typography, Button, Stack } from '@mui/material';
import "@fontsource/allura";


function LandingPage() {
  return (
    
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#050505',
        position: 'relative',
        overflow: 'hidden',

        // KEYFRAMES (étoiles + mini voitures)
        '@keyframes twinkle': {
          '0%, 100%': { opacity: 0.2 },
          '50%': { opacity: 0.8 },
        },
        '@keyframes float': {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
          '100%': { transform: 'translateY(0px)' },
        },
      }}
    >
      {/* HEADER TOP RIGHT */}
<Box
  sx={{
    position: 'absolute',
    top: 25,
    right: 40,
    zIndex: 5,

    fontFamily: "'Allura', cursive",
    fontSize: 52,
    fontWeight: 400,

    letterSpacing: "1px",
    color: "transparent",
    background: "linear-gradient(180deg, #fff 0%, #f8e3a1 45%, #caa552 100%)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",

    textShadow: `
      0 0 10px rgba(255,225,150,0.3),
      0 0 26px rgba(255,215,120,0.22)
    `,

    // --- Animation Glow / Pulse ---
    animation: "goldPulse 3.2s ease-in-out infinite",

    "@keyframes goldPulse": {
      "0%": {
        opacity: 0.85,
        textShadow: `
          0 0 10px rgba(255,225,150,0.25),
          0 0 24px rgba(255,215,120,0.15)
        `,
        transform: "scale(1)"
      },
      "50%": {
        opacity: 1,
        textShadow: `
          0 0 14px rgba(255,235,180,0.45),
          0 0 34px rgba(255,225,150,0.32)
        `,
        transform: "scale(1.03)"
      },
      "100%": {
        opacity: 0.85,
        textShadow: `
          0 0 10px rgba(255,225,150,0.25),
          0 0 24px rgba(255,215,120,0.15)
        `,
        transform: "scale(1)"
      }
    },

    userSelect: "none",
  }}
>
  Smart Car Advisor
</Box>




      {/* Fond principal (halo or) */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(circle at 20% 0%, rgba(246,196,83,0.20) 0%, transparent 50%),
            radial-gradient(circle at 80% 100%, rgba(255,255,255,0.05) 0%, transparent 55%),
            radial-gradient(circle at 50% 60%, rgba(246,196,83,0.08) 0%, transparent 60%)
          `,
          pointerEvents: 'none',
        }}
      />

      {/* ⭐ ÉTOILES DORÉES */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        {Array.from({ length: 40 }).map((_, i) => (
          <Box
            key={i}
            sx={{
              position: 'absolute',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              backgroundColor: 'rgba(246,196,83,0.45)',
              borderRadius: '50%',
              filter: 'blur(1px)',
              animation: 'twinkle 3s ease-in-out infinite',
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </Box>

      {/* 🚗 MINI VOITURES TRANSLUCIDES (flottantes en fond) */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
        }}
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <Box
            key={i}
            component="img"
            src="/logo.png"
            alt="bg-car"
            sx={{
              position: 'absolute',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 100 + 40}px`,
              opacity: 0.06,
              filter: 'blur(1px)',
              animation: 'float 12s ease-in-out infinite',
              animationDelay: `${i * 1.5}s`,
            }}
          />
        ))}
      </Box>

      {/* Légère ligne lumineuse en bas */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: '10%',
          right: '10%',
          height: 1,
          background:
            'linear-gradient(90deg, transparent 0%, rgba(246,196,83,0.4) 50%, transparent 100%)',
          opacity: 0.6,
        }}
      />
{/* 🌟 PARTICULES ROLLS ROYCE STARLIGHT */}
<Box
  sx={{
    position: "absolute",
    inset: 0,
    overflow: "hidden",
    pointerEvents: "none",
    zIndex: 0,

    "@keyframes drift": {
      "0%": {
        transform: "translate(0, 0)",
        opacity: 0,
      },
      "10%": {
        opacity: 0.9,
      },
      "70%": {
        opacity: 0.7,
      },
      "100%": {
        transform: "translate(600px, -300px)",
        opacity: 0,
      },
    },
  }}
>
  {Array.from({ length: 2 }).map((_, i) => (
    <Box
      key={i}
      sx={{
        position: "absolute",
        top: `${20 + Math.random() * 50}%`,
        left: `${10 + Math.random() * 40}%`,

        width: "6px",
        height: "6px",
        borderRadius: "50%",

        background: "rgba(255,215,120,0.95)",
        boxShadow: `
          0 0 8px rgba(255,215,120,0.8),
          0 0 16px rgba(255,200,90,0.5)
        `,

        // Traînée lumineuse dorée fine
        "&::after": {
          content: '""',
          position: "absolute",
          top: "0",
          left: "-80px",
          width: "90px",
          height: "2px",
          background:
            "linear-gradient(90deg, rgba(255,215,120,0.0), rgba(255,215,120,0.4), rgba(255,215,120,0.0))",
          filter: "blur(3px)",
        },

        animation: "drift 6s linear infinite",
        animationDelay: `${i * 3}s`,
      }}
    />
  ))}
</Box>

      {/* CONTENU PRINCIPAL */}
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          px: 2,
          py: 8,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Stack spacing={4} alignItems="center" sx={{ textAlign: 'center', maxWidth: 800 }}>
          
          {/* LOGO */}
<Box
  component="img"
  src="/logo.png"
  alt="Smart Car Advisor"
  sx={{
    width: 220,
    height: 'auto',

    // Glow de base
    filter: 'drop-shadow(0 0 30px rgba(255, 215, 0, 0.6))',
    mb: 1,

    // Animation respiration premium
    animation: "pulse 3s ease-in-out infinite",

    "@keyframes pulse": {
      "0%": {
        transform: "scale(1)",
        filter: "drop-shadow(0 0 30px rgba(255, 215, 0, 0.55))",
      },
      "50%": {
        transform: "scale(1.045)",
        filter: "drop-shadow(0 0 45px rgba(255, 215, 0, 0.9))",
      },
      "100%": {
        transform: "scale(1)",
        filter: "drop-shadow(0 0 30px rgba(255, 215, 0, 0.55))",
      },
    },
  }}
/>


          {/* Slogan */}
          <Typography
  variant="h3"
  sx={{
    textAlign: "center",
    fontWeight: 800,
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
Votre voiture idéale, en un prompt.
</Typography>

          {/* Bouton */}
          <Button
            variant="contained"
            size="large"
            sx={{
              mt: 1,
              px: 6,
              py: 1.5,
              borderRadius: 999,
              fontSize: 18,
              fontWeight: 600,
              textTransform: 'none',
              background:
                'linear-gradient(135deg, #f6c453 0%, #d49a22 40%, #f6e27a 100%)',
              color: '#1a1a1a',
              boxShadow:
                '0 10px 30px rgba(0, 0, 0, 0.8), 0 0 20px rgba(255, 215, 0, 0.6)',
              transition: 'all 0.2s ease-out',
              '&:hover': {
                transform: 'translateY(-1px)',
                background:
                  'linear-gradient(135deg, #ffd978 0%, #f6c453 40%, #ffe9a3 100%)',
                boxShadow:
                  '0 14px 36px rgba(0, 0, 0, 0.9), 0 0 26px rgba(255, 215, 0, 0.8)',
              },
            }}
            onClick={() => { window.location.href = '/search'; }}
          >
            Commencer
          </Button>

        </Stack>
      </Box>
    </Box>
  );
}

export default LandingPage;
