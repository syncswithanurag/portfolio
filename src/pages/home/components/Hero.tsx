import React, { useEffect, useMemo, useState } from "react";
import { Box, Button, Container, Typography, Stack } from "@mui/material";
import heroImage from "../../../assets/images/hero-image.jpg";
import { ArrowRight } from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";

const RESUME_DOWNLOAD_URL =
  "https://drive.google.com/uc?export=download&id=1NHunOFQKbfdvtyBJDzk-uOznCL_pLZtK";

export const Hero: React.FC = () => {
  const handleResumeDownload = () => {
    window.location.href = RESUME_DOWNLOAD_URL;
  };

  const roles = useMemo(
    () => ["Software Developer", "Forntend Developer", "React Developer"],
    []
  );
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const isDoneTyping = typedRole.length === currentRole.length;
    const isDoneDeleting = typedRole.length === 0;

    const pauseAfterTypingMs = 1200;
    const typingSpeedMs = 85;
    const deletingSpeedMs = 45;

    const timeoutId = window.setTimeout(
      () => {
        if (!isDeleting) {
          if (!isDoneTyping) {
            setTypedRole(currentRole.slice(0, typedRole.length + 1));
          } else {
            setIsDeleting(true);
          }
          return;
        }

        if (!isDoneDeleting) {
          setTypedRole(currentRole.slice(0, typedRole.length - 1));
          return;
        }

        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      },
      !isDeleting && isDoneTyping
        ? pauseAfterTypingMs
        : isDeleting
        ? deletingSpeedMs
        : typingSpeedMs
    );

    return () => window.clearTimeout(timeoutId);
  }, [typedRole, isDeleting, roleIndex, roles]);

  return (
    <Box
      component="section"
      mt={-1}
      sx={{
        position: "relative",
        minHeight: { xs: "78vh", sm: "82vh", md: "84vh" },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        py: { xs: 3, sm: 2, md: 0 },
      }}
    >
      {/* Background image */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          opacity: 0.1,
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Content */}
      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          animation: "fadeIn 1s ease-in-out",
          "@keyframes fadeIn": {
            from: { opacity: 0, transform: "translateY(20px)" },
            to: { opacity: 1, transform: "translateY(0)" },
          },
          px: { xs: 2, sm: 3, md: 0 },
        }}
      >
        {/* Top badge */}
        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          justifyContent="center"
          sx={{
            bgcolor: "primary.main",
            color: "primary.contrastText",
            opacity: 0.9,
            borderRadius: "9999px",
            py: { xs: 0.65, sm: 0.75 },
            px: { xs: 1.5, sm: 2 },
            fontSize: { xs: "0.78rem", sm: "0.875rem" },
            fontWeight: 500,
            display: "inline-flex",
            mb: { xs: 3, sm: 4 }, // slight bottom margin only
            mt: 0, // removed top margin
          }}
        >
          <Box
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              bgcolor: "white",
              animation: "pulse 1.5s infinite",
              "@keyframes pulse": {
                "0%, 100%": { opacity: 0.6 },
                "50%": { opacity: 1 },
              },
            }}
          />
          <Typography>Open to opportunities</Typography>
        </Stack>

        {/* Title */}
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: "1.6rem", sm: "1.95rem", md: "2.6rem" },
            mb: 2,
            fontWeight: 400,
            lineHeight: 1.3,
          }}
        >
          Turning{" "}
          ideas into clean,
          <br />
          scalable interfaces as a{" "}
          <Box
            component="span"
            sx={{
              color: "primary.main",
              fontWeight: 600,
              display: "inline-flex",
              alignItems: "baseline",
              minWidth: { xs: "10ch", sm: "12ch", md: "18ch" },
              transform: "translateY(0.08em)",
            }}
          >
            <Box component="span">{typedRole}</Box>
            <Box
              component="span"
              aria-hidden
              sx={{
                ml: 0.2,
                animation: "blinkCursor 1s step-end infinite",
                "@keyframes blinkCursor": {
                  "0%, 50%": { opacity: 1 },
                  "50.01%, 100%": { opacity: 0 },
                },
              }}
            >
              |
            </Box>
          </Box>
        </Typography>


        {/* Buttons */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          justifyContent="center"
          alignItems="center"
          sx={{ mt: { xs: 4, sm: 5 }, width: "100%" }}
        >
          <Button
            component={RouterLink}
            to="/projects"
            variant="contained"
            size="large"
            endIcon={<ArrowRight />}
            sx={{
              borderRadius: "9999px",
              textTransform: "none",
              fontSize: { xs: "0.95rem", sm: "1rem" },
              px: { xs: 3.2, sm: 4 },
              width: { xs: "100%", sm: "auto" },
              maxWidth: { xs: 280, sm: "none" },
              transition: "transform 0.3s",
              "&:hover": { transform: "translateX(4px)" },
            }}
          >
            View projects
          </Button>
          <Button
            onClick={handleResumeDownload}
            variant="outlined"
            size="large"
            sx={{
              borderRadius: "9999px",
              textTransform: "none",
              fontSize: { xs: "0.95rem", sm: "1rem" },
              px: { xs: 3.2, sm: 4 },
              width: { xs: "100%", sm: "auto" },
              maxWidth: { xs: 280, sm: "none" },
            }}
          >
            Download resume
          </Button>
        </Stack>
      </Container>
      
    </Box>
  );
};
