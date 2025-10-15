import React from "react";
import { Box, Typography, Stack, useTheme } from "@mui/material";
import { FileCopyRounded, GitHub, QrCode2, Rocket, YouTube } from "@mui/icons-material";

const steps = [
  {
    icon: FileCopyRounded,
    title: "Requirements",
    description:
      "Analyze project requirements, create technical specifications, and plan architecture.",
  },
  {
    icon: GitHub,
    title: "Development",
    description:
      "Write clean, maintainable code following best practices with Git version control.",
  },
  {
    icon: QrCode2,
    title: "Implementation",
    description:
      "Build components, integrate APIs, manage state, and ensure responsive design.",
  },
  {
    icon: YouTube,
    title: "Testing",
    description:
      "Unit tests, integration tests, and cross-browser compatibility checks.",
  },
  {
    icon: Rocket,
    title: "Deployment",
    description:
      "CI/CD pipeline setup, performance optimization, and production deployment.",
  },
];

export const Experiences = () => {
  const theme = useTheme();

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: theme.palette.action.hover,
      }}
    >
      {/* Section Header */}
      <Box sx={{ textAlign: "center", mb: 10, animation: "slideUp 0.6s ease" }}>
        <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
          Development Workflow
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ maxWidth: 600, mx: "auto", lineHeight: 1.6 }}
        >
          Structured approach to delivering high-quality code
        </Typography>
      </Box>

      {/* Timeline Steps */}
      <Box sx={{ maxWidth: 800, mx: "auto", position: "relative" }}>
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <Box
              key={step.title}
              sx={{
                position: "relative",
                display: "flex",
                gap: 3,
                pb: index === steps.length - 1 ? 0 : 8,
              }}
            >
              {/* Vertical Line */}
              {index < steps.length - 1 && (
                <Box
                  sx={{
                    position: "absolute",
                    left: 28,
                    top: 64,
                    width: 2,
                    height: "100%",
                    bgcolor: theme.palette.divider,
                  }}
                />
              )}

              {/* Icon */}
              <Box
                sx={{
                  position: "relative",
                  zIndex: 2,
                  flexShrink: 0,
                  width: 56,
                  height: 56,
                  borderRadius: 3,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: theme.palette.primary.main,
                  color: theme.palette.primary.contrastText,
                  transition: "transform 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.1)",
                  },
                }}
              >
                <Icon />
              </Box>

              {/* Content */}
              <Stack spacing={1} sx={{ pt: 0.5 }}>
                <Typography
                  variant="h5"
                  fontWeight={700}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  {String(index + 1).padStart(2, "0")}. {step.title}
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ lineHeight: 1.8 }}
                >
                  {step.description}
                </Typography>
              </Stack>
            </Box>
          );
        })}
      </Box>

      {/* Animations */}
      <style>
        {`
          @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </Box>
  );
};
