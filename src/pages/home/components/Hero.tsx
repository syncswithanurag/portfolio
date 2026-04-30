import React from "react";
import { Box, Button, Container, Typography, Stack } from "@mui/material";
import heroImage from "../../../assets/images/hero-image.jpg";
import { ArrowRight } from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";

export const Hero: React.FC = () => {
  return (
    <Box
      component="section"
      mt={-1}
      sx={{
        position: "relative",
        minHeight: "84vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        py: 0,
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
          p: 0,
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
            py: 0.75,
            px: 2,
            fontSize: "0.875rem",
            fontWeight: 500,
            display: "inline-flex",
            mb: 4, // slight bottom margin only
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
            fontSize: { xs: "2.5rem", md: "3.5rem" },
            mb: 2,
            fontWeight: 600,
            lineHeight: 1.2,
            mt: 0, // no margin-top
          }}
        >
          Building{" "}
          <Box component="span" sx={{ fontStyle: "italic", fontWeight: 300 }}>
            scalable
          </Box>{" "}
          frontend systems
          <br />
          with{" "}
          <Box component="span" sx={{ color: "primary.main" }}>
            React + TypeScript
          </Box>
        </Typography>

        {/* Subtitle */}
        <Typography
          variant="h6"
          sx={{
            color: "text.secondary",
            maxWidth: 600,
            mx: "auto",
            mb: 5,
            fontWeight: 300,
            mt: 0, // no top margin
          }}
        >
          Software Developer at Bluebash Consulting with 3+ years of experience
          delivering high-performance, accessible, and user-centric products for
          global users.
        </Typography>

        {/* Buttons */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          justifyContent="center"
          alignItems="center"
          sx={{ mt: 0 }}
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
              fontSize: "1rem",
              px: 4,
              transition: "transform 0.3s",
              "&:hover": { transform: "translateX(4px)" },
            }}
          >
            View projects
          </Button>
          <Button
            component="a"
            href="/anurag-fe-resume.pdf"
            download
            variant="outlined"
            size="large"
            sx={{
              borderRadius: "9999px",
              textTransform: "none",
              fontSize: "1rem",
              px: 4,
            }}
          >
            Download resume
          </Button>
        </Stack>
      </Container>
      
    </Box>
  );
};
