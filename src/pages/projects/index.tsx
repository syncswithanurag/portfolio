import React from "react";
import {
  Box,
  Typography,
  Grid,
  Chip,
  Button,
  Stack,
  CardMedia,
  useTheme,
  Divider,
} from "@mui/material";
import { Link } from "react-router-dom";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import LaunchIcon from '@mui/icons-material/Launch';

const projects = [
  {
    id: "kickcall-ai",
    title: "Kickcall AI",
    client: "Bluebash Consulting Pvt Ltd",
    year: "Dec 2024 - Present",
    challenge:
      "Build an AI-driven voice communication and workflow platform with smooth collaboration and performant dynamic interfaces.",
    solution:
      "Built with Vite, React, TypeScript, React Query, React Flow, LiveKit, and Material UI. Added robust form handling using React Hook Form and Zod, plus Sentry monitoring and Jest tests.",
    results:
      "Improved real-time collaboration reliability, optimized large data-grid rendering, and delivered a polished responsive UX.",
    image: null,
    tags: ["React", "TypeScript", "LiveKit"],
  },
  {
    id: "itrust",
    title: "iTRUST",
    client: "Bluebash Consulting Pvt Ltd",
    year: "Jul 2023 - Nov 2024",
    challenge:
      "Create a real-time healthcare communication and payment product with reliable calling, messaging, and secure transactions.",
    solution:
      "Developed calling and messaging workflows with Twilio and Bandwidth, integrated Stripe and PayArc, and optimized data fetching and rendering behavior.",
    results:
      "Reduced latency, improved call stability, and improved overall application responsiveness and usability.",
    image: null,
    tags: ["React", "WebRTC", "Stripe"],
  },
];

export const Projects = ({ isHome }: { isHome?: boolean }) => {
  const theme = useTheme();

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: "background.default",
      }}
    >
      {/* Header */}
      <Box textAlign="center" mb={10} sx={{ animation: "slideUp 0.6s ease" }}>
        <Typography variant="h3" fontWeight={700} mb={2}>
          Featured Projects
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ maxWidth: 600, mx: "auto", lineHeight: 1.6 }}
        >
          Production work delivered in communication and healthcare domains
        </Typography>
      </Box>

      {/* Projects List */}
      <Stack spacing={16} sx={{ maxWidth: 1200, mx: "auto" }}>
        {projects.map((project, index) => (
          <Grid
            key={project.id}
            container
            spacing={6}
            alignItems="center"
            direction={index % 2 === 1 ? "row-reverse" : "row"}
          >
            {/* Image Section */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: 6,
                  aspectRatio: "1 / 1",
                  "& img": {
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.7s ease",
                  },
                  "&:hover img": {
                    transform: "scale(1.05)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  src={project.image ?? "https://picsum.photos/200/300"}
                  alt={project.title}
                />
              </Box>
            </Grid>

            {/* Content Section */}
            <Grid size={{ xs: 12, md: 6 }}>
              {/* Tags */}
              <Stack direction="row" spacing={1} mb={2} flexWrap="wrap">
                {project.tags.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    variant="outlined"
                    sx={{
                      borderColor: theme.palette.primary.main,
                      bgColor: theme.palette.primary.light,
                      color: theme.palette.primary.main,
                      fontWeight: 500,
                      borderRadius: "999px",
                    }}
                  />
                ))}
              </Stack>

              {/* Title & Info */}
              <Typography variant="h4" fontWeight={700} mb={0.5}>
                {project.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={4}>
                {project.client} · {project.year}
              </Typography>

              {/* Challenge / Solution / Results */}
              <Stack spacing={3} mb={5}>
                <Box>
                  <Typography variant="subtitle1" fontWeight={700} mb={1}>
                    Challenge
                  </Typography>
                  <Typography color="text.secondary">
                    {project.challenge}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="subtitle1" fontWeight={700} mb={1}>
                    Solution
                  </Typography>
                  <Typography color="text.secondary">
                    {project.solution}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="subtitle1" fontWeight={700} mb={1}>
                    Results
                  </Typography>
                  <Typography color="primary" fontWeight={600}>
                    {project.results}
                  </Typography>
                </Box>
              </Stack>

              {/* Button */}
              <Button
                component={Link}
                to={`/projects/${project.id}`}
                variant="outlined"
                sx={{
                  borderRadius: "999px",
                  textTransform: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  fontWeight: 600,
                  // "&:hover svg": {
                  //   transform: "translate(4px, -4px)",
                  // },
                }}
              >
                View Case Study
                <OpenInNewIcon />
              </Button>
            </Grid>
          </Grid>
        ))}
      </Stack>
      {isHome && (
        <Box mx='8%' mt={8} >
          <Divider />
          <Typography component={Link} to="/projects" sx={{ color: "primary.main", textDecoration: "none", "&:hover": { color: "primary.main" }, textAlign: "end", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 0.5, fontSize: { xs: "1rem", md: "1.08rem" }, lineHeight: 1.85 }}>More projects <LaunchIcon /></Typography>
        </Box>
      )}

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
